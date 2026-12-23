import React, { useState, useEffect, useRef } from 'react';
import { X, Check, ArrowRight, ShieldCheck, AlertCircle, Loader2, Phone, MessageSquare, Mail, Upload, FileText, Stethoscope, Lock } from 'lucide-react';
import { AapkaLogo } from './AapkaLogo';
import { FormTeddyMascot } from './FormTeddyMascot';
import type { Translations } from '../i18n/translations';
import { SPECIALITIES_LIST } from '../data/specialitiesData';
import { 
  submitCoordinationLead, 
  buildWhatsAppUrl, 
  buildMailtoUrl,
  readLeadDocumentAttachment,
  AAPKA_HELPLINE_PHONE, 
  AAPKA_LOGISTICS_EMAIL,
  type LeadDocumentAttachment
} from '../services/leadService';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
  initialSpeciality?: string;
  initialSubSpeciality?: string;
  t?: Translations['booking'];
}

export const BookingModal: React.FC<BookingModalProps> = ({ 
  isOpen, 
  onClose, 
  initialService = 'hospitalization',
  initialSpeciality,
  initialSubSpeciality,
  t
}) => {
  const [service, setService] = useState(initialService);
  const [speciality, setSpeciality] = useState(initialSpeciality || '');
  const [subSpeciality, setSubSpeciality] = useState(initialSubSpeciality || '');
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [city, setCity] = useState('');
  const [documentAttachment, setDocumentAttachment] = useState<LeadDocumentAttachment | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
    setSpeciality(initialSpeciality || '');
    setSubSpeciality(initialSubSpeciality || '');
  }, [initialService, initialSpeciality, initialSubSpeciality, isOpen]);

  if (!isOpen) return null;

  const serviceOptions = t?.serviceOptions || {
    hospitalization: "Hospitalization & Surgery Coordination",
    consultation: "Doctor Teleconsultation (MD Specialist)",
    diagnostics: "Diagnostic Pathology & Radiology Routing",
    card: "Smart Health Card (Family Enrollment)",
    emergency: "Emergency Patient Transfer & Bed Reservation"
  };

  const getPathwayName = (key: string): string => {
    switch (key) {
      case 'hospitalization':
        return serviceOptions.hospitalization || "Hospitalization & Surgery Coordination";
      case 'teleconsult':
      case 'consultation':
        return serviceOptions.consultation || "Doctor Teleconsultation (MD Specialist)";
      case 'pathology':
      case 'diagnostics':
        return serviceOptions.diagnostics || "Diagnostic Pathology & Radiology Routing";
      case 'smartcard':
      case 'card':
        return serviceOptions.card || "Smart Health Card (Family Enrollment)";
      case 'caretaker':
        return "Bedside Attendant / Post-Op Care";
      case 'emergency':
        return serviceOptions.emergency || "Emergency Patient Transfer & Bed Reservation";
      default:
        return key;
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const attachment = await readLeadDocumentAttachment(file);
      setDocumentAttachment(attachment);
      setError(null);
    } catch (fileErr) {
      setDocumentAttachment(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      setError(fileErr instanceof Error ? fileErr.message : 'Unable to attach file.');
    }
  };

  const handleRemoveFile = () => {
    setDocumentAttachment(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedName = fullName.trim();
    const cleanPhone = contact.replace(/[^0-9]/g, '');
    const trimmedCity = city.trim();

    if (!trimmedName) {
      setError("Please provide the full name of the patient or guardian.");
      return;
    }

    if (cleanPhone.length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!trimmedCity) {
      setError("Please enter your City / District / Village location.");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    const pathwayName = getPathwayName(service);
    const trimmedSpeciality = speciality.trim();
    const trimmedSubSpeciality = subSpeciality.trim();

    const result = await submitCoordinationLead({
      fullName: trimmedName,
      contact: contact.trim(),
      city: trimmedCity,
      servicePathway: pathwayName,
      ...(trimmedSpeciality ? { speciality: trimmedSpeciality } : {}),
      ...(trimmedSubSpeciality ? { subSpeciality: trimmedSubSpeciality } : {}),
      source: trimmedSpeciality
        ? `Aapka Specialities Page — ${trimmedSpeciality}${trimmedSubSpeciality ? ` (${trimmedSubSpeciality})` : ''}`
        : "Aapka Web Portal (Access Clinical Coordination Modal)",
      ...(documentAttachment ? { documentAttachment } : {})
    });

    setIsSubmitting(false);

    if (result.success) {
      setSubmitted(true);
    } else {
      setError(result.error || `Unable to submit automatically. Please call our clinical desk at ${AAPKA_HELPLINE_PHONE}.`);
    }
  };

  const handleClose = () => {
    setSubmitted(false);
    setIsSubmitting(false);
    setError(null);
    setFullName('');
    setContact('');
    setCity('');
    setSpeciality('');
    setSubSpeciality('');
    setDocumentAttachment(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    onClose();
  };

  const title = t?.title || "Access Clinical Coordination";
  const subtitle = t?.subtitle || "Submit your requirement. A dedicated Swasthya-Mitra coordinator will contact you.";
  const serviceLabel = (t?.serviceLabel || "REQUIRED CARE PATHWAY").replace(/\s*\*+$/, '');
  const nameLabel = (t?.nameLabel || "FULL NAME OF PATIENT / GUARDIAN").replace(/\s*\*+$/, '');
  const namePlaceholder = t?.namePlaceholder || "e.g. Rahul Sharma";
  const contactLabel = (t?.contactLabel || "PHONE NUMBER / WHATSAPP").replace(/\s*\*+$/, '');
  const contactPlaceholder = t?.contactPlaceholder || "10-digit mobile number";
  const cityLabel = (t?.cityLabel || "CITY / DISTRICT").replace(/\s*\*+$/, '');
  const cityPlaceholder = t?.cityPlaceholder || "e.g. Meerut, Bulandshahr, Delhi NCR";
  const uploadLabel = t?.uploadLabel || "Upload Document (Reports / Prescription)";
  const uploadOptionalTag = t?.uploadOptionalTag || "Optional";
  const uploadHelper = t?.uploadHelper || "PDF, JPG, or PNG up to 2 MB (Optional)";
  const submitButton = t?.submitButton || "Request Care Navigation";
  const successTitle = t?.successTitle || "Coordination Request Logged";
  const successDesc = t?.successDesc || `Your care requirement has been transmitted to our clinical dispatch desk (${AAPKA_LOGISTICS_EMAIL}). A personal Swasthya-Mitra coordinator will call you.`;
  const closeButton = t?.closeButton || "Close Window";

  const activeSpeciality = speciality.trim();
  const activeSubSpeciality = subSpeciality.trim();
  const matchedSpeciality = SPECIALITIES_LIST.find((item) => item.title === speciality);
  const subSpecialityOptions = matchedSpeciality?.procedures || [];

  const leadData = {
    fullName: fullName.trim() || 'Patient',
    contact: contact.trim(),
    city: city.trim(),
    servicePathway: getPathwayName(service),
    ...(activeSpeciality ? { speciality: activeSpeciality } : {}),
    ...(activeSubSpeciality ? { subSpeciality: activeSubSpeciality } : {}),
    source: activeSpeciality
      ? `Aapka Specialities Page — ${activeSpeciality}${activeSubSpeciality ? ` (${activeSubSpeciality})` : ''}`
      : 'Aapka Web Portal (Access Clinical Coordination Modal)'
  };

  const waLink = buildWhatsAppUrl(leadData);
  const mailtoLink = buildMailtoUrl(leadData);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-zinc-950/40 backdrop-blur-md">
      <div className="min-h-full flex items-center justify-center px-4 pt-28 sm:pt-32 pb-8">
        <div 
          className="relative w-full max-w-lg rounded-2xl bg-white p-8 sm:p-10 shadow-2xl border border-zinc-200/80 animate-in fade-in zoom-in-95 duration-200"
          role="dialog"
          aria-modal="true"
        >
          <FormTeddyMascot
            isActive={Boolean(fullName || contact || city || documentAttachment)}
            isSubmitted={submitted}
            className="-top-[94px] sm:-top-[108px] right-16 sm:right-20"
          />
        <button
          onClick={handleClose}
          className="absolute top-6 right-6 p-2 rounded-lg text-zinc-400 hover:text-zinc-950 hover:bg-zinc-100 transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <div className="mb-3">
                <AapkaLogo variant="full" className="h-8 w-auto" />
              </div>
              <h3 className="text-2xl font-medium tracking-tight text-zinc-950">
                {title}
              </h3>
              <p className="text-xs text-zinc-500 font-normal leading-relaxed">
                {subtitle}
              </p>
            </div>

            {error && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2.5 animate-in fade-in">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <div className="flex-1 space-y-2">
                  <p className="font-semibold">{error}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <a 
                      href={`tel:${AAPKA_HELPLINE_PHONE}`} 
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-rose-700 text-white font-medium text-[11px]"
                    >
                      <Phone className="w-3 h-3" />
                      <span>Call {AAPKA_HELPLINE_PHONE}</span>
                    </a>
                    <a 
                      href={waLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-600 text-white font-medium text-[11px]"
                    >
                      <MessageSquare className="w-3 h-3" />
                      <span>Send via WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-4">
              {speciality && (
                <div className="space-y-3 p-3.5 rounded-xl bg-teal-50/90 border border-teal-200">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-teal-800">
                        <Stethoscope className="w-3.5 h-3.5 text-teal-600" />
                        Selected Speciality <span className="text-rose-500">*</span>
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-teal-700 text-white text-[10px] font-semibold uppercase tracking-wide">
                        <Lock className="w-2.5 h-2.5" />
                        <span>Locked</span>
                      </span>
                    </div>
                    <div
                      aria-readonly="true"
                      className="w-full py-2.5 px-3 rounded-lg bg-white border border-teal-300 text-sm font-semibold text-zinc-900 flex items-center justify-between gap-2 select-none"
                    >
                      <span className="truncate">{speciality}</span>
                      <Lock className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                    </div>
                  </div>

                  {initialSubSpeciality ? (
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-teal-800">
                          Subspeciality / Procedure
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-teal-700 uppercase">
                          <Lock className="w-2.5 h-2.5" />
                          <span>Locked</span>
                        </span>
                      </div>
                      <div
                        aria-readonly="true"
                        className="w-full py-2 px-3 rounded-lg bg-white border border-teal-300 text-xs sm:text-sm font-medium text-zinc-900 flex items-center justify-between gap-2 select-none"
                      >
                        <span className="truncate">{subSpeciality}</span>
                        <Lock className="w-3 h-3 text-teal-600 shrink-0" />
                      </div>
                    </div>
                  ) : (
                    subSpecialityOptions.length > 0 && (
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <label
                            htmlFor="booking-subspeciality"
                            className="text-[11px] font-bold uppercase tracking-wider text-teal-800"
                          >
                            Subspeciality / Procedure
                          </label>
                          <span className="text-[10px] font-medium text-teal-700">Optional</span>
                        </div>
                        <select
                          id="booking-subspeciality"
                          value={subSpeciality}
                          onChange={(e) => setSubSpeciality(e.target.value)}
                          className="w-full py-2 px-3 rounded-lg bg-white border border-teal-300 text-xs sm:text-sm font-medium text-zinc-900 focus:outline-none focus:border-teal-700 cursor-pointer"
                        >
                          <option value="">General Speciality Consultation / Evaluation</option>
                          {subSpecialityOptions.map((proc) => (
                            <option key={proc} value={proc}>
                              {proc}
                            </option>
                          ))}
                        </select>
                      </div>
                    )
                  )}
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-700 uppercase tracking-wider">
                  {serviceLabel} <span className="text-rose-500">*</span>
                </label>
                <select
                  required
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full py-2.5 px-3 rounded-lg bg-zinc-50 border border-zinc-200 text-sm text-zinc-900 focus:outline-none focus:border-zinc-900 cursor-pointer"
                >
                  <option value="hospitalization">{serviceOptions.hospitalization || "Hospitalization & Surgery Coordination"}</option>
                  <option value="teleconsult">{serviceOptions.consultation || "Doctor Teleconsultation (MD Specialist)"}</option>
                  <option value="pathology">{serviceOptions.diagnostics || "Diagnostic Pathology & Radiology Routing"}</option>
                  <option value="smartcard">{serviceOptions.card || "Smart Health Card (Family Enrollment)"}</option>
                  <option value="caretaker">Bedside Attendant / Post-Op Care</option>
                  <option value="emergency">{serviceOptions.emergency || "Emergency Patient Transfer & Bed Reservation"}</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-700 uppercase tracking-wider">
                  {nameLabel} <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder={namePlaceholder}
                  className="w-full py-2.5 px-3 rounded-lg bg-zinc-50 border border-zinc-200 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-zinc-900"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-700 uppercase tracking-wider">
                  {contactLabel} <span className="text-rose-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={contact}
                  onChange={(e) => {
                    setContact(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder={contactPlaceholder}
                  className="w-full py-2.5 px-3 rounded-lg bg-zinc-50 border border-zinc-200 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-zinc-900"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-700 uppercase tracking-wider">
                  {cityLabel} <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => {
                    setCity(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder={cityPlaceholder}
                  className="w-full py-2.5 px-3 rounded-lg bg-zinc-50 border border-zinc-200 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-zinc-900"
                />
              </div>

              {/* Optional Document Upload (Reports / Prescription) */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="booking-doc-upload" className="text-xs font-semibold text-zinc-700 uppercase tracking-wider">
                    {uploadLabel}
                  </label>
                  <span className="text-[11px] font-medium text-zinc-400">{uploadOptionalTag}</span>
                </div>
                {!documentAttachment ? (
                  <label
                    htmlFor="booking-doc-upload"
                    className="flex items-center justify-between gap-2.5 w-full py-2.5 px-3 rounded-lg bg-zinc-50 border border-dashed border-zinc-300 hover:border-zinc-400 text-xs text-zinc-600 cursor-pointer transition-colors"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <Upload className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                      <span className="truncate">{uploadHelper}</span>
                    </span>
                    <span className="px-2 py-0.5 rounded bg-white border border-zinc-200 text-[11px] font-semibold text-zinc-800 shrink-0">
                      Browse
                    </span>
                    <input
                      ref={fileInputRef}
                      id="booking-doc-upload"
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/*"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>
                ) : (
                  <div className="flex items-center justify-between gap-2 py-2 px-3 rounded-lg bg-zinc-50 border border-zinc-200 text-xs">
                    <div className="flex items-center gap-2 min-w-0 text-zinc-800">
                      <FileText className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                      <span className="font-medium truncate">{documentAttachment.filename}</span>
                      <span className="text-zinc-400 shrink-0">
                        ({Math.max(1, Math.round(documentAttachment.sizeBytes / 1024))} KB)
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleRemoveFile}
                      className="p-1 rounded text-zinc-400 hover:text-rose-600 cursor-pointer shrink-0"
                      aria-label="Remove file"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 px-4 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-semibold tracking-tight transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 disabled:opacity-75 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-zinc-400" />
                  <span>{t?.submittingButton || "Dispatching Care Coordinator..."}</span>
                </>
              ) : (
                <>
                  <span>{submitButton}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-zinc-400" />
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-zinc-400">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
              <span>DPDP Act 2023 & HIPAA Compliant Healthcare Vault</span>
            </div>
          </form>
        ) : (
          <div className="py-4 text-center space-y-5 animate-in fade-in">
            <div className="w-14 h-14 rounded-full bg-teal-50 border border-teal-200 flex items-center justify-center mx-auto text-teal-700 shadow-xs">
              <Check className="w-7 h-7" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-medium tracking-tight text-zinc-950">
                {successTitle}
              </h3>
              <p className="text-xs text-zinc-500 max-w-sm mx-auto leading-relaxed">
                {successDesc}
              </p>
            </div>

            {/* Summary Box */}
            <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200/80 text-xs text-left space-y-2 text-zinc-700">
              <div className="flex justify-between border-b border-zinc-200/60 pb-1.5">
                <span className="text-zinc-500 font-medium">Patient / Guardian:</span>
                <span className="font-semibold text-zinc-900">{fullName}</span>
              </div>
              <div className="flex justify-between border-b border-zinc-200/60 pb-1.5">
                <span className="text-zinc-500 font-medium">Contact Number:</span>
                <span className="font-semibold text-zinc-900">{contact}</span>
              </div>
              <div className="flex justify-between border-b border-zinc-200/60 pb-1.5">
                <span className="text-zinc-500 font-medium">Care Pathway:</span>
                <span className="font-semibold text-zinc-900">{getPathwayName(service)}</span>
              </div>
              {speciality && (
                <div className="flex justify-between border-b border-zinc-200/60 pb-1.5">
                  <span className="text-zinc-500 font-medium">Selected Speciality:</span>
                  <span className="font-semibold text-teal-700">{speciality}</span>
                </div>
              )}
              {subSpeciality && (
                <div className="flex justify-between border-b border-zinc-200/60 pb-1.5">
                  <span className="text-zinc-500 font-medium">Subspeciality:</span>
                  <span className="font-semibold text-teal-700">{subSpeciality}</span>
                </div>
              )}
              <div className={`flex justify-between ${documentAttachment ? 'border-b border-zinc-200/60 pb-1.5' : ''}`}>
                <span className="text-zinc-500 font-medium">City / District:</span>
                <span className="font-semibold text-zinc-900">{city || 'Location Logged'}</span>
              </div>
              {documentAttachment && (
                <div className="flex justify-between">
                  <span className="text-zinc-500 font-medium">Attached Document:</span>
                  <span className="font-semibold text-zinc-900 truncate max-w-[200px]">{documentAttachment.filename}</span>
                </div>
              )}
            </div>

            {/* Direct Escalation Options */}
            <div className="p-4 rounded-xl bg-teal-50/60 border border-teal-100 text-xs text-zinc-700 space-y-2.5 text-left">
              <div>
                <p className="font-semibold text-zinc-900">Direct Clinical Escalation</p>
                <p className="text-[11px] text-zinc-500">Need instant assistance? Contact our dispatch desk directly:</p>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <a
                  href={`tel:${AAPKA_HELPLINE_PHONE}`}
                  className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white font-medium text-[11px] transition-colors text-center"
                >
                  <Phone className="w-3 h-3" />
                  <span>Call Now</span>
                </a>
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-[11px] transition-colors text-center"
                >
                  <MessageSquare className="w-3 h-3" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={mailtoLink}
                  className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg bg-slate-800 hover:bg-slate-900 text-white font-medium text-[11px] transition-colors text-center"
                >
                  <Mail className="w-3 h-3" />
                  <span>Email App</span>
                </a>
              </div>
            </div>

            <button
              onClick={handleClose}
              className="w-full py-2.5 rounded-lg bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-semibold cursor-pointer transition-colors"
            >
              {closeButton}
            </button>
          </div>
        )}
        </div>
      </div>
    </div>
  );
};
