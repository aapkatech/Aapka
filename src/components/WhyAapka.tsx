import React from 'react';
import { 
  Building2, 
  HeartHandshake, 
  ShieldCheck, 
  CheckCircle2,
  Quote
} from 'lucide-react';
import type { Language } from '../i18n/translations';

interface WhyAapkaProps {
  lang?: Language;
  onOpenBooking?: (service?: string) => void;
}

export const WhyAapka: React.FC<WhyAapkaProps> = ({ lang = 'en' }) => {
  const isHi = lang === 'hi';

  const content = {
    title: isHi ? "AAPKA ही क्यों?" : "Why AAPKA?",
    subtitle: isHi 
      ? "स्वास्थ्य सेवा केवल इलाज नहीं, विश्वास और सम्मान का विषय है। जब परिवार को चिकित्सा सहायता की आवश्यकता होती है, तो हम हर कदम पर उनके साथ खड़े रहते हैं।"
      : "Healthcare decisions are deeply personal. When your family faces medical uncertainty, you deserve clear guidance, transparent costs, and a trusted hand at every step.",
    cards: [
      {
        icon: Building2,
        title: isHi ? "सत्यापित अस्पताल और डॉक्टर" : "Verified Hospital & Doctor Access",
        accent: "text-teal-700 bg-teal-50 border-teal-200/70",
        points: isHi ? [
          "250+ सत्यापित अस्पतालों में रियल-टाइम बेड उपलब्धता",
          "वरिष्ठ सर्जनों और विशेषज्ञ डॉक्टरों से सीधा संपर्क",
          "इमरजेंसी में बिना देरी के त्वरित दाखिला"
        ] : [
          "Real-time bed availability across 250+ network hospitals",
          "Direct referral to vetted surgeons & senior specialists",
          "Zero waitlist delays during emergency admissions"
        ],
        quote: isHi 
          ? "इमरजेंसी में अस्पताल दर अस्पताल भटकने से पूरी मुक्ति।"
          : "No wandering between hospital desks in medical distress."
      },
      {
        icon: HeartHandshake,
        title: isHi ? "समर्पित केयर नेविगेटर" : "Dedicated Care Navigators",
        accent: "text-sky-700 bg-sky-50 border-sky-200/70",
        points: isHi ? [
          "अस्पताल काउंटर पर 1-ऑन-1 व्यक्तिगत मार्गदर्शक साथी",
          "भर्ती, टीपीए बीमा और कागजी औपचारिकताओं का पूरा जिम्मा",
          "17+ शहरों में मरीजों और उनके परिवारों के लिए निरंतर सहायता"
        ] : [
          "1-on-1 personal patient escort at hospital admission desks",
          "Complete paperwork, TPA insurance & triage clearance",
          "Compassionate bedside coordination across 17+ cities"
        ],
        quote: isHi
          ? "अस्पताल की भीड़ में आप कभी अकेले नहीं हैं, हर कदम पर परिवार जैसा साथ।"
          : "You are never left alone in a crowded hospital lobby."
      },
      {
        icon: ShieldCheck,
        title: isHi ? "पारदर्शी दरें एवं योजना लाभ" : "Transparent Tariffs & Scheme Access",
        accent: "text-amber-700 bg-amber-50 border-amber-200/70",
        points: isHi ? [
          "पहले से तय रियायती पैकेज — डिस्चार्ज पर कोई सरप्राइज चार्ज नहीं",
          "आयुष्मान भारत (PM-JAY) कैशलेस क्लेम में शत-प्रतिशत सहायता",
          "बिचौलियों और दलालों के कमीशन पर सख्त पाबंदी"
        ] : [
          "Pre-negotiated surgery packages with written price protection",
          "100% cashless guidance for Ayushman Bharat (PM-JAY)",
          "Strict elimination of tout markups and middleman commissions"
        ],
        quote: isHi
          ? "अस्पताल में केवल उचित शुल्क — बिना किसी छुपे हुए खर्च के।"
          : "Pay only what is right — pre-negotiated before admission."
      }
    ]
  };

  return (
    <section className="py-5 sm:py-6 lg:py-7 bg-transparent border-t border-sky-100/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-4 sm:space-y-5">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-1.5">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-slate-900 leading-[1.2]">
            {content.title}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
            {content.subtitle}
          </p>
        </div>

        {/* 3 Refined & Elevated Healthcare Cards (Aura Wave & Clinical Lattice Theme) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 items-stretch">
          {content.cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div 
                key={idx}
                className="group relative p-6 sm:p-7 rounded-3xl bg-white/95 backdrop-blur-md border border-sky-100 shadow-[0_4px_24px_-4px_rgba(2,132,199,0.06)] hover:shadow-[0_16px_36px_-6px_rgba(2,132,199,0.14)] hover:border-sky-400/70 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Precision Beveled Aura Top Rim Gradient */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 transition-all" />

                <div className="space-y-5">
                  {/* Icon Header */}
                  <div className="flex items-center">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border shadow-2xs group-hover:scale-105 transition-transform ${card.accent}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Title */}
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 font-serif leading-snug tracking-tight">
                      {card.title}
                    </h3>
                  </div>

                  {/* Points Checklist with Clean & High-Legibility Typography */}
                  <ul className="space-y-3 pt-2 text-[13.5px] text-slate-700 font-normal leading-relaxed">
                    {card.points.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                        <span className="break-words">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Patient Assurance Quote */}
                <div className="mt-6 p-4 rounded-2xl bg-sky-50/60 border border-sky-100/90 flex items-start gap-2.5 text-xs text-slate-700 italic leading-relaxed">
                  <Quote className="w-3.5 h-3.5 text-sky-700 shrink-0 mt-0.5 opacity-80" />
                  <span className="leading-relaxed break-words">"{card.quote}"</span>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
