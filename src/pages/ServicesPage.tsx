import React, { useState } from 'react';
import { ServicesShowcase } from '../components/ServicesShowcase';
import { 
  Building2, 
  FlaskConical, 
  ShieldCheck, 
  CheckCircle2, 
  PhoneCall,
  HeartPulse,
  Activity,
  Brain,
  Eye,
  Stethoscope,
  Baby,
  Bone,
  Droplets
} from 'lucide-react';
import type { Translations } from '../i18n/translations';

interface ServicesPageProps {
  t?: Translations['services'];
}

type ServicesCoSection = 'all' | 'services' | 'specialities';

export const ServicesPage: React.FC<ServicesPageProps> = ({ t }) => {
  const [activeCoSection, setActiveCoSection] = useState<ServicesCoSection>('all');

  const specialitiesList = [
    {
      title: "Cardiology & Cardiac Care",
      tag: "Heart & Vascular",
      icon: HeartPulse,
      accent: "text-rose-700 bg-rose-50 border-rose-200/80",
      description: "Emergency cath-lab staging, angioplasty, CABG bypass surgery, pacemaker implantation, and cardiac ICU routing.",
      procedures: ["Coronary Angiography", "CABG / Bypass", "Cardiac ICU Staging"]
    },
    {
      title: "Oncology & Cancer Care",
      tag: "Comprehensive Cancer",
      icon: Activity,
      accent: "text-sky-700 bg-sky-50 border-sky-200/80",
      description: "Multi-specialty tumor board guidance, surgical oncology, chemotherapy protocols, and pre-audited institutional tariffs.",
      procedures: ["Surgical Oncology", "Chemotherapy Plans", "Senior Second Opinion"]
    },
    {
      title: "Orthopaedics & Joint Care",
      tag: "Bones & Trauma",
      icon: Bone,
      accent: "text-amber-700 bg-amber-50 border-amber-200/80",
      description: "Total knee & hip replacement, spine decompression, arthroscopy, and emergency fracture reconstruction.",
      procedures: ["Knee & Hip Replacement", "Spine Surgery", "Trauma Care"]
    },
    {
      title: "Neurology & Neurosurgery",
      tag: "Brain & Spine",
      icon: Brain,
      accent: "text-indigo-700 bg-indigo-50 border-indigo-200/80",
      description: "Urgent neuro-surgical evaluation, brain tumor intervention, stroke care, and high-dependency neurological recovery.",
      procedures: ["Brain Tumor Surgery", "Stroke Triage", "Neuro ICU"]
    },
    {
      title: "Nephrology & Urology",
      tag: "Kidney & Urinary",
      icon: Droplets,
      accent: "text-cyan-700 bg-cyan-50 border-cyan-200/80",
      description: "Laser kidney stone removal (RIRS / PCNL), prostate procedures, dialysis scheduling, and renal specialist routing.",
      procedures: ["Kidney Stone Laser", "TURP / Prostate", "Dialysis Support"]
    },
    {
      title: "General & Laparoscopic Surgery",
      tag: "Minimally Invasive",
      icon: Stethoscope,
      accent: "text-teal-700 bg-teal-50 border-teal-200/80",
      description: "Pre-negotiated keyhole surgery packages for gallbladder stones, hernia repair, appendicitis, and gastrointestinal care.",
      procedures: ["Gallbladder Surgery", "Hernia Repair", "Laparoscopic Procedures"]
    },
    {
      title: "Maternity & Gynecology",
      tag: "Women's Health",
      icon: Baby,
      accent: "text-pink-700 bg-pink-50 border-pink-200/80",
      description: "Safe obstetric delivery packages, high-risk pregnancy coordination, hysterectomy, and cashless insurance clearance.",
      procedures: ["Normal & C-Section", "High-Risk Maternity", "Gynec Surgery"]
    },
    {
      title: "Ophthalmology & Eye Care",
      tag: "Vision Specialists",
      icon: Eye,
      accent: "text-emerald-700 bg-emerald-50 border-emerald-200/80",
      description: "Phacoemulsification cataract surgeries, retinal diagnostics, and affordable intraocular lens packages.",
      procedures: ["Cataract Phaco", "Retina Evaluation", "Vision Screening"]
    },
    {
      title: "Gastroenterology & Internal Medicine",
      tag: "Digestive & Critical Care",
      icon: ShieldCheck,
      accent: "text-blue-700 bg-blue-50 border-blue-200/80",
      description: "Endoscopy, liver & hepatobiliary treatment, acute medical admissions, and chronic internal medicine specialist consults.",
      procedures: ["Endoscopy / ERCP", "Liver & GI Care", "Critical Care Routing"]
    }
  ];

  const patientPillars = [
    {
      step: "01",
      title: "Pre-Negotiated Hospital Tariffs",
      subtitle: "Written price protection with pre-negotiated package discounts across 250+ network hospitals.",
      image: "/services/hospitalization.webp",
      badge: "Surgical Protection",
      icon: Building2,
      points: [
        "Up to 50% savings on major surgeries",
        "Bed & ICU pre-allocation before arrival",
        "Line-by-line hospital bill pre-audit",
        "Dedicated on-site patient facilitator"
      ]
    },
    {
      step: "02",
      title: "Accredited Diagnostic Routing",
      subtitle: "Doorstep pathology sample collection and high-precision diagnostics delivered digitally.",
      image: "/services/pathology.webp",
      badge: "Lab & Pathology",
      icon: FlaskConical,
      points: [
        "NABL-accredited diagnostic partner labs",
        "Doorstep blood & sample pickup",
        "Verified digital reports under 24 hours",
        "Subsidized institutional tariff pricing"
      ]
    },
    {
      step: "03",
      title: "Cashless Insurance & Ayushman Desk",
      subtitle: "End-to-end guidance for Ayushman Bharat (PM-JAY) and corporate/private TPA health insurance.",
      image: "/services/insurance.webp",
      badge: "100% Cashless",
      icon: ShieldCheck,
      points: [
        "On-ground TPA pre-authorization support",
        "Ayushman Bharat (PM-JAY) eligibility check",
        "Zero hidden fees or discharge surprises",
        "Elimination of tout and middleman markups"
      ]
    }
  ];

  const showServices = activeCoSection === 'all' || activeCoSection === 'services';
  const showSpecialities = activeCoSection === 'all' || activeCoSection === 'specialities';

  return (
    <div className="py-4 sm:py-6 space-y-6 sm:space-y-8 bg-transparent">
      
      {/* Page Header (Aura Wave & Clinical Lattice Theme) */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="p-6 sm:p-8 lg:p-10 rounded-3xl bg-white/95 backdrop-blur-md border border-sky-100 shadow-xs relative overflow-hidden space-y-5">
          {/* Precision Beveled Aura Top Rim Gradient */}
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600" />

          <div className="relative max-w-3xl space-y-3">
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 leading-[1.18]">
              Healthcare Services &amp; Specialities
            </h1>
            
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Transparent surgical coordination, diagnostic testing, emergency transfer, and multi-specialty hospital guidance across Bharat.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-4 text-xs sm:text-sm font-semibold text-slate-700">
              <span className="flex items-center gap-1.5 text-sky-800">
                <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" /> Zero Hidden Charges
              </span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1.5 text-sky-800">
                <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" /> 24/7 Clinical Coordination
              </span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1.5 text-sky-800">
                <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" /> Pre-Negotiated Hospital Rates
              </span>
            </div>
          </div>

          {/* Co-Section Navigation Tabs: Services & Specialities */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => setActiveCoSection('all')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                activeCoSection === 'all'
                  ? 'bg-gradient-to-r from-sky-600 to-blue-600 text-white border-sky-600 shadow-sm'
                  : 'bg-sky-50/70 text-slate-700 border-sky-200/80 hover:bg-sky-100 hover:text-slate-900'
              }`}
            >
              Services &amp; Specialities
            </button>
            <button
              type="button"
              onClick={() => setActiveCoSection('services')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                activeCoSection === 'services'
                  ? 'bg-gradient-to-r from-sky-600 to-blue-600 text-white border-sky-600 shadow-sm'
                  : 'bg-sky-50/70 text-slate-700 border-sky-200/80 hover:bg-sky-100 hover:text-slate-900'
              }`}
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => setActiveCoSection('specialities')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                activeCoSection === 'specialities'
                  ? 'bg-gradient-to-r from-sky-600 to-blue-600 text-white border-sky-600 shadow-sm'
                  : 'bg-sky-50/70 text-slate-700 border-sky-200/80 hover:bg-sky-100 hover:text-slate-900'
              }`}
            >
              Specialities
            </button>
          </div>
        </div>
      </div>

      {/* Co-Section 1: Services Showcase (Informational Only — No Form / Modal Popups) */}
      {showServices && (
        <>
          <ServicesShowcase t={t} />

          {/* Patient Care Principles Section */}
          <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-4 sm:space-y-5">
            <div className="max-w-3xl space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">
                Our Patient Charter
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900">
                How Aapka Protects Patients Across Every Pathway
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Every procedure, diagnostic test, and insurance claim is executed with institutional diligence and zero commission to middlemen.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
              {patientPillars.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div 
                    key={idx}
                    className="group rounded-3xl bg-white/95 backdrop-blur-md border border-sky-100 shadow-xs hover:shadow-lg hover:border-sky-300 transition-all duration-300 flex flex-col justify-between overflow-hidden relative"
                  >
                    <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 z-10" />

                    <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                      <img 
                        src={item.image} 
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-900/20 to-transparent" />
                      
                      <div className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[10.5px] font-bold text-slate-900 tracking-wider uppercase shadow-xs border border-white/60">
                        {item.badge}
                      </div>

                      <div className="absolute -bottom-5 left-6 w-11 h-11 rounded-2xl bg-white shadow-md border border-slate-100 flex items-center justify-center text-sky-700">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <div className="pt-8 px-6 sm:px-7 pb-6 sm:pb-7 flex flex-col justify-between flex-grow space-y-4">
                      <div className="space-y-2">
                        <h3 className="text-xl font-bold text-slate-950 font-serif leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                          {item.subtitle}
                        </p>

                        <ul className="space-y-2 pt-3 border-t border-sky-100">
                          {item.points.map((pt, pIdx) => (
                            <li key={pIdx} className="flex items-start gap-2 text-xs text-slate-700">
                              <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </>
      )}

      {/* Co-Section 2: Clinical Specialities */}
      {showSpecialities && (
        <section id="specialities" className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-5">
          <div className="max-w-3xl space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">
              Clinical Departments
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900">
              Specialities
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Verified super-specialty doctors and surgical packages across our 250+ partner hospitals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
            {specialitiesList.map((spec, sIdx) => {
              const Icon = spec.icon;
              return (
                <article
                  key={sIdx}
                  className="group relative rounded-3xl bg-white/95 backdrop-blur-md border border-sky-100 hover:border-sky-300 shadow-[0_4px_24px_-4px_rgba(2,132,199,0.06)] hover:shadow-lg transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between space-y-4 overflow-hidden"
                >
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600" />

                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className={`w-11 h-11 rounded-2xl flex items-center justify-center border shadow-2xs ${spec.accent}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10.5px] font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-sky-50 text-sky-800 border border-sky-200/70">
                        {spec.tag}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold font-serif text-slate-950 tracking-tight leading-snug">
                      {spec.title}
                    </h3>

                    <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                      {spec.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-sky-100 flex flex-wrap gap-1.5">
                    {spec.procedures.map((proc, pIdx) => (
                      <span
                        key={pIdx}
                        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-sky-50/70 border border-sky-200/60 text-[11px] font-medium text-slate-700"
                      >
                        <CheckCircle2 className="w-3 h-3 text-sky-600 shrink-0" />
                        <span>{proc}</span>
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Bottom Direct Helpline Bar */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="p-6 sm:p-8 rounded-3xl bg-white/95 backdrop-blur-md border border-sky-100 text-slate-900 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600" />

          <div className="space-y-1.5 max-w-xl">
            <h3 className="text-xl sm:text-2xl font-semibold font-serif text-slate-900">Need immediate care navigation or surgery check?</h3>
            <p className="text-xs sm:text-sm text-slate-600 font-normal">Our clinical coordinators stage beds and alert emergency doctors promptly.</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="tel:+918860880044"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-700 hover:to-cyan-700 text-white font-semibold text-xs sm:text-sm transition-all shadow-md shadow-sky-600/20 flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4 text-cyan-100" />
              <span>Call +91 88608 80044</span>
            </a>
          </div>
        </div>
      </div>

    </div>
  );
};
