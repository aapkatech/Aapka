import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Trophy, ArrowRight, X, ExternalLink } from 'lucide-react';
import type { Translations } from '../i18n/translations';

interface QuietProofProps {
  t?: Translations['proof'];
}

export const QuietProof: React.FC<QuietProofProps> = () => {
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string; title: string } | null>(null);

  // Strictly the 3 Home National Awards (International honors consolidated on /international)
  const homeAwards = [
    {
      id: "swati-rai",
      title: "Swati Rai Award",
      subtitle: "Excellence in Entrepreneurship",
      badge: "WINNER (₹10 Lakh)",
      organization: "Sankalp Bharat Summit",
      image: "/awards/swati-rai-sankalp-photo.png"
    },
    {
      id: "ficci",
      title: "FICCI Healthcare",
      subtitle: "India Excellence Awards",
      badge: "TOP 3 FINALIST",
      organization: "FICCI New Delhi",
      image: "/awards/ficci-healthcare-photo.png"
    },
    {
      id: "techpreneur-2",
      title: "Techpreneur 2.0",
      subtitle: "National Enterprise Innovation",
      badge: "TOP 10 FINALIST",
      organization: "HDFC ERGO • Google • BCG",
      image: "/media/techpreneur-google-hdfc-bcg.webp"
    }
  ];

  return (
    <section id="recognition" className="py-6 sm:py-7 lg:py-8 bg-white/70 backdrop-blur-sm border-t border-sky-100/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-5 sm:space-y-6">

        {/* Section Header (Awards Title Only, No Paragraph Description) */}
        <div className="max-w-3xl">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-slate-900 leading-[1.18]">
            Awards
          </h2>
        </div>

        {/* 3 Core Awards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {homeAwards.map((award) => (
            <div
              key={award.id}
              className="group flex flex-col bg-white/95 backdrop-blur-md rounded-3xl border border-sky-100 shadow-[0_4px_20px_-4px_rgba(2,132,199,0.06)] hover:shadow-xl hover:border-sky-300 transition-all duration-300 overflow-hidden relative"
            >
              {/* Precision Beveled Aura Top Rim Gradient */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 z-10" />

              {/* Visual Header: Verified Ceremony Photo or Institutional Crest */}
              {award.image ? (
                <div
                  onClick={() => setSelectedImage({ src: award.image!, alt: award.title, title: `${award.title} — ${award.subtitle}` })}
                  className="relative aspect-4/3 w-full overflow-hidden bg-slate-100 cursor-zoom-in"
                >
                  <img
                    src={award.image}
                    alt={award.title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                  <div className="absolute top-3.5 left-3.5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/85 backdrop-blur-md text-white text-[11px] font-semibold tracking-tight border border-white/10 shadow-sm">
                      <Trophy className="w-3 h-3 text-cyan-300" />
                      <span>{award.badge}</span>
                    </span>
                  </div>

                  <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity text-[11px] font-medium text-white/90 flex items-center gap-1 bg-black/60 px-2.5 py-1 rounded-md backdrop-blur-xs">
                    <span>View ceremony photo</span>
                    <ExternalLink className="w-3 h-3" />
                  </div>
                </div>
              ) : (
                <div className="relative aspect-4/3 w-full overflow-hidden bg-gradient-to-br from-slate-900 via-sky-950 to-cyan-950 p-6 flex flex-col justify-between text-white">
                  <div className="flex items-start justify-between">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-white text-[11px] font-semibold tracking-tight border border-white/15 shadow-sm">
                      <Trophy className="w-3 h-3 text-amber-300" />
                      <span>{award.badge}</span>
                    </span>
                    <div className="w-10 h-10 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center">
                      <Award className="w-5 h-5 text-amber-300" />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-cyan-300">
                      {award.organization}
                    </p>
                    <p className="font-serif text-2xl font-semibold tracking-tight text-white">
                      {award.title}
                    </p>
                    <p className="text-xs text-slate-300">
                      {award.subtitle}
                    </p>
                  </div>
                </div>
              )}

              {/* Card Details (Clean, No Stage Footer Text) */}
              <div className="p-6 sm:p-7 space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">
                  {award.organization}
                </p>
                <h3 className="text-xl font-bold text-slate-900 tracking-tight leading-snug font-serif">
                  {award.title}
                </h3>
                <p className="text-xs sm:text-sm font-medium text-slate-600">
                  {award.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Circular More Button Navigating to Media Page */}
        <div className="flex justify-center sm:justify-end pt-1">
          <Link
            to="/media"
            aria-label="View more awards, photos, and recognition on Media page"
            className="group w-20 h-20 rounded-full bg-gradient-to-br from-sky-600 via-sky-700 to-blue-700 hover:from-sky-500 hover:to-blue-600 text-white shadow-lg shadow-sky-600/25 hover:shadow-xl hover:scale-105 transition-all duration-200 flex flex-col items-center justify-center gap-0.5 border-2 border-white ring-1 ring-sky-200"
          >
            <span className="text-xs font-bold tracking-wider uppercase">More</span>
            <ArrowRight className="w-4 h-4 text-cyan-200 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

      </div>

      {/* Lightbox Modal (Ceremony Photo Zoom) */}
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
