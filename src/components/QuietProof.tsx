import React, { useState } from 'react';
import { Award, Trophy, Medal, X, ExternalLink, Newspaper, CheckCircle2 } from 'lucide-react';
import type { Translations } from '../i18n/translations';

interface QuietProofProps {
  t?: Translations['proof'];
}

export const QuietProof: React.FC<QuietProofProps> = ({ t }) => {
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string; title: string } | null>(null);

  // Key photo awards with verified ceremony photography
  const photoAwards = [
    {
      id: "swati-rai",
      title: "Swati Rai Award for Excellence in Entrepreneurship",
      badge: "WINNER 2024 (₹10 Lakh)",
      organization: "Sankalp Bharat Summit 2024",
      description: "Winners of the prestigious Swati Rai Award (1st prize of ₹10 lakh) for Excellence in Entrepreneurship, driving healthcare access to rural & tribal Bharat.",
      image: "/awards/swati-rai-sankalp-photo.png"
    },
    {
      id: "ficci",
      title: "FICCI Healthcare Excellence Awards",
      badge: "FINALIST (TOP 3)",
      organization: "FICCI New Delhi",
      description: "Top 3 Finalist in Patient Service Delivery at the national FICCI Healthcare India Excellence Awards, evaluated by eminent healthcare leaders.",
      image: "/awards/ficci-healthcare-photo.png"
    },
    {
      id: "iim-kashipur",
      title: "Scale UP Pitchathon — Uththistha 2024",
      badge: "1st RUNNER-UP",
      organization: "IIM Kashipur",
      description: "Recognized as first runner-up among 70 competitive startups at the Scale UP pitchathon at Uththistha 2024, organized by IIM Kashipur.",
      image: "/awards/iim-kashipur-photo.png"
    }
  ];

  // Full Institutional Accolades & Founder Honors
  const institutionalAccolades = [
    {
      title: "Ministry of Commerce & Industry and MeitY",
      recognition: "NATIONAL PARTNER",
      subtitle: "Partnered with Ministry of Commerce and Ministry of Electronic and Information Technology",
      tag: "Govt of India"
    },
    {
      title: "AMBA & BGA Business Excellence Awards, London UK",
      recognition: "FIRST RUNNER-UP",
      subtitle: "Start-Up of the Year — Prabal Pratap Singh (Goa Institute of Management), only Asian finalist",
      tag: "Global Accolade"
    },
    {
      title: "IIM Udaipur Incubation Centre (IIMUIC)",
      recognition: "INCUBATED STARTUP",
      subtitle: "Incubated and mentored under premier national enterprise acceleration framework",
      tag: "National Incubation"
    },
    {
      title: "Techpreneur 2.0 by HDFC ERGO, Google & BCG",
      recognition: "TOP 10 FINALIST",
      subtitle: "Selected in top 10 finalists out of 700+ competing startups",
      tag: "Technology & Innovation"
    },
    {
      title: "HDFC Parivartan Grant",
      recognition: "GRANT WINNER",
      subtitle: "Institutional grant supporting patient financial protection and emergency care access",
      tag: "Social Impact"
    },
    {
      title: "Rotary Delhi Startup Awards",
      recognition: "STARTUP OF THE YEAR",
      subtitle: "Recognized as Startup of the Year for high-impact social healthcare delivery",
      tag: "Leadership"
    },
    {
      title: "Janhit Jagran Business Award",
      recognition: "WINNER",
      subtitle: "Honored by Dainik Jagran for grassroots patient empowerment and price transparency",
      tag: "National Media"
    },
    {
      title: "Strategic Leadership Impact Award",
      recognition: "WINNER",
      subtitle: "Awarded to Prabal Pratap Singh for disruptive healthcare access in tier-2/3 India",
      tag: "Leadership"
    }
  ];

  const mediaOutlets = [
    "Rajasthan Patrika",
    "Dainik Bhaskar",
    "Dainik Jagran",
    "Amar Ujala",
    "Major Regional News Networks"
  ];

  return (
    <section id="recognition" className="py-6 sm:py-7 lg:py-8 bg-white/70 backdrop-blur-sm border-t border-sky-100/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-5 sm:space-y-6">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-1.5">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-slate-900 leading-[1.18]">
            Awards &amp; Recognition
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
            Recognized by premier healthcare bodies, national incubation centres, and global business forums for pioneering transparent, dignified patient care and zero-debt healthcare navigation.
          </p>
        </div>

        {/* 3 Real Ceremony Photo Cards (Aura Wave & Clinical Lattice Theme) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {photoAwards.map((award) => (
            <div 
              key={award.id}
              className="group flex flex-col justify-between bg-white/95 backdrop-blur-md rounded-3xl border border-sky-100 shadow-[0_4px_20px_-4px_rgba(2,132,199,0.06)] hover:shadow-xl hover:border-sky-300 transition-all duration-300 overflow-hidden relative"
            >
              {/* Precision Beveled Aura Top Rim Gradient */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 z-10" />

              <div>
                {/* Image Container with Zoom hint */}
                <div 
                  onClick={() => setSelectedImage({ src: award.image, alt: award.title, title: award.title })}
                  className="relative aspect-4/3 w-full overflow-hidden bg-slate-100 cursor-zoom-in"
                >
                  <img 
                    src={award.image} 
                    alt={award.title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                  {/* Top Badge Overlay */}
                  <div className="absolute top-3.5 left-3.5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/85 backdrop-blur-md text-white text-[11px] font-semibold tracking-tight border border-white/10 shadow-sm">
                      <Trophy className="w-3 h-3 text-cyan-300" />
                      <span>{award.badge}</span>
                    </span>
                  </div>

                  {/* Hover Hint */}
                  <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity text-[11px] font-medium text-white/90 flex items-center gap-1 bg-black/60 px-2.5 py-1 rounded-md backdrop-blur-xs">
                    <span>Click to view ceremony photo</span>
                    <ExternalLink className="w-3 h-3" />
                  </div>
                </div>

                {/* Card Details */}
                <div className="p-6 sm:p-7 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">
                    {award.organization}
                  </p>
                  <h3 className="text-lg font-bold text-slate-900 tracking-tight leading-snug font-serif">
                    {award.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {award.description}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 mt-2">
                <div className="pt-4 border-t border-sky-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                  <span className="text-sky-800 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky-600" />
                    <span>Verified Ceremony Event</span>
                  </span>
                  <span className="text-slate-400">Awarded on Stage</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 6 Grid of Prestigious Institutional Accolades */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-slate-900 font-serif">
            Institutional Honors & Industry Grants
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {institutionalAccolades.map((item, idx) => (
              <div 
                key={idx}
                className="p-6 rounded-2xl bg-white/95 backdrop-blur-md border border-sky-100/90 hover:border-sky-300 hover:shadow-md transition-all flex flex-col justify-between space-y-4 relative overflow-hidden"
              >
                <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-cyan-400 to-sky-500" />
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-sky-800 bg-sky-50 px-2.5 py-0.5 rounded-md border border-sky-200/60">
                      {item.tag}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-400">0{idx + 1}</span>
                  </div>

                  <h4 className="text-base font-bold text-slate-900 font-serif leading-snug">
                    {item.title}
                  </h4>

                  <p className="text-xs font-bold uppercase tracking-wider text-sky-700">
                    {item.recognition}
                  </p>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Media Coverage Strip */}
        <div className="p-8 rounded-2xl bg-white/95 backdrop-blur-md border border-sky-100 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600" />
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center text-slate-800 shrink-0 border border-sky-200/60">
              <Newspaper className="w-5 h-5 text-sky-700" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 font-serif">Featured in Leading National Media</h4>
              <p className="text-xs text-slate-500">Documenting our journey to transform tribal healthcare access</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {mediaOutlets.map((outlet, mIdx) => (
              <span 
                key={mIdx}
                className="px-3 py-1.5 rounded-lg bg-sky-50/70 text-slate-700 text-xs font-medium border border-sky-200/70"
              >
                {outlet}
              </span>
            ))}
          </div>
        </div>

      </div>

      {/* Lightbox Modal (Light Mode, Clean & Human) */}
      {selectedImage && (
        <div 
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.title}
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <div 
            className="relative max-w-4xl w-full bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/80">
              <h4 className="text-sm sm:text-base font-semibold text-slate-900 tracking-tight font-serif">
                {selectedImage.title}
              </h4>
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                className="p-1.5 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 sm:p-6 bg-slate-50/50 flex items-center justify-center">
              <img 
                src={selectedImage.src} 
                alt={selectedImage.alt}
                loading="lazy"
                decoding="async"
                className="max-h-[75vh] w-auto max-w-full object-contain rounded-xl shadow-xs border border-slate-200/60"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
