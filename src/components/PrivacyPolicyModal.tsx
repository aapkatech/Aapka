import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  Lock,
  FileText,
  CheckCircle2,
  Scale,
  Database,
  UserCheck,
  Mail,
  AlertTriangle
} from 'lucide-react';

export type LegalTab = 'privacy' | 'terms' | 'governance';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: LegalTab;
}

export const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'privacy'
}) => {
  const [tab, setTab] = useState<LegalTab>(initialTab);

  if (!isOpen) return null;

  const headerMeta: Record<LegalTab, { title: string; subtitle: string; icon: React.ElementType }> = {
    privacy: {
      title: 'Privacy Policy & Patient Data Safeguards',
      subtitle: 'Digital Personal Data Protection (DPDP) Act, 2023 & IT (SPDI) Rules, 2011',
      icon: ShieldCheck
    },
    terms: {
      title: 'Terms of Healthcare Access & Platform Use',
      subtitle: 'Conditions Governing Patient Navigation & Partner Hospital Coordination',
      icon: Scale
    },
    governance: {
      title: 'Clinical Governance & Ethical Care Charter',
      subtitle: 'Hospital Vetting Standards, Zero-Commission Pledge & Emergency Protocol',
      icon: FileText
    }
  };

  const activeMeta = headerMeta[tab];
  const HeaderIcon = activeMeta.icon;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl rounded-3xl bg-white shadow-2xl border border-sky-100 animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Aura Gradient Bar */}
        <div className="h-1 w-full bg-gradient-to-r from-cyan-400 via-sky-600 to-indigo-600 shrink-0" />

        {/* Header */}
        <div className="px-6 sm:px-8 pt-5 pb-4 border-b border-slate-100 flex items-start justify-between gap-4 shrink-0">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center border border-sky-200/80 shrink-0 mt-0.5">
              <HeaderIcon className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <h3 id="legal-modal-title" className="text-lg sm:text-xl font-bold text-slate-900 font-serif leading-snug">
                {activeMeta.title}
              </h3>
              <p className="text-[11px] sm:text-xs text-slate-500">
                SP Rural India Services Private Limited (Aapka — aapka.co.in) • {activeMeta.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
            aria-label="Close legal dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 sm:px-8 py-3 bg-slate-50/80 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setTab('privacy')}
              className={`px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
                tab === 'privacy'
                  ? 'bg-sky-700 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
              }`}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setTab('terms')}
              className={`px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
                tab === 'terms'
                  ? 'bg-sky-700 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
              }`}
            >
              Terms of Access
            </button>
            <button
              type="button"
              onClick={() => setTab('governance')}
              className={`px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
                tab === 'governance'
                  ? 'bg-sky-700 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
              }`}
            >
              Clinical Governance
            </button>
          </div>
          <span className="text-[11px] font-medium text-slate-500">
            Last Updated: December 2026
          </span>
        </div>

        {/* Scrollable Legal Body */}
        <div className="overflow-y-auto px-6 sm:px-8 py-5 space-y-5 text-xs sm:text-[13.5px] text-slate-600 leading-relaxed flex-1">
          {tab === 'privacy' && (
            <>
              <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-200/80 text-xs text-slate-800 space-y-1.5">
                <p className="font-bold text-sky-950 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-sky-700 shrink-0" />
                  <span>Overview &amp; Statutory Compliance</span>
                </p>
                <p className="text-slate-700 leading-relaxed">
                  <strong>SP Rural India Services Private Limited</strong> (&ldquo;Aapka&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) acts as a Data Fiduciary for personal and sensitive health data collected through <strong>aapka.co.in</strong>, our mobile applications, telephone helplines, and authorized Swasthya-Mitra / Gram Mitra care desks. All processing complies with India&apos;s <strong>Digital Personal Data Protection Act, 2023 (DPDP Act)</strong> and the <strong>Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011</strong>.
                </p>
              </div>

              <section className="space-y-2">
                <h4 className="font-serif font-bold text-slate-900 text-sm sm:text-base">
                  1. Information We Collect
                </h4>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <strong>Identity &amp; Contact Information:</strong> Full name of patient or authorized guardian, telephone / WhatsApp number, and village, city, or district location required to assign local care coordination.
                  </li>
                  <li>
                    <strong>Clinical &amp; Intake Details:</strong> Selected care pathway, medical speciality or subspeciality, brief condition notes, and optional diagnostic reports, prescriptions, or hospital estimates (`PDF`, `JPG`, `PNG`, `WEBP`, capped at 2 MB) voluntarily uploaded by you.
                  </li>
                  <li>
                    <strong>Technical &amp; Security Metadata:</strong> Transient server request headers and IP rate-limiting counters solely to prevent automated form abuse and protect platform availability. Browser local storage does not persist plain-text patient records.
                  </li>
                </ul>
              </section>

              <section className="space-y-2">
                <h4 className="font-serif font-bold text-slate-900 text-sm sm:text-base">
                  2. Purpose Limitation &amp; Consent
                </h4>
                <p>
                  We process your personal and medical information strictly with your explicit consent for defined, lawful healthcare facilitation purposes:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Coordinating hospital admission desks, ICU/bed pre-staging, and emergency ambulance routing;</li>
                  <li>Arranging specialist teleconsultations, second medical opinions, or NABL-accredited diagnostic testing;</li>
                  <li>Conducting pre-admission surgical tariff audits and facilitating Ayushman Bharat (PM-JAY) or cashless TPA documentation.</li>
                </ul>
              </section>

              <section className="space-y-2">
                <h4 className="font-serif font-bold text-slate-900 text-sm sm:text-base flex items-center gap-1.5">
                  <Database className="w-4 h-4 text-sky-700 shrink-0" />
                  <span>3. Data Sharing, Non-Monetization &amp; International Transfers</span>
                </h4>
                <p>
                  <strong>Zero Third-Party Sale or Commercial Monetization:</strong> Aapka never sells, rents, licenses, or trades patient contact numbers, medical histories, or diagnostic documents to marketing agencies, data brokers, or unsolicited lenders. Disclosures occur strictly on a need-to-know basis with:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Vetted partner hospitals, treating clinicians, or accredited laboratories selected for your requested care;</li>
                  <li>Authorized Swasthya-Mitra / Gram Mitra care coordinators bound by strict confidentiality obligations;</li>
                  <li>Government authorities or regulators solely where mandated by applicable Indian law.</li>
                </ul>
              </section>

              <section className="space-y-2">
                <h4 className="font-serif font-bold text-slate-900 text-sm sm:text-base">
                  4. Security Safeguards &amp; Data Retention
                </h4>
                <p>
                  All web transmissions are encrypted via TLS in transit (`Strict-Transport-Security`), protected by Content Security Policy (`CSP`), validated against file-signature spoofing, and safeguarded via access-controlled dispatch channels. Records are retained only for as long as necessary to complete care coordination, resolve grievances, or meet statutory obligations under Indian law, after which they are securely deleted or anonymized.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className="font-serif font-bold text-slate-900 text-sm sm:text-base flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4 text-sky-700 shrink-0" />
                  <span>5. Your Rights as a Data Principal (DPDP Act, 2023)</span>
                </h4>
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>Right to Access &amp; Summary:</strong> Request confirmation of personal data processed and entities with whom it was shared for your care.</li>
                  <li><strong>Right to Correction &amp; Erasure:</strong> Request correction of inaccurate details or deletion of records no longer required for clinical coordination or legal compliance.</li>
                  <li><strong>Right to Withdraw Consent:</strong> Withdraw consent at any time by writing to our Grievance Officer (withdrawal does not affect processing carried out prior to withdrawal).</li>
                  <li><strong>Minors &amp; Guardianship:</strong> Information pertaining to patients under 18 years of age is accepted strictly from and with the consent of a parent or lawful guardian.</li>
                </ul>
              </section>

              <section className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                <h4 className="font-serif font-bold text-slate-900 text-sm flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-sky-700 shrink-0" />
                  <span>6. Data Grievance Redressal Officer</span>
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  <strong>Officer:</strong> Data Protection &amp; Grievance Desk — SP Rural India Services Private Limited<br />
                  <strong>Email:</strong> prabal@aapka.co.in &nbsp;|&nbsp; info@aapka.co.in<br />
                  <strong>Helpline:</strong> +91 88608 80044<br />
                  <strong>Registered Office:</strong> Office No. 6, First Floor, Vishwakarma, ABES Engineering College<br />
                  <strong>Acknowledgement SLA:</strong> Inquiries are acknowledged promptly and resolved within statutory timelines prescribed under the DPDP Act, 2023.
                </p>
              </section>
            </>
          )}

          {tab === 'terms' && (
            <>
              <div className="p-4 rounded-2xl bg-slate-100/80 border border-slate-200 text-xs text-slate-800 space-y-1.5">
                <p className="font-bold flex items-center gap-1.5">
                  <Scale className="w-3.5 h-3.5 text-slate-700 shrink-0" />
                  <span>Terms Governing Use of the Aapka Platform</span>
                </p>
                <p>
                  By submitting a care coordination request, contacting our helpline, or using partner hospital facilitation services through SP Rural India Services Private Limited (&ldquo;Aapka&rdquo;), you agree to the terms below.
                </p>
              </div>

              <section className="space-y-2">
                <h4 className="font-serif font-bold text-slate-900 text-sm sm:text-base">
                  1. Nature of Platform — Healthcare Access Facilitator
                </h4>
                <p>
                  Aapka operates as a healthcare navigation, hospital discovery, and administrative care-coordination platform. We do not independently practice medicine, prescribe controlled drugs, or substitute an emergency room physician. All clinical diagnoses, surgical procedures, hospitalizations, and diagnostic tests are performed solely by licensed partner hospitals, doctors, and NABL-accredited laboratories.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className="font-serif font-bold text-slate-900 text-sm sm:text-base flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>2. Life-Threatening Medical Emergencies</span>
                </h4>
                <p>
                  While our 24/7 clinical desk provides rapid emergency pre-coordination, ICU bed staging, and ambulance assistance, in any immediate life-threatening emergency (acute chest pain, stroke symptoms, severe trauma), patients or attendants should proceed directly to the nearest emergency casualty center or dial national emergency services alongside contacting Aapka.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className="font-serif font-bold text-slate-900 text-sm sm:text-base">
                  3. Treatment Estimates &amp; Transparent Tariffs
                </h4>
                <p>
                  Pre-negotiated surgical estimates reflect institutional rates quoted for standard clinical pathways prior to admission. Final hospital invoices remain subject to actual clinical complications, ICU extensions, implants requested, or comorbidities identified by the treating surgical team, with written transparency maintained throughout.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className="font-serif font-bold text-slate-900 text-sm sm:text-base">
                  4. Accuracy of Submitted Documents &amp; User Conduct
                </h4>
                <p>
                  Users confirm that medical reports, identity records, and scheme eligibility documents submitted to Aapka are accurate and shared with appropriate authorization. Misuse of platform forms for automated spam, malware uploads, or deceptive inquiries is prohibited.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className="font-serif font-bold text-slate-900 text-sm sm:text-base">
                  5. Governing Law &amp; Jurisdiction
                </h4>
                <p>
                  These Terms are governed by the laws of India. Any dispute arising out of or in connection with platform services shall fall under the exclusive jurisdiction of the competent courts in New Delhi / Ghaziabad (Uttar Pradesh), India.
                </p>
              </section>
            </>
          )}

          {tab === 'governance' && (
            <>
              <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 text-xs text-emerald-950 space-y-1.5">
                <p className="font-bold flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span>Aapka Clinical Governance &amp; Patient-First Charter</span>
                </p>
                <p>
                  Every partner hospital, diagnostic center, and Swasthya-Mitra field coordinator operates under binding ethical transparency standards designed to eliminate middlemen exploitation.
                </p>
              </div>

              <section className="space-y-2">
                <h4 className="font-serif font-bold text-slate-900 text-sm sm:text-base">
                  1. Contractual Hospital Empanelment Criteria
                </h4>
                <p>
                  Network hospitals are vetted for active clinical registrations, emergency casualty readiness, qualified senior consultants, infection-control standards, and willingness to commit to pre-audited institutional tariffs.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className="font-serif font-bold text-slate-900 text-sm sm:text-base">
                  2. Zero-Tout &amp; Anti-Gouging Mandate
                </h4>
                <p>
                  Aapka strictly prohibits hidden patient referral markups, unauthorized billing inflation, and unlicensed gatekeepers. Written treatment package breakups and Ayushman Bharat (PM-JAY) eligibility checks are communicated clearly prior to admission.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className="font-serif font-bold text-slate-900 text-sm sm:text-base">
                  3. Independent Second-Opinion Integrity
                </h4>
                <p>
                  Clinical recommendations remain strictly guided by patient medical benefit; patients retain full autonomy to compare institutional options or decline elective procedures at any stage.
                </p>
              </section>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 sm:px-8 py-4 border-t border-slate-100 bg-slate-50/60 flex flex-wrap items-center justify-between gap-3 text-xs shrink-0">
          <span className="text-slate-600 font-medium flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
            <span>DPDP Act 2023 &amp; SPDI Rules Compliant</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-white font-semibold cursor-pointer transition-colors"
          >
            Close &amp; Acknowledge
          </button>
        </div>
      </div>
    </div>
  );
};
