import React from 'react';
import {
  Globe,
  Video,
  HeartHandshake,
  Plane,
  Stethoscope,
  CheckCircle2,
  ArrowRight,
  PhoneCall
} from 'lucide-react';

interface InternationalPageProps {
  onOpenBooking: (service?: string, speciality?: string, subSpeciality?: string) => void;
}

export const InternationalPage: React.FC<InternationalPageProps> = ({ onOpenBooking }) => {
  const internationalServices = [
    {
      id: "medical-travel",
      title: "International Medical Travel to India",
      badge: "Medical Value Travel",
      icon: Plane,
      accent: "text-emerald-700 bg-emerald-50 border-emerald-200/80",
      description:
        "End-to-end treatment coordination for overseas patients seeking cardiac surgery, oncology, organ transplant, orthopaedics, or aesthetics & hair transplant at 250+ vetted Indian hospitals.",
      features: [
        "Written Treatment Cost Estimates",
        "Hospital Admission & ICU Staging",
        "Pre & Post-Op Clinical Escort"
      ],
      serviceKey: "hospitalization",
      subSpeciality: "International Patient Treatment in India"
    },
    {
      id: "nri-parent-care",
      title: "NRI & Overseas Family Care in India",
      badge: "For Families Abroad",
      icon: HeartHandshake,
      accent: "text-sky-700 bg-sky-50 border-sky-200/80",
      description:
        "Coordinate hospital admissions, surgery tariff audits, cashless billing checks, diagnostics, and bedside attendants for your parents and family in India from abroad.",
      features: [
        "Real-Time WhatsApp & Video Updates",
        "Pre-Audited Hospital Tariffs",
        "Dedicated On-Ground Swasthya-Mitra"
      ],
      serviceKey: "hospitalization",
      subSpeciality: "NRI Family Care Coordination in India"
    },
    {
      id: "global-teleconsult",
      title: "Worldwide Video Teleconsultation",
      badge: "Anywhere in the World",
      icon: Video,
      accent: "text-cyan-700 bg-cyan-50 border-cyan-200/80",
      description:
        "Direct virtual video consultations with senior Indian cardiologists, oncologists, transplant surgeons, and general specialists from anywhere outside India.",
      features: [
        "Senior Super-Specialists",
        "Digital Prescriptions & Follow-Up",
        "Cross-Timezone Scheduling"
      ],
      serviceKey: "teleconsult",
      subSpeciality: "Worldwide Video Teleconsultation"
    },
    {
      id: "global-second-opinion",
      title: "Cross-Border Second Medical Opinion",
      badge: "Independent Specialist Review",
      icon: Stethoscope,
      accent: "text-indigo-700 bg-indigo-50 border-indigo-200/80",
      description:
        "Send MRI/CT scans, pathology reports, or surgical estimates to senior board-certified Indian clinicians for an unbiased treatment plan review before travel or surgery.",
      features: [
        "Report & Scan Evaluation",
        "Unbiased Line-of-Treatment Review",
        "Cost & Hospital Comparison"
      ],
      serviceKey: "opinion",
      subSpeciality: "International Super-Specialist Second Opinion"
    }
  ];

  return (
    <div className="py-4 sm:py-6 space-y-6 sm:space-y-8 bg-transparent">
      {/* 1. International Client Services Hero Banner */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="p-6 sm:p-8 lg:p-10 rounded-3xl bg-white/95 backdrop-blur-md border border-sky-100 shadow-xs relative overflow-hidden space-y-5">
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-600" />

          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200/80 text-xs font-bold uppercase tracking-wider text-sky-800">
              <Globe className="w-3.5 h-3.5 text-sky-600" />
              <span>International Client Care</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 leading-[1.18]">
              International Medical Travel &amp; NRI Family Care
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Dedicated cross-border healthcare coordination for international patients seeking verified treatment in India and NRI families caring for loved ones back home.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onOpenBooking(
                    'hospitalization',
                    'International & NRI Care Coordination',
                    'International Client Inquiry'
                  )
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white font-semibold text-xs sm:text-sm transition-all shadow-md shadow-sky-600/20 cursor-pointer"
              >
                <span>Request International Care Support</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="tel:+918860880044"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-900 font-semibold text-xs sm:text-sm transition-colors shadow-2xs"
              >
                <PhoneCall className="w-4 h-4 text-sky-700" />
                <span>+91 88608 80044</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. The 4 International Healthcare Business Services */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-5">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700">
            <Globe className="w-3.5 h-3.5" />
            <span>Global Patient Services</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900">
            Services for Overseas Patients &amp; NRI Families
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Select any international service below to connect directly with our clinical coordination team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {internationalServices.map((svc) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.id}
                className="rounded-3xl bg-white/95 backdrop-blur-md border border-sky-100 hover:border-sky-300 shadow-xs hover:shadow-md transition-all p-6 sm:p-8 flex flex-col justify-between space-y-5 relative overflow-hidden"
              >
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600" />

                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center border ${svc.accent}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-sky-50 text-sky-800 border border-sky-200/70">
                      {svc.badge}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-slate-900 leading-snug">
                    {svc.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {svc.description}
                  </p>

                  <div className="pt-1 space-y-1.5">
                    {svc.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-sky-100">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenBooking(
                        svc.serviceKey,
                        'International & NRI Care Coordination',
                        svc.subSpeciality
                      )
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:text-sky-950 transition-colors cursor-pointer"
                  >
                    <span>Request {svc.title}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
