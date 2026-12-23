import React from 'react';
import { ArrowRight, CheckCircle2, PhoneCall } from 'lucide-react';
import { SPECIALITIES_LIST } from '../data/specialitiesData';

interface SpecialitiesPageProps {
  onSelectSpeciality: (specialityTitle: string, subSpeciality?: string) => void;
}

export const SpecialitiesPage: React.FC<SpecialitiesPageProps> = ({ onSelectSpeciality }) => {
  return (
    <div className="py-4 sm:py-6 space-y-6 sm:space-y-8 bg-transparent">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="p-6 sm:p-8 lg:p-10 rounded-3xl bg-white/95 backdrop-blur-md border border-sky-100 shadow-xs relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600" />

          <div className="relative max-w-3xl space-y-3">
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 leading-[1.18]">
              Clinical Specialities
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Select any medical speciality below to request immediate doctor consultation, pre-negotiated surgery quotes, or emergency bed staging.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-4 text-xs sm:text-sm font-semibold text-slate-700">
              <span className="flex items-center gap-1.5 text-sky-800">
                <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" /> 250+ Partner Hospitals
              </span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1.5 text-sky-800">
                <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" /> Senior Super-Specialists
              </span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1.5 text-sky-800">
                <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" /> Pre-Audited Treatment Costs
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Clickable Specialities Grid -> Opens Coordination Form Pre-Filled With Exact Speciality */}
      <section id="specialities" className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {SPECIALITIES_LIST.map((spec) => {
            const Icon = spec.icon;
            return (
              <article
                key={spec.id}
                role="button"
                tabIndex={0}
                onClick={() => onSelectSpeciality(spec.title)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectSpeciality(spec.title);
                  }
                }}
                aria-label={`Request coordination for ${spec.title}`}
                className="group relative rounded-3xl bg-white/95 backdrop-blur-md border border-sky-100 hover:border-sky-400 shadow-[0_4px_24px_-4px_rgba(2,132,199,0.06)] hover:shadow-[0_16px_36px_-6px_rgba(2,132,199,0.14)] transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between space-y-4 overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600" />

                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center border shadow-2xs group-hover:scale-105 transition-transform ${spec.accent}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10.5px] font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-sky-50 text-sky-800 border border-sky-200/70">
                      {spec.tag}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold font-serif text-slate-950 tracking-tight leading-snug group-hover:text-sky-900 transition-colors">
                    {spec.title}
                  </h2>

                  <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                    {spec.description}
                  </p>

                  <div className="pt-2 flex flex-wrap gap-1.5">
                    {spec.procedures.map((proc, pIdx) => (
                      <button
                        key={pIdx}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectSpeciality(spec.title, proc);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-sky-50/80 hover:bg-sky-600 border border-sky-200/70 hover:border-sky-600 text-[11px] font-medium text-slate-700 hover:text-white transition-colors cursor-pointer group/chip"
                      >
                        <CheckCircle2 className="w-3 h-3 text-sky-600 group-hover/chip:text-white shrink-0 transition-colors" />
                        <span>{proc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-sky-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-sky-700 group-hover:text-sky-900 flex items-center gap-1.5 transition-colors">
                    <span>Request Speciality Care</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <span className="text-[11px] font-semibold text-slate-400">24/7 Desk</span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Bottom Direct Helpline Bar */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="p-6 sm:p-8 rounded-3xl bg-white/95 backdrop-blur-md border border-sky-100 text-slate-900 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600" />

          <div className="space-y-1.5 max-w-xl">
            <h3 className="text-xl sm:text-2xl font-semibold font-serif text-slate-900">
              Need urgent specialist triage or cardiac/emergency transfer?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-normal">
              Call our 24/7 clinical desk directly or click any speciality card above to initiate immediate coordination.
            </p>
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
