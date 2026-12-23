import React, { useState } from 'react';
import {
  Newspaper,
  Camera,
  Trophy,
  Mic,
  Award,
  ExternalLink,
  X,
  PhoneCall,
  Calendar,
  FileText,
  Play,
  Globe,
  BookOpen,
  Clock
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { VideoTestimonials } from '../components/testimonials/VideoTestimonials';
import { BLOG_POSTS, type BlogPost } from '../data/blogsData';

type MediaTab = 'all' | 'news' | 'photos' | 'videos' | 'awards' | 'podcasts' | 'blogs';

export const MediaPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<MediaTab>('all');
  const [selectedPhoto, setSelectedPhoto] = useState<{ src: string; title: string; caption: string } | null>(null);
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);

  const tabs: Array<{ id: MediaTab; label: string }> = [
    { id: 'all', label: 'All Coverage' },
    { id: 'news', label: 'News Reports' },
    { id: 'photos', label: 'Photos & Gallery' },
    { id: 'videos', label: 'Video Testimonials' },
    { id: 'awards', label: 'Awards' },
    { id: 'podcasts', label: 'Podcasts & Talks' },
    { id: 'blogs', label: 'Blogs' }
  ];

  // Expanded "Featured in Leading National & Global Media" Showcase
  const nationalMediaFeatures: Array<{
    outlet: string;
    category: string;
    headline: string;
    summary: string;
    accent: string;
    url?: string;
    image?: string;
  }> = [
    {
      outlet: "AIM2Flourish (UN PRME)",
      category: "Global Innovation Story",
      headline: "Bridging Rural Gaps Through Affordable Healthcare",
      summary: "Global case study profiling Aapka's blended 'phygital' care model connecting underserved families with verified hospitals, transparent treatment packages, and aligned UN SDGs 3, 8 & 10.",
      accent: "from-emerald-500 to-sky-600",
      url: "https://aim2flourish.com/innovations/bridging-rural-gaps-through-affordable-healthcare"
    },
    {
      outlet: "Rajasthan Patrika",
      category: "Print & Regional Daily",
      headline: "Bridging Tribal & Rural Communities with Verified City Hospitals",
      summary: "Featured report from Kotputli & Banethi highlighting Aapka's rural health awareness campaigns and field coordination model led by CEO Prabal Pratap Singh.",
      accent: "from-sky-500 to-cyan-500",
      image: "/press/kotputli-awareness-camp.webp"
    },
    {
      outlet: "Dainik Bhaskar",
      category: "National Print Feature",
      headline: "Free Blood Pressure, Sugar & ECG Diagnostics Camp in Narnaul",
      summary: "Regional press coverage documenting Aapka's grassroots medical camp in Patikara (Narnaul) with Co-Founder Shruti Thakur, Dr. Dheeraj Mehta, and Redcliffe Labs.",
      accent: "from-cyan-500 to-blue-600",
      image: "/press/narnaul-health-camp.webp"
    },
    {
      outlet: "Dainik Jagran",
      category: "Print & Business Award Coverage",
      headline: "Janhit Jagran Recognition for Grassroots Healthcare Impact",
      summary: "Special editorial coverage alongside the Janhit Jagran Business Award, documenting Aapka's doorstep guidance network and Ayushman facilitation.",
      accent: "from-blue-500 to-indigo-600",
      image: "/press/dainik-jagran-janhit-clipping.webp"
    },
    {
      outlet: "Amar Ujala",
      category: "Regional Healthcare Report",
      headline: "Healthcare Startup SmartGram Honored at AMBA & BGA Awards, London",
      summary: "Regional print feature highlighting Founder Prabal Pratap Singh's global AMBA & BGA Excellence recognition in London for rural healthcare innovation and patient trust.",
      accent: "from-teal-500 to-sky-600",
      image: "/press/amar-ujala-amba-clipping-v2.webp"
    },
    {
      outlet: "Major Regional News Networks",
      category: "Rural Healthcare Print Feature",
      headline: "Grassroots Health Dialogue Across Raikaranpura & Banethi Villages",
      summary: "Regional print spotlight detailing CEO Prabal Pratap Singh's village-level healthcare awareness discussions and commitment to accessible rural treatment.",
      accent: "from-sky-600 to-cyan-500",
      image: "/press/rajasthan-patrika-banethi-1.webp"
    }
  ];

  // Featured External Article (AIM2Flourish Innovation Case Study)
  const featuredArticle = {
    publication: "AIM2Flourish • UN PRME Showcase",
    badge: "Featured Case Study",
    title: "Bridging Rural Gaps Through Affordable Healthcare",
    url: "https://aim2flourish.com/innovations/bridging-rural-gaps-through-affordable-healthcare",
    institution: "Goa Institute of Management",
    summary:
      "Published on the global AIM2Flourish platform, this story examines how Aapka (SP Rural India Services Pvt. Ltd.) and founder Prabal Pratap Singh pair a blended phygital network with transparent pre-negotiated hospital tariffs—so families never delay critical care or resort to selling land and savings for avoidable medical markups.",
    highlights: [
      "SDG 3: Good Health & Well-Being",
      "SDG 8: Decent Work & Economic Growth",
      "SDG 10: Reduced Inequalities"
    ]
  };

  // Press Clippings & Field Report Slots
  const pressReports = [
    {
      source: "Healthcare Transparency Feature",
      date: "Print & Digital Press",
      title: "How Pre-Audited Hospital Tariffs Prevent Surprise Medical Bills",
      excerpt: "In-depth look at how Aapka audits surgical packages line-by-line prior to hospital admission across accredited partner hospitals."
    },
    {
      source: "Rural & Semi-Urban Outreach Report",
      date: "Regional Desk Feature",
      title: "Over 1,900+ Villages Covered Under Verified Clinical Coordination",
      excerpt: "Feature story covering timely emergency referrals, diagnostics access, and dedicated bilingual care navigation across districts."
    }
  ];

  // Featured Global, Ministerial & National Recognition Photography (9-Card Curated Showcase)
  const featuredCoveragePhotos = [
    {
      id: "amba-winning",
      title: "AMBA & BGA Startup of the Year Award — Winner",
      caption: "Prabal Pratap Singh (Goa Institute of Management) honored on stage at the AMBA & BGA Business Excellence Awards in London, UK.",
      tag: "AMBA Winning",
      image: "/media/amba-winning.webp"
    },
    {
      id: "techbbq-copenhagen",
      title: "Represented India at TechBBQ, Copenhagen (Denmark)",
      caption: "Showcasing Aapka's rural and tribal healthcare infrastructure on the international stage at TechBBQ in Copenhagen, Denmark.",
      tag: "Copenhagen, Denmark",
      image: "/media/techbbq-copenhagen.webp"
    },
    {
      id: "janhit-jagran-june-25",
      title: "Dainik Jagran — Janhit Jagran Recognition (June 2025)",
      caption: "Certificate of Recognition awarded by Dainik Jagran under the Janhit Jagran initiative in June 2025 for SP Rural India Services Pvt. Ltd.",
      tag: "June 2025",
      image: "/media/janhit-jagran-june-2025.webp"
    },
    {
      id: "fischer-impact-award",
      title: "Fischer Medical Ventures — Strategic Leadership Impact Awards",
      caption: "Prabal Pratap Singh (Founder & CEO, SP Rural India Services Pvt. Ltd.) honored at the Fischer GdPhD Strategic Leadership Impact Awards.",
      tag: "Fischer Award",
      image: "/media/fischer-impact-award.webp"
    },
    {
      id: "techpreneur-2",
      title: "Techpreneur 2.0 by Google, HDFC & BCG",
      caption: "Recognized on stage at Techpreneur 2.0 organized by HDFC ERGO, Google, and Boston Consulting Group (BCG).",
      tag: "Google · HDFC · BCG",
      image: "/media/techpreneur-google-hdfc-bcg.webp"
    },
    {
      id: "up-it-minister",
      title: "Felicitated by UP Cabinet Minister Shri Sunil Kumar Sharma",
      caption: "Felicitated by Shri Sunil Kumar Sharma, Hon'ble Cabinet Minister (Electronics & IT), Government of Uttar Pradesh, for Aapka's healthcare platform.",
      tag: "Electronics & IT Minister",
      image: "/media/up-it-minister-sunil-sharma.webp"
    },
    {
      id: "sparkl-meity",
      title: "Signing with SPARKL for Ministry of Electronics & IT",
      caption: "Co-Founders Shruti Thakur and Prabal Pratap Singh during the official SPARKL grant signing under the Ministry of Electronics and Information Technology (MeitY).",
      tag: "MeitY · SPARKL",
      image: "/media/sparkl-meity-signing.webp"
    },
    {
      id: "amba-non-european",
      title: "Only Non-European Country Finalist at AMBA & BGA",
      caption: "Official AMBA & BGA Startup of the Year Finalists booklet highlighting India (SmartGram — Goa Institute of Management) as the sole non-European country finalist alongside UK, Austria, France, and Spain.",
      tag: "Only Non-European Country",
      image: "/media/amba-only-non-european-finalist.webp"
    },
    {
      id: "rotary-startup",
      title: "Rotary Startup of the Year Award",
      caption: "Co-Founders Shruti Thakur and Prabal Pratap Singh receiving the Rotary Startup of the Year trophy and Certificate of Award on stage.",
      tag: "Rotary Startup of the Year",
      image: "/media/rotary-startup-of-the-year.webp"
    }
  ];

  // Spacious Photo Archive
  const photoGallery = [
    {
      id: "swati-rai-photo",
      title: "Swati Rai Award Ceremony — Sankalp Bharat Summit 2024",
      caption: "Aapka leadership receiving the 1st Prize Winner (₹10 Lakh) Swati Rai Award for Excellence in Entrepreneurship.",
      tag: "Ceremony Photo",
      image: "/awards/swati-rai-sankalp-photo.png"
    },
    {
      id: "ficci-photo",
      title: "FICCI Healthcare Excellence Awards — New Delhi",
      caption: "Top 3 Finalist recognition on stage at the FICCI Healthcare India Excellence Awards ceremony.",
      tag: "Ceremony Photo",
      image: "/awards/ficci-healthcare-photo.png"
    },
    {
      id: "iim-kashipur-photo",
      title: "Scale UP Pitchathon — Uththistha 2024, IIM Kashipur",
      caption: "Aapka honored as First Runner-Up among 70 competing startups at IIM Kashipur.",
      tag: "Ceremony Photo",
      image: "/awards/iim-kashipur-photo.png"
    }
  ];

  // Complete Awards Showcase
  const awardsShowcase = [
    {
      name: "Swati Rai Award for Excellence in Entrepreneurship",
      badge: "1st Prize Winner (₹10 Lakh)",
      organization: "Sankalp Bharat Summit 2024"
    },
    {
      name: "FICCI Healthcare Excellence Awards",
      badge: "Top 3 Finalist",
      organization: "FICCI New Delhi"
    },
    {
      name: "AMBA & BGA Business Excellence Awards (London, UK)",
      badge: "First Runner-Up — Start-Up of the Year",
      organization: "AMBA & BGA Global Forum"
    },
    {
      name: "Techpreneur 2.0 by HDFC ERGO, Google & BCG",
      badge: "Top 10 Finalist",
      organization: "HDFC ERGO • Google • BCG"
    },
    {
      name: "Fischer GdPhD Strategic Leadership Impact Awards",
      badge: "Winner",
      organization: "Fischer Medical Ventures Ltd."
    },
    {
      name: "Rotary Startup of the Year",
      badge: "Startup of the Year",
      organization: "Rotary Delhi Startup Awards"
    },
    {
      name: "Janhit Jagran Certificate of Recognition",
      badge: "June 2025",
      organization: "Dainik Jagran"
    },
    {
      name: "Ministry of Electronics & IT — SPARKL Grant",
      badge: "Official MoU & Signing",
      organization: "MeitY Startup Hub · SPARKL"
    },
    {
      name: "TechBBQ Copenhagen Showcase",
      badge: "Represented India",
      organization: "Copenhagen, Denmark"
    }
  ];

  // Featured YouTube Podcast Episodes
  const featuredPodcasts = [
    {
      id: "collaborative-canvas",
      show: "The Collaborative Canvas Podcast",
      episode: "Episode 01 • Featured Video Podcast",
      title: "Rural India Untapped Potential: In-Depth Discussion with Prabal Pratap Singh",
      speaker: "Prabal Pratap Singh — Founder & CEO, Aapka",
      summary:
        "In-depth conversation on rural India's untapped healthcare and economic potential, grassroots digital infrastructure challenges, and empowering community and women entrepreneurs.",
      youtubeUrl: "https://www.youtube.com/watch?v=1pYGa_Kv8dk&t=277s",
      embedUrl: "https://www.youtube.com/embed/1pYGa_Kv8dk?start=277&rel=0",
      startTimeLabel: "04:37 Highlight"
    },
    {
      id: "aim2flourish-podcast",
      show: "Aim2Flourish Podcast & Innovation Dialogue",
      episode: "Episode 02 • Video Podcast",
      title: "Aim2Flourish : Bringing Rural Villages to Healthcare (Aapka)",
      speaker: "Prabal Pratap Singh — Founder & CEO, Aapka • Hosted by Harshini Balaji",
      summary:
        "Featured dialogue examining how Aapka connects rural villages with vetted hospital networks, pre-negotiated treatment tariffs, and compassionate human care coordination.",
      youtubeUrl: "https://www.youtube.com/watch?v=T-CdrQMJnzE",
      embedUrl: "https://www.youtube.com/embed/T-CdrQMJnzE?rel=0",
      startTimeLabel: "Full Episode"
    }
  ];

  // Spacious Podcasts & Conversations Showcase
  const podcastsAndTalks = [
    {
      format: "Founder Podcast & Dialogue",
      title: "Building Zero-Debt Hospital Navigation for Emerging India",
      speaker: "Prabal Pratap Singh — Founder & CEO, Aapka",
      summary: "Candid conversation on why families face billing opacity during critical hospital stays and how human care navigators bridge that trust gap."
    },
    {
      format: "Public Health Symposium Talk",
      title: "Combining Digital Triage With On-Ground Patient Escorts Across 17+ Cities",
      speaker: "Aapka Leadership & Clinical Operations",
      summary: "Exploring hybrid tele-triage, Ayushman Bharat (PM-JAY) claim facilitation, and hospital empanelment standards across Tier-2 and rural regions."
    }
  ];

  const showNews = activeTab === 'all' || activeTab === 'news';
  const showPhotos = activeTab === 'all' || activeTab === 'photos';
  const showVideos = activeTab === 'all' || activeTab === 'videos';
  const showAwards = activeTab === 'all' || activeTab === 'awards';
  const showPodcasts = activeTab === 'all' || activeTab === 'podcasts';
  const showBlogs = activeTab === 'all' || activeTab === 'blogs';

  return (
    <div className="py-4 sm:py-6 space-y-6 sm:space-y-8 bg-transparent">

      {/* 1. Media Page Hero Header */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="p-6 sm:p-8 lg:p-10 rounded-3xl bg-white/95 backdrop-blur-md border border-sky-100 shadow-xs relative overflow-hidden space-y-5">
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600" />

          <div className="max-w-3xl space-y-2.5">
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 leading-[1.18]">
              Media &amp; Coverage
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              News reports, national &amp; global print features, stage photography, awards, and leadership podcasts chronicling Aapka&apos;s mission.
            </p>
          </div>

          {/* Interactive Media Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-gradient-to-r from-sky-600 to-blue-600 text-white border-sky-600 shadow-sm'
                      : 'bg-sky-50/70 text-slate-700 border-sky-200/80 hover:bg-sky-100 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Featured in Leading National Media + Expanded Press Cards */}
      {showNews && (
        <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700">
                <Newspaper className="w-3.5 h-3.5" />
                <span>National &amp; Regional Print</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900">
                Featured in Leading National Media
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Documenting our journey to transform healthcare access across urban, semi-urban, and tribal India.
              </p>
            </div>
          </div>

          {/* Expanded Publication Feature Grid (Spacious Photo/Press-Ready Cards) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {nationalMediaFeatures.map((item, idx) => (
              <div
                key={idx}
                className="group rounded-3xl bg-white/95 backdrop-blur-md border border-sky-100 shadow-xs hover:shadow-lg hover:border-sky-300 transition-all overflow-hidden flex flex-col relative"
              >
                <div className={`h-1 w-full bg-gradient-to-r ${item.accent}`} />

                {/* Spacious 16:10 Press Clipping / Photo Frame */}
                {item.image ? (
                  <div
                    onClick={() => setSelectedPhoto({
                      src: item.image!,
                      title: `${item.outlet} — ${item.headline}`,
                      caption: item.summary
                    })}
                    className="aspect-[16/10] w-full bg-slate-50 border-b border-sky-100/90 p-2 relative overflow-hidden cursor-zoom-in group/clipping"
                  >
                    <img
                      src={item.image}
                      alt={`${item.outlet} press clipping: ${item.headline}`}
                      className="w-full h-full object-contain rounded-xl transition-transform duration-500 group-hover/clipping:scale-[1.02]"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 z-10">
                      <span className="text-[10.5px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/95 text-sky-800 border border-sky-200/80 shadow-xs backdrop-blur-xs">
                        {item.outlet}
                      </span>
                    </div>
                    <div className="absolute bottom-3 right-3 z-10 opacity-0 group-hover/clipping:opacity-100 transition-opacity text-[11px] font-medium text-white bg-slate-900/80 px-2.5 py-1 rounded-md flex items-center gap-1 shadow-sm">
                      <span>Read Clipping</span>
                      <ExternalLink className="w-3 h-3" />
                    </div>
                  </div>
                ) : (
                  <div className="aspect-[16/10] w-full bg-gradient-to-br from-sky-50 via-white to-cyan-50/80 border-b border-sky-100/90 p-6 flex flex-col justify-between relative overflow-hidden">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white text-sky-800 border border-sky-200/80 shadow-2xs">
                        {item.category}
                      </span>
                      <Newspaper className="w-5 h-5 text-sky-600/80" />
                    </div>
                    <div className="space-y-1">
                      <p className="font-serif text-2xl font-bold text-slate-900 tracking-tight">
                        {item.outlet}
                      </p>
                      <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                        Press Feature Archive
                      </p>
                    </div>
                  </div>
                )}

                {/* Editorial Details */}
                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="font-serif text-lg font-bold text-slate-900 leading-snug">
                      {item.headline}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                  {item.url && (
                    <div className="pt-2">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:text-sky-900 transition-colors"
                      >
                        <span>Read Full Article</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Featured Global Case Study Article (AIM2Flourish) */}
          <div className="rounded-3xl bg-gradient-to-br from-sky-50/80 via-white to-emerald-50/40 border border-sky-200/90 shadow-xs hover:shadow-md transition-all p-6 sm:p-8 relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-500 via-sky-500 to-blue-600" />
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold uppercase tracking-wider">
                    <Globe className="w-3.5 h-3.5" />
                    <span>{featuredArticle.badge}</span>
                  </span>
                  <span className="text-xs font-semibold text-sky-800">
                    {featuredArticle.publication} • {featuredArticle.institution}
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">
                  {featuredArticle.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {featuredArticle.summary}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {featuredArticle.highlights.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-3 py-1 rounded-full bg-white border border-sky-200/80 text-xs font-semibold text-slate-700 shadow-2xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="shrink-0">
                <a
                  href={featuredArticle.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white font-semibold text-sm tracking-tight shadow-md shadow-sky-600/20 hover:shadow-lg transition-all"
                >
                  <span>Read Article on AIM2Flourish</span>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </div>
          </div>

          {/* News Reports Sub-Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
            {pressReports.map((report, rIdx) => (
              <div
                key={rIdx}
                className="p-6 sm:p-7 rounded-3xl bg-white/95 backdrop-blur-md border border-sky-100 shadow-xs hover:border-sky-300 transition-all space-y-3 relative overflow-hidden"
              >
                <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-600" />
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold uppercase tracking-wider text-sky-800 bg-sky-50 px-3 py-1 rounded-full border border-sky-200/70 inline-flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5" />
                    <span>{report.source}</span>
                  </span>
                  <span className="text-slate-500 font-medium">{report.date}</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-slate-900 leading-snug">
                  {report.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {report.excerpt}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. Large Photos & Ceremony Gallery */}
      {showPhotos && (
        <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700">
              <Camera className="w-3.5 h-3.5" />
              <span>Visual Archive</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900">
              Photos &amp; Event Highlights
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Global milestones, ministerial felicitations, and stage photography — click any photo to inspect full resolution.
            </p>
          </div>

          {/* Unified Milestones, Hospital & Recognition Photo Grid (Uniform 3-Column Card Size) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {[...featuredCoveragePhotos, ...photoGallery].map((photo) => (
              <div
                key={photo.id}
                onClick={() => setSelectedPhoto({ src: photo.image, title: photo.title, caption: photo.caption })}
                className="group rounded-3xl bg-white/95 backdrop-blur-md border border-sky-100 shadow-xs hover:shadow-xl hover:border-sky-300 transition-all overflow-hidden cursor-zoom-in relative flex flex-col"
              >
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 z-10" />
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950">
                  <img
                    src={photo.image}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover blur-xl scale-110 opacity-45"
                    loading="lazy"
                  />
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="relative z-[1] w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 z-[2]">
                    <span className="px-2.5 py-1 rounded-full bg-slate-950/85 backdrop-blur-md text-white text-[10.5px] font-semibold border border-white/15 shadow-xs">
                      {photo.tag}
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3 z-[2] opacity-0 group-hover:opacity-100 transition-opacity text-[11px] font-medium text-white bg-slate-950/75 px-2.5 py-1 rounded-md flex items-center gap-1 border border-white/10">
                    <span>Zoom Photo</span>
                    <ExternalLink className="w-3 h-3" />
                  </div>
                </div>
                <div className="p-5 sm:p-6 space-y-1.5 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-lg font-bold text-slate-900 leading-snug">
                      {photo.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Video Testimonials (Videos Only, No Descriptions) */}
      {showVideos && <VideoTestimonials />}

      {/* 4. Awards Spotlight */}
      {showAwards && (
        <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-5">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700">
              <Trophy className="w-3.5 h-3.5" />
              <span>National &amp; Global Honors</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900">
              Awards
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {awardsShowcase.map((award, aIdx) => (
              <div
                key={aIdx}
                className="p-6 rounded-3xl bg-white/95 backdrop-blur-md border border-sky-100 shadow-xs hover:shadow-md hover:border-sky-300 transition-all space-y-2 relative overflow-hidden"
              >
                <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600" />
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10.5px] font-bold uppercase tracking-wider bg-sky-50 text-sky-800 px-3 py-1 rounded-full border border-sky-200/70">
                    {award.badge}
                  </span>
                  <Award className="w-5 h-5 text-amber-500 shrink-0" />
                </div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-700 pt-1">
                  {award.organization}
                </p>
                <h3 className="font-serif text-lg font-bold text-slate-900 leading-snug">
                  {award.name}
                </h3>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. Podcasts & Leadership Talks */}
      {showPodcasts && (
        <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-5">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700">
              <Mic className="w-3.5 h-3.5" />
              <span>Conversations &amp; Audio-Visual Media</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900">
              Podcasts &amp; Discussions
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Watch our featured YouTube podcast episodes alongside healthcare leadership sessions and discussions.
            </p>
          </div>

          {/* Featured YouTube Podcast Video Players */}
          <div className="space-y-6">
            {featuredPodcasts.map((podcast) => (
              <div
                key={podcast.id}
                className="rounded-3xl bg-white/95 backdrop-blur-md border border-sky-100 shadow-xs hover:shadow-md transition-all overflow-hidden relative"
              >
                <div className="h-1 w-full bg-gradient-to-r from-rose-500 via-sky-500 to-indigo-600" />
                <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                  <div className="lg:col-span-7 bg-slate-950">
                    <div className="aspect-video w-full">
                      <iframe
                        src={podcast.embedUrl}
                        title={podcast.title}
                        className="w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                        loading="lazy"
                      />
                    </div>
                  </div>

                  <div className="lg:col-span-5 p-6 sm:p-8 space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200/80 text-xs font-bold uppercase tracking-wider">
                        <Play className="w-3 h-3 fill-rose-600" />
                        <span>{podcast.episode}</span>
                      </span>
                      <span className="text-[11px] font-semibold text-sky-800 bg-sky-50 px-2.5 py-1 rounded-full border border-sky-200/70">
                        {podcast.startTimeLabel}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-sky-700">
                        {podcast.show}
                      </p>
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                        {podcast.title}
                      </h3>
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        {podcast.speaker}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {podcast.summary}
                      </p>
                    </div>

                    <div className="pt-1">
                      <a
                        href={podcast.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs sm:text-sm transition-colors shadow-xs"
                      >
                        <Play className="w-3.5 h-3.5 fill-white" />
                        <span>Watch on YouTube</span>
                        <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {podcastsAndTalks.map((item, pIdx) => (
              <div
                key={pIdx}
                className="rounded-3xl bg-white/95 backdrop-blur-md border border-sky-100 shadow-xs hover:shadow-md hover:border-sky-300 transition-all overflow-hidden relative flex flex-col"
              >
                <div className="h-1 w-full bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-600" />
                <div className="p-6 sm:p-8 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 text-sky-800 border border-sky-200/80 text-xs font-bold uppercase tracking-wider">
                      <Mic className="w-3.5 h-3.5 text-sky-600" />
                      <span>{item.format}</span>
                    </span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">
                      {item.speaker}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 6. Aapka Editorial Blogs Section */}
      {showBlogs && (
        <section id="blogs" className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Aapka Editorial &amp; Health Guides</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900">
                Blogs
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Practical healthcare guides, surgical tariff insights, and rural care stories curated by the Aapka team.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200/80 text-xs font-semibold text-sky-800 self-start sm:self-auto shrink-0">
              <Clock className="w-3.5 h-3.5 text-sky-600" />
              <span>Articles Updating Regularly</span>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.id}
                className="rounded-3xl bg-white/95 backdrop-blur-md border border-sky-100 hover:border-sky-300 shadow-xs hover:shadow-md transition-all p-6 sm:p-7 flex flex-col justify-between space-y-4 relative overflow-hidden"
              >
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-600" />

                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-sky-50 text-sky-800 border border-sky-200/80">
                      {post.category}
                    </span>
                    <span
                      className={`text-[10.5px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                        post.status === 'Published'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : 'bg-amber-50 text-amber-800 border-amber-200/80'
                      }`}
                    >
                      {post.status}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {post.summary}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-sky-100">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-md bg-sky-50/70 border border-sky-200/60 text-[11px] font-medium text-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-sky-600" />
                      <span>{post.dateLabel ? `${post.dateLabel} · ${post.readTime}` : post.readTime}</span>
                    </span>
                    {post.content && post.content.length > 0 ? (
                      <button
                        type="button"
                        onClick={() => setSelectedBlog(post)}
                        className="font-bold text-sky-700 hover:text-sky-900 transition-colors cursor-pointer"
                      >
                        Read Article →
                      </button>
                    ) : (
                      <span className="text-[11px] font-semibold text-sky-700">Editorial Slot Ready</span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 7. Media & Press Inquiries CTA */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="p-6 sm:p-8 rounded-3xl bg-white/95 backdrop-blur-md border border-sky-100 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600" />
          <div className="space-y-1.5 max-w-xl">
            <h3 className="text-xl sm:text-2xl font-bold font-serif text-slate-900">
              Media &amp; Press Kit Inquiries
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              For interviews, press releases, award photography, or healthcare impact briefings, connect directly with the Aapka desk.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="tel:+918860880044"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-700 hover:to-cyan-700 text-white font-semibold text-xs sm:text-sm transition-all shadow-md shadow-sky-600/20"
            >
              <PhoneCall className="w-4 h-4 text-cyan-100" />
              <span>+91 88608 80044</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-900 font-semibold text-xs sm:text-sm transition-colors shadow-2xs"
            >
              <Calendar className="w-4 h-4 text-sky-600" />
              <span>Contact Desk</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Blog Reader Modal (opens when published full article content is available) */}
      {selectedBlog && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedBlog.title}
          className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedBlog(null)}
        >
          <div
            className="relative max-w-2xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200 max-h-[85vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-slate-100 bg-slate-50/80">
              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">
                  {selectedBlog.category} • {selectedBlog.readTime}
                </span>
                <h4 className="text-lg sm:text-xl font-bold text-slate-900 font-serif">
                  {selectedBlog.title}
                </h4>
                {(selectedBlog.author || selectedBlog.dateLabel) && (
                  <p className="text-xs text-slate-500">
                    {[selectedBlog.author, selectedBlog.dateLabel].filter(Boolean).join(' • ')}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelectedBlog(null)}
                className="p-1.5 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition-colors cursor-pointer shrink-0"
                aria-label="Close blog dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4 overflow-y-auto text-sm text-slate-700 leading-relaxed">
              {(selectedBlog.content || [selectedBlog.summary]).map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Modal for Full Photo Inspection */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/80">
              <div>
                <h4 className="text-sm sm:text-base font-semibold text-slate-900 font-serif">
                  {selectedPhoto.title}
                </h4>
                <p className="text-xs text-slate-500">{selectedPhoto.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                className="p-1.5 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition-colors cursor-pointer"
                aria-label="Close photo dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 sm:p-6 bg-slate-50/50 flex items-center justify-center">
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.title}
                className="max-h-[75vh] w-auto max-w-full object-contain rounded-xl shadow-xs border border-slate-200/60"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
