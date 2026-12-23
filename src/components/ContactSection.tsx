import React, { useState, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import {
  submitCoordinationLead,
  readLeadDocumentAttachment,
  AAPKA_HELPLINE_PHONE,
  type LeadDocumentAttachment
} from '../services/leadService';
import { FormTeddyMascot } from './FormTeddyMascot';
import { 
  Send, 
  Phone, 
  Mail, 
  MapPin, 
  CheckCircle2, 
  Clock, 
  MessageSquare, 
  ShieldCheck, 
  AlertCircle,
  Upload,
  FileText,
  X
} from 'lucide-react';

interface ContactSectionProps {
  hideHeader?: boolean;
  noPadding?: boolean;
  showMascot?: boolean;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  hideHeader = false,
  noPadding = false,
  showMascot,
}) => {
  const { pathname } = useLocation();
  const shouldShowTeddy = showMascot ?? pathname !== '/';
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    inquiryType: 'Hospital Admission & Bed Staging',
    message: ''
  });
  const [documentAttachment, setDocumentAttachment] = useState<LeadDocumentAttachment | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
    if (error) setError('');
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const attachment = await readLeadDocumentAttachment(file);
      setDocumentAttachment(attachment);
      if (error) setError('');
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
    if (!formData.name.trim()) {
      setError('Please provide your name.');
      return;
    }
    if (!formData.phone.trim() || formData.phone.replace(/[^0-9]/g, '').length < 10) {
      setError('Please provide a valid 10-digit contact telephone number.');
      return;
    }
    if (!formData.location.trim()) {
      setError('Please enter your Village, District, or City location.');
      return;
    }

    setLoading(true);
    const result = await submitCoordinationLead({
      fullName: formData.name.trim(),
      contact: formData.phone.trim(),
      city: formData.location.trim(),
      servicePathway: formData.inquiryType,
      notes: formData.message.trim(),
      source: 'Aapka Web Portal (Contact Page / Section Form)',
      ...(documentAttachment ? { documentAttachment } : {})
    });
    setLoading(false);

    if (result.success) {
      setSubmitted(true);
    } else {
      setError(result.error || ('Submission failed. Please call our clinical desk at ' + AAPKA_HELPLINE_PHONE + '.'));
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      phone: '',
      location: '',
      inquiryType: 'Hospital Admission & Bed Staging',
      message: ''
    });
    setDocumentAttachment(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    setError('');
  };

  const encodedWhatsApp = encodeURIComponent(
    `Hello Aapka Team, my name is ${formData.name || 'Patient'}. I am contacting regarding ${formData.inquiryType} in ${formData.location || 'my area'}. Phone: ${formData.phone}. Message: ${formData.message || 'Please assist.'}`
  );

  return (
    <section id="contact" className={`bg-transparent ${noPadding ? 'py-0 border-t-0' : 'py-5 sm:py-6 lg:py-8 border-t border-sky-100/80'}`}>
      <div className={`max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 ${noPadding ? 'space-y-3 sm:space-y-4' : 'space-y-4 sm:space-y-5'}`}>
        
        {/* Header */}
        {!hideHeader && (
          <div className="max-w-3xl space-y-1.5">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-slate-900 leading-[1.18]">
              Connect With Our Clinical Team
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Get instant hospital admission support, surgical tariff audits, or hospital network empanelment — we respond within minutes.
            </p>
          </div>
        )}

        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start ${shouldShowTeddy ? 'pt-20 sm:pt-24' : ''}`}>
          
          {/* Left: Contact Info & Leadership Linkages */}
          <div className="lg:col-span-5 space-y-4">
            
            <div className="p-6 sm:p-7 rounded-3xl bg-white/95 backdrop-blur-md text-slate-900 space-y-5 shadow-xs border border-sky-100 relative overflow-hidden">
              {/* Precision Beveled Aura Top Rim Gradient */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600" />

              <div className="space-y-1.5">
                <span className="text-xs uppercase font-semibold tracking-wider text-sky-700">Direct Coordination Lines</span>
                <h3 className="text-xl font-bold font-serif text-slate-900">Emergency &amp; Support Hub</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  Our coordination desk is connected directly to hospital casualty counters and on-ground coordinators.
                </p>
              </div>

              <div className="space-y-3 pt-1">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center shrink-0 border border-sky-200/60">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Helpline Numbers</p>
                    <a href="tel:+918860880044" className="block text-sm font-semibold text-slate-900 hover:text-sky-700 transition-colors">
                      +91 8860880044
                    </a>
                    <a href="tel:+919667033044" className="block text-xs text-slate-600 hover:text-sky-700 transition-colors">
                      +91 9667033044
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center shrink-0 border border-sky-200/60">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Executive Inquiries</p>
                    <a href="mailto:prabal@aapka.co.in" className="block text-sm font-semibold text-slate-900 hover:text-sky-700 transition-colors">
                      prabal@aapka.co.in
                    </a>
                    <a href="mailto:info@aapka.co.in" className="block text-xs text-slate-600 hover:text-sky-700 transition-colors">
                      info@aapka.co.in
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center shrink-0 border border-sky-200/60">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Registered Office</p>
                    <p className="text-xs text-slate-700 leading-relaxed font-medium">
                      Office No. 6, First Floor, Vishwakarma, ABES Engineering College
                    </p>
                    <p className="text-[11px] text-slate-500">SP Rural India Services Private Limited</p>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-sky-100 flex items-center gap-2 text-xs text-sky-700 font-medium">
                <Clock className="w-4 h-4 shrink-0" />
                <span>Fast, dedicated care coordinator response</span>
              </div>
            </div>

            {/* Micro Guarantee */}
            <div className="p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-sky-100 flex items-center gap-3 shadow-2xs relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-cyan-400 to-sky-500" />
              <ShieldCheck className="w-7 h-7 text-sky-700 shrink-0" />
              <div className="space-y-0.5">
                <p className="text-xs font-semibold text-slate-900">100% Patient Confidentiality</p>
                <p className="text-[11px] text-slate-500">Your health details are encrypted and shared only with verified hospital clinicians.</p>
              </div>
            </div>

          </div>

          {/* Right: Working Interactive Contact Form */}
          <div className="lg:col-span-7 relative">
            {shouldShowTeddy && (
              <FormTeddyMascot
                isActive={Boolean(formData.name || formData.phone || formData.location || formData.message || documentAttachment)}
                isSubmitted={submitted}
                className="-top-[94px] sm:-top-[108px] right-6 sm:right-10"
              />
            )}
            <div className="p-6 sm:p-8 rounded-3xl bg-white/95 backdrop-blur-md border border-sky-100 shadow-xl shadow-sky-950/5 relative overflow-hidden">
              {/* Precision Beveled Aura Top Rim Gradient */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600" />
              
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-slate-900 font-serif">Send a Care Coordination Request</h3>
                    <p className="text-xs text-slate-500">Fill in the patient or case details below to activate immediate assistance.</p>
                  </div>

                  {error && (
                    <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="block text-xs font-semibold text-slate-700">
                        Full Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Ramesh Kumar"
                        required
                        className="w-full px-3.5 py-2.5 rounded-xl border border-sky-200 bg-white/90 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="phone" className="block text-xs font-semibold text-slate-700">
                        Phone Number <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        required
                        className="w-full px-3.5 py-2.5 rounded-xl border border-sky-200 bg-white/90 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="location" className="block text-xs font-semibold text-slate-700">
                        Village / District / City <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="e.g. Banswara, Dungarpur, or Delhi NCR"
                        required
                        className="w-full px-3.5 py-2.5 rounded-xl border border-sky-200 bg-white/90 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="inquiryType" className="block text-xs font-semibold text-slate-700">
                        Purpose of Inquiry <span className="text-rose-500">*</span>
                      </label>
                      <select
                        id="inquiryType"
                        name="inquiryType"
                        value={formData.inquiryType}
                        onChange={handleChange}
                        required
                        className="w-full px-3.5 py-2.5 rounded-xl border border-sky-200 text-sm text-slate-900 bg-white/90 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all"
                      >
                        <option value="Hospital Admission & Bed Staging">Hospital Admission &amp; Bed Staging</option>
                        <option value="Emergency Ambulance Coordination">Emergency Ambulance Coordination</option>
                        <option value="Join as an Aapka Care Coordinator">Join as an Aapka Care Coordinator</option>
                        <option value="Hospital Empanellment & Partnership">Hospital Empanellment &amp; Partnership</option>
                        <option value="Diagnostic Lab Booking">Diagnostic Lab Booking</option>
                        <option value="General Health Scheme Inquiry">General Health Scheme Inquiry</option>
                      </select>
                    </div>
                  </div>

                  {/* Optional Document Upload (Reports / Prescription) */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label htmlFor="contact-doc-upload" className="block text-xs font-semibold text-slate-700">
                        Upload Document (Reports / Prescription)
                      </label>
                      <span className="text-[11px] font-medium text-slate-400">Optional</span>
                    </div>
                    {!documentAttachment ? (
                      <label
                        htmlFor="contact-doc-upload"
                        className="flex items-center justify-between gap-3 w-full px-3.5 py-2.5 rounded-xl border border-dashed border-sky-300 bg-sky-50/40 hover:bg-sky-50/80 text-xs text-slate-600 cursor-pointer transition-colors"
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <Upload className="w-4 h-4 text-sky-600 shrink-0" />
                          <span className="truncate">Attach medical report, prescription, or estimate (PDF/JPG/PNG, max 2 MB)</span>
                        </span>
                        <span className="px-2.5 py-1 rounded-lg bg-white border border-sky-200 text-[11px] font-semibold text-sky-800 shrink-0">
                          Choose File
                        </span>
                        <input
                          ref={fileInputRef}
                          id="contact-doc-upload"
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/*"
                          onChange={handleFileChange}
                          className="sr-only"
                        />
                      </label>
                    ) : (
                      <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border border-sky-200 bg-sky-50/70 text-xs">
                        <div className="flex items-center gap-2 min-w-0 text-slate-800">
                          <FileText className="w-4 h-4 text-sky-700 shrink-0" />
                          <span className="font-semibold truncate">{documentAttachment.filename}</span>
                          <span className="text-slate-500 shrink-0">
                            ({Math.max(1, Math.round(documentAttachment.sizeBytes / 1024))} KB)
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={handleRemoveFile}
                          className="p-1 rounded-md text-slate-400 hover:text-rose-600 hover:bg-white transition-colors cursor-pointer shrink-0"
                          aria-label="Remove uploaded document"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label htmlFor="message" className="block text-xs font-semibold text-slate-700">
                        Medical Condition or Inquiry Notes
                      </label>
                      <span className="text-[11px] font-medium text-slate-400">Optional</span>
                    </div>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Briefly describe the symptoms, hospital preference, or assistance needed..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-sky-200 bg-white/90 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-700 hover:to-cyan-700 text-white font-semibold text-sm tracking-tight shadow-md shadow-sky-600/20 hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                    >
                      {loading ? (
                        <span>Activating Care Coordinator...</span>
                      ) : (
                        <>
                          <span>Submit Care Request</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-[11px] text-slate-400 text-center">
                    By submitting, you agree to our confidential patient data handling under the DPDP Act 2023.
                  </p>
                </form>
              ) : (
                /* Success State with Instant WhatsApp & Call Options */
                <div className="py-6 text-center space-y-6 animate-in fade-in zoom-in-95 duration-200">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <div className="space-y-2 max-w-md mx-auto">
                    <h3 className="text-2xl font-bold font-serif text-slate-900">
                      Request Dispatched Successfully!
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Thank you, <strong>{formData.name}</strong>. An Aapka healthcare coordinator has been assigned to your case regarding <strong>{formData.inquiryType}</strong>.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 max-w-md mx-auto text-left space-y-3">
                    <p className="text-xs font-semibold text-slate-700 uppercase tracking-wide">Fast-Track Options:</p>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <a
                        href={`https://wa.me/919667033044?text=${encodedWhatsApp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs flex items-center justify-center gap-2 transition-colors"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Chat on WhatsApp</span>
                      </a>
                      <a
                        href="tel:+918860880044"
                        className="flex-1 py-2.5 px-4 rounded-xl bg-slate-950 hover:bg-slate-800 text-white font-medium text-xs flex items-center justify-center gap-2 transition-colors"
                      >
                        <Phone className="w-4 h-4" />
                        <span>Call +91 8860880044</span>
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                  >
                    ← Submit another request
                  </button>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
