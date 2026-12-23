import React, { useState } from 'react';
import {
  Globe,
  Award,
  Trophy,
  Camera,
  Video,
  HeartHandshake,
  Plane,
  Stethoscope,
  ExternalLink,
  CheckCircle2,
  ArrowRight,
  PhoneCall,
  X,
  BookOpen
} from 'lucide-react';

interface InternationalPageProps {
  onOpenBooking: (service?: string, speciality?: string, subSpeciality?: string) => void;
}

export const InternationalPage: React.FC<InternationalPageProps> = ({ onOpenBooking }) => {
  const [selectedPhoto, setSelectedPhoto] = useState<{
    src: string;
    title: string;
    caption: string;
  } | null>(null);

  const internationalHonors = [
    {
      name: "AMBA & BGA Business Excellence Awards (London, UK)",
      badge: "First Runner-Up — Start-Up of the Year",
      region: "London, United Kingdom",
      organization: "AMBA & BGA Global Forum",
      highlight:
        "Honored on stage in London, UK as Start-Up of the Year finalist and First Runner-Up — representing India as the sole Non-European Country Finalist alongside finalists from the UK, Austria, France, and Spain."
    },
    {
      name: "TechBBQ International Showcase",
      badge: "Represented India",
      region: "Copenhagen, Denmark",
      organization: "TechBBQ Europe",
      highlight:
        "Represented India's rural and transparent healthcare access model on the European innovation stage at TechBBQ in Copenhagen, Denmark."
    },
    {
      name: "AIM2Flourish — UN PRME Global Innovation Showcase",
      badge: "UN SDGs 3, 8 & 10 Story",
      region: "Global PRME Platform",
      organization: "Case Western Reserve • UN PRME",
      highlight:
        "Profiled internationally for pairing digital triage with human care coordinators and written hospital price protection across underserved communities."
    }
  ];

  const internationalGallery = [
    {
      id: "amba-winning",
      title: "AMBA & BGA Startup of the Year Award — London, UK",
      caption:
        "Prabal Pratap Singh (Goa Institute of Management) honored on stage at the AMBA & BGA Business Excellence Awards in London, UK.",
      tag: "London, UK",
      image: "/media/amba-winning.webp"
    },
    {
      id: "techbbq-copenhagen",
      title: "Represented India at TechBBQ, Copenhagen (Denmark)",
      caption:
        "Showcasing Aapka's transparent healthcare navigation and clinical coordination model on the international stage at TechBBQ in Copenhagen, Denmark.",
      tag: "Copenhagen, Denmark",
      image: "/media/techbbq-copenhagen.webp"
    },
    {
      id: "amba-non-european",
      title: "Only Non-European Country Finalist at AMBA & BGA",
      caption:
        "Official AMBA & BGA Startup of the Year Finalists booklet highlighting India (SmartGram — Goa Institute of Management) as the sole non-European country finalist alongside UK, Austria, France, and Spain.",
      tag: "Only Non-European Finalist",
      image: "/media/amba-only-non-european-finalist.webp"
    },
    {
      id: "amar-ujala-amba",
      title: "Press Spotlight — AMBA & BGA Excellence Awards, London",
      caption:
        "Amar Ujala newspaper feature highlighting Prabal Pratap Singh and SmartGram/Aapka being honored internationally at the AMBA & BGA Excellence Awards in London.",
      tag: "Amar Ujala · London Coverage",
      image: "/press/amar-ujala-amba-clipping-v2.webp"
    }
  ];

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

  const aim2FlourishArticle = {
    publication: "AIM2Flourish • UN PRME Showcase",
    badge: "Global Innovation Story",
    title: "Bridging Rural Gaps Through Affordable Healthcare",
    url: "https://aim2flourish.com/innovations/bridging-rural-gaps-through-affordable-healthcare",
    institution: "Goa Institute of Management",
    summary:
      "Published on the global AIM2Flourish platform, this international story examines how Aapka (SP Rural India Services Pvt. Ltd.) and founder Prabal Pratap Singh pair a blended phygital network with transparent pre-negotiated hospital tariffs — aligned with UN Sustainable Development Goals 3, 8 & 10.",
    highlights: [
      "SDG 3: Good Health & Well-Being",
      "SDG 8: Decent Work & Economic Growth",
      "SDG 10: Reduced Inequalities"
    ]
  };

  return (
    <div className="py-4 sm:py-6 space-y-6 sm:space-y-8 bg-transparent">
      {/* 1. International Hero Banner */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="p-6 sm:p-8 lg:p-10 rounded-3xl bg-white/95 backdrop-blur-md border border-sky-100 shadow-xs relative overflow-hidden space-y-5">
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-600" />

          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200/80 text-xs font-bold uppercase tracking-wider text-sky-800">
              <Globe className="w-3.5 h-3.5 text-sky-600" />
              <span>International Presence &amp; Global Care</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 leading-[1.18]">
              Global Recognition &amp; Cross-Border Healthcare Coordination
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              All of Aapka&apos;s international awards from London and Copenhagen, UN PRME global case studies, overseas teleconsultation services, and NRI family care support in one dedicated hub.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onOpenBooking(
                    'hospitalization',
                    'International & NRI Care Coordination',
                    'Cross-Border / Overseas Patient Inquiry'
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

      {/* 2. International Awards & Recognition */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-5">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700">
            <Trophy className="w-3.5 h-3.5 text-amber-500" />
            <span>Global Honors &amp; Distinctions</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900">
            International Awards &amp; Recognition
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Aapka&apos;s healthcare access innovation honored across the United Kingdom, Denmark, and global United Nations PRME forums.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {internationalHonors.map((item, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-7 rounded-3xl bg-white/95 backdrop-blur-md border border-sky-100 shadow-xs hover:shadow-md hover:border-sky-300 transition-all space-y-3 relative overflow-hidden"
            >
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-400 via-sky-500 to-indigo-600" />
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10.5px] font-bold uppercase tracking-wider bg-amber-50 text-amber-900 px-3 py-1 rounded-full border border-amber-200/80">
                  {item.badge}
                </span>
                <Award className="w-5 h-5 text-amber-500 shrink-0" />
              </div>
              <div className="space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-sky-700">
                  {item.region} · {item.organization}
                </p>
                <h3 className="font-serif text-lg font-bold text-slate-900 leading-snug">
                  {item.name}
                </h3>
              </div>
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                {item.highlight}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. International Stage & Event Photography */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-5">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700">
            <Camera className="w-3.5 h-3.5" />
            <span>UK &amp; European Stage Highlights</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900">
            International Milestones Gallery
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Stage awards and global innovation showcases outside India — click any photograph to inspect full resolution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {internationalGallery.map((photo) => (
            <div
              key={photo.id}
              onClick={() =>
                setSelectedPhoto({
                  src: photo.image,
                  title: photo.title,
                  caption: photo.caption
                })
              }
              className="group rounded-3xl bg-white/95 backdrop-blur-md border border-sky-100 hover:border-sky-300 shadow-xs hover:shadow-lg transition-all overflow-hidden cursor-zoom-in relative flex flex-col"
            >
              <div className="h-1 w-full bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 shrink-0" />
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950">
                <img
                  src={photo.image}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover object-top blur-xl scale-110 opacity-45"
                  loading="lazy"
                />
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="relative z-[1] w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 z-[2] px-2.5 py-1 rounded-full bg-slate-950/85 backdrop-blur-md text-white text-[10.5px] font-semibold tracking-tight border border-white/15 shadow-xs">
                  {photo.tag}
                </span>
                <div className="absolute bottom-3 right-3 z-[2] opacity-0 group-hover:opacity-100 transition-opacity text-[11px] font-medium text-white bg-slate-950/75 px-2.5 py-1 rounded-md flex items-center gap-1 border border-white/10">
                  <span>Zoom Photo</span>
                  <ExternalLink className="w-3 h-3" />
                </div>
              </div>
              <div className="p-6 space-y-1.5 flex-grow">
                <h3 className="font-serif text-lg font-bold text-slate-900 leading-snug">
                  {photo.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                  {photo.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Global Publication: AIM2Flourish UN PRME Feature */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="rounded-3xl bg-white/95 backdrop-blur-md border border-emerald-200/80 shadow-xs hover:shadow-md transition-all overflow-hidden relative p-6 sm:p-8 lg:p-10">
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-500 via-sky-500 to-blue-600" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold uppercase tracking-wider">
                  <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{aim2FlourishArticle.badge}</span>
                </span>
                <span className="text-xs font-semibold text-sky-800 bg-sky-50 px-3 py-1 rounded-full border border-sky-200/70">
                  {aim2FlourishArticle.publication}
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">
                {aim2FlourishArticle.title}
              </h3>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {aim2FlourishArticle.summary}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {aim2FlourishArticle.highlights.map((sdg, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-50/70 border border-emerald-200/70 text-xs font-semibold text-emerald-900"
                  >
                    <Globe className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{sdg}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center gap-3">
              <div className="p-4 rounded-2xl bg-sky-50/80 border border-sky-100 w-full space-y-1 text-left">
                <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">
                  Indexed By
                </span>
                <p className="font-serif text-base font-bold text-slate-900">
                  {aim2FlourishArticle.institution}
                </p>
                <p className="text-xs text-slate-600">
                  UN Principles for Responsible Management Education (PRME)
                </p>
              </div>
              <a
                href={aim2FlourishArticle.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white font-semibold text-sm tracking-tight shadow-md shadow-sky-600/20 hover:shadow-lg transition-all"
              >
                <span>Read Article on AIM2Flourish</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. International & Cross-Border Healthcare Services */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-5">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700">
            <Globe className="w-3.5 h-3.5" />
            <span>Global Healthcare Services</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900">
            Services for Overseas Patients &amp; NRI Families
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Click any international care pathway below to submit an inquiry directly to our clinical desk.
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

      {/* Lightbox Modal for International Photography */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/90">
              <div className="space-y-0.5 pr-4">
                <h4 className="text-sm sm:text-base font-bold text-slate-900 font-serif">
                  {selectedPhoto.title}
                </h4>
                <p className="text-xs text-slate-600">{selectedPhoto.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                className="p-2 rounded-lg text-slate-400 hover:text-slate-950 hover:bg-slate-200/70 transition-colors cursor-pointer shrink-0"
                aria-label="Close photo preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-slate-950 flex items-center justify-center p-2 sm:p-4 max-h-[75vh] overflow-hidden">
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.title}
                className="max-h-[70vh] w-auto object-contain rounded-xl"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
