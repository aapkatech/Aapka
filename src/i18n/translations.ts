export type Language = 'en' | 'hi';

export interface Translations {
  nav: {
    home: string;
    about: string;
    services: string;
    specialities?: string;
    international?: string;
    testimonials: string;
    team: string;
    media?: string;
    contact: string;
    network?: string;
    directSupport: string;
    activeLangLabel: string;
    switchTo: string;
  };
  hero: {
    preHeadline: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    communitiesSupported: string;
    villagesCovered?: string;
    hospitalPartners: string;
    floatingCare: string;
    floatingCareSub: string;
    floatingVetted: string;
    downloadApp?: string;
    connectLabel?: string;
    govPartnerLine1?: string;
    govPartnerLine2?: string;
  };
  pillars: {
    tag: string;
    title: string;
    items: Array<{
      id: string;
      title: string;
      description: string;
      detail: string;
    }>;
  };
  services: {
    tag: string;
    title: string;
    tabs: {
      all: string;
      hospital: string;
      home: string;
    };
    learnMore: string;
    items: Array<{
      id: string;
      category: 'hospital' | 'home';
      title: string;
      tagline: string;
      description: string;
      badge?: string;
      features?: string[];
      image?: string;
    }>;
  };
  network: {
    tag: string;
    title: string;
    description: string;
    requestDirectory: string;
    hubs: Array<{
      region: string;
      specialties: string;
      centers: string;
      coverage: string;
      status: string;
    }>;
  };
  proof: {
    tag: string;
    recognitionTag: string;
    sectionTitle?: string;
    sectionSubtitle?: string;
    metrics?: Array<{
      value: string;
      label: string;
      sub: string;
    }>;
    recognitions?: Array<{
      title: string;
      detail: string;
    }>;
    awards?: Array<{
      id: string;
      title: string;
      badge: string;
      organization: string;
      description: string;
      image: string;
    }>;
  };
  footer: {
    tagline: string;
    company: string;
    location: string;
    phone?: string;
    email?: string;
    carePathwaysTitle: string;
    platformReachTitle: string;
    globalSupportTitle: string;
    privacy: string;
    terms: string;
    governance: string;
    copyright: string;
    pathways: string[];
    platformLinks: string[];
  };
  booking: {
    title: string;
    subtitle: string;
    serviceLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    cityLabel: string;
    cityPlaceholder: string;
    uploadLabel?: string;
    uploadOptionalTag?: string;
    uploadHelper?: string;
    submitButton: string;
    submittingButton: string;
    successTitle: string;
    successDesc: string;
    closeButton: string;
    serviceOptions: Record<string, string>;
  };
  testimonials?: {
    tag: string;
    title: string;
    subtitle: string;
    verifiedBadge: string;
    items: Array<{
      id: string;
      name: string;
      location: string;
      rating: number;
      treatment?: string;
      story: string;
      image?: string;
      initials: string;
      mitraHelp?: string;
    }>;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      specialities: "Specialities",
      international: "International",
      testimonials: "Why Aapka",
      team: "Team",
      media: "Media",
      contact: "Contact Us",
      network: "Hospital Network",
      directSupport: "Direct Support",
      activeLangLabel: "English (EN)",
      switchTo: "Switch to हिन्दी"
    },
    hero: {
      preHeadline: "",
      headline: "India's Trusted Healthcare Platform.",
      subheadline: "Let us take care of you.",
      primaryCta: "Explore Our Hospital Network",
      secondaryCta: "How It Works →",
      communitiesSupported: "17+ Cities",
      villagesCovered: "1,900+ Villages Covered",
      hospitalPartners: "250+ Vetted Hospital Partners",
      floatingCare: "24/7 Care Coordination",
      floatingCareSub: "Verified Swasthya-Mitras On Call",
      floatingVetted: "100% Vetted Medical Partners",
      downloadApp: "Download the App",
      connectLabel: "Connect",
      govPartnerLine1: "Partnered with Ministry of Commerce",
      govPartnerLine2: "Supported by Ministry of Electronics and IT"
    },
    pillars: {
      tag: "Our Foundation",
      title: "A healthcare infrastructure built on trust, precision, and human dignity.",
      items: [
        {
          id: "01",
          title: "Verified Hospital Network",
          description: "Rigorous clinical vetting across tier-1 healthcare systems, academic centers, and regional health institutions. Every surgeon, specialist, and facility meets exacting standards of care.",
          detail: "100% credentialed specialists"
        },
        {
          id: "02",
          title: "Zero-Hassle Coordination",
          description: "Dedicated care navigators handle all administrative burdens—from hospital admissions and bed allocation to insurance pre-authorizations and post-discharge follow-ups.",
          detail: "Dedicated clinical facilitator"
        },
        {
          id: "03",
          title: "Complete Transparency",
          description: "Upfront pricing schedules with no hidden line items or surprise fees. Coupled with bank-grade encryption ensuring your family's longitudinal health records remain private.",
          detail: "Pre-negotiated transparent rates"
        }
      ]
    },
    services: {
      tag: "Care Solutions",
      title: "Comprehensive clinical pathways, curated for simplicity.",
      tabs: {
        all: "All Services",
        hospital: "Hospital & Surgery",
        home: "Remote & Diagnostics"
      },
      learnMore: "Learn more",
      items: [
        {
          id: "hospitalization",
          category: "hospital",
          title: "Hospitalization Assistance",
          tagline: "End-to-end surgical coordination and paperwork clearance.",
          description: "Dedicated clinical facilitators accompany you during admissions, eliminate bureaucratic delay, and guarantee institutional rates.",
          badge: "Surgery & Admission",
          features: ["Pre-Negotiated Tariffs", "Bed & ICU Staging", "Admission Escort"],
          image: "/services/hospitalization.webp"
        },
        {
          id: "teleconsult",
          category: "home",
          title: "Teleconsultation",
          tagline: "Instant video consultations with verified medical specialists.",
          description: "Direct access to top cardiologists, oncologists, pediatricians, and general practitioners across India.",
          badge: "Instant Video Consult",
          features: ["Senior Specialists", "Prescription & Follow-up", "No Hospital Travel"],
          image: "/services/teleconsult.webp"
        },
        {
          id: "pathology",
          category: "home",
          title: "Diagnostic Lab Routing",
          tagline: "High-precision pathology with doorstep sample collection.",
          description: "Seamless scheduling with accredited diagnostic centers with verified digital results delivered within 24 hours.",
          badge: "Lab & Blood Tests",
          features: ["Doorstep Sample Pickup", "NABL Accredited Labs", "Digital Reports < 24h"],
          image: "/services/pathology.webp"
        },
        {
          id: "smartcard",
          category: "hospital",
          title: "Smart Health Card",
          tagline: "Unified preventative care and pre-negotiated family coverage.",
          description: "One digital instrument granting subsidized surgeries, complimentary annual health panels, and pharmacy discounts.",
          badge: "Family Health Card",
          features: ["Up to 50% Subsidies", "Annual Health Checkup", "Pharmacy Discounts"],
          image: "/services/smartcard.webp"
        },
        {
          id: "caretaker",
          category: "home",
          title: "Bedside Attendants & Home Care",
          tagline: "Vetted medical caregivers for post-surgical and elderly recovery.",
          description: "Compassionate, certified nursing professionals providing continuous vital monitoring in hospital wards or at home.",
          badge: "Bedside & Elder Care",
          features: ["Certified Nursing Staff", "Post-Surgical Care", "Vital Monitoring"],
          image: "/services/caretaker.webp"
        },
        {
          id: "emergency",
          category: "hospital",
          title: "Emergency Transport Network",
          tagline: "Rapid, GPS-coordinated rural and urban critical care transfer.",
          description: "Advance-life-support vehicles connected to regional hub trauma centers with pre-reserved ICU bed staging.",
          badge: "24/7 Rapid Ambulance",
          features: ["ALS / BLS Transport", "Pre-Reserved ICU Bay", "Emergency Hotline"],
          image: "/services/emergency.webp"
        },
        {
          id: "insurance",
          category: "hospital",
          title: "Ayushman & Cashless Insurance Desk",
          tagline: "100% cashless claims and government scheme navigation.",
          description: "Dedicated insurance desk managers verify policy eligibility, handle pre-authorization with insurers, and eliminate out-of-pocket surprise expenses.",
          badge: "Cashless & Ayushman",
          features: ["Ayushman Bharat (PM-JAY)", "Hassle-Free Pre-Auth", "Zero Tout Commissions"],
          image: "/services/insurance.webp"
        },
        {
          id: "opinion",
          category: "home",
          title: "Super-Specialist Second Opinion",
          tagline: "Independent clinical review from premier super-specialists.",
          description: "Connect with board-certified surgeons and oncologists from premier national institutions to review scans, confirm surgical necessity, and validate line of treatment.",
          badge: "Clinical Opinion",
          features: ["AIIMS & Top Specialists", "Scan & MRI Verification", "Unbiased Treatment Plan"],
          image: "/services/opinion.webp"
        },
        {
          id: "audit",
          category: "hospital",
          title: "Surgical Package Tariff Audit",
          tagline: "Written price protection before you step inside the hospital.",
          description: "Our medical auditors review hospital billing estimates line-by-line, eliminate predatory markups, and lock pre-negotiated package discounts.",
          badge: "Price Protection",
          features: ["30-50% Expense Savings", "Line-by-Line Bill Audit", "Written Quote Guarantee"],
          image: "/services/audit.webp"
        }
      ]
    },
    network: {
      tag: "Network Infrastructure",
      title: "46+ Vetted hospital systems and accredited diagnostic laboratories.",
      description: "Every center in our network is contractually bound to transparent fee schedules, zero administrative gouging, and expedited patient intake.",
      requestDirectory: "Request Full Network Directory",
      hubs: [
        {
          region: "North Region Network",
          specialties: "Oncology, Cardiology & Orthopedic Hubs",
          centers: "18 Tier-1 Partner Hospitals",
          coverage: "NCR, Western UP, Haryana & Punjab",
          status: "Direct Bed Allocation Active"
        },
        {
          region: "Central & Rural Network",
          specialties: "General Surgery, Maternal Health & Nephrology",
          centers: "16 District Referral Centers",
          coverage: "Bulandshahr, Meerut, Aligarh & Mathura",
          status: "Swasthya-Mitra On-Duty"
        },
        {
          region: "Diagnostic & Telehealth Grid",
          specialties: "NABL Pathology, MRI/CT & 24/7 Virtual Specialists",
          centers: "12 Accredited Regional Laboratories",
          coverage: "Pan-Bharat 40,000+ Pincodes",
          status: "Home Collection Active"
        }
      ]
    },
    proof: {
      tag: "Recognition",
      recognitionTag: "Institutional Recognition & Awards",
      sectionTitle: "Validated by India’s leading healthcare and entrepreneurial institutions.",
      sectionSubtitle: "Recognized for driving accessible, dignified patient navigation and clinical quality across Bharat.",
      awards: [
        {
          id: "swati-rai",
          title: "Swati Rai Award for Excellence in Entrepreneurship",
          badge: "1st Prize Winner (₹10 Lakh)",
          organization: "Sankalp Bharat Summit",
          description: "Winners of the Swati Rai Award (1st prize of 10 lakh rupees) for Excellence in Entrepreneurship at the Sankalp Bharat Summit.",
          image: "/awards/swati-rai-sankalp-photo.png"
        },
        {
          id: "ficci",
          title: "FICCI Healthcare India Excellence Awards",
          badge: "Top 3 Finalist",
          organization: "FICCI New Delhi",
          description: "Finalist in FICCI Healthcare India Excellence Award (Top 3) organized by Federation of Indian Chambers of Commerce & Industry, New Delhi.",
          image: "/awards/ficci-healthcare-photo.png"
        },
        {
          id: "amba-bga",
          title: "AMBA & BGA Business Excellence Awards",
          badge: "First Runner-Up (Start-Up of the Year)",
          organization: "AMBA & BGA Global Forum",
          description: "Honored as First Runner-Up for Start-Up of the Year, spotlighting Aapka's scalable patient coordination and ethical healthcare model.",
          image: ""
        }
      ]
    },
    footer: {
      tagline: "Aapka is India's trusted healthcare access platform, connecting patients and families across 17+ cities and semi-urban communities with verified hospital networks, dedicated care navigators, and transparent pre-negotiated treatment rates.",
      company: "SP Rural India Services Private Limited",
      location: "Office No. 6, First Floor, Vishwakarma, ABES Engineering College",
      phone: "+91 9667033044",
      email: "Info@Aapka.co.in",
      carePathwaysTitle: "Care Pathways",
      platformReachTitle: "Platform & Reach",
      globalSupportTitle: "24/7 Care Support",
      privacy: "Privacy & Data Safeguards",
      terms: "Terms of Healthcare Access",
      governance: "Clinical Governance",
      copyright: "© 2026 SP Rural India Services Private Limited. All rights reserved.",
      pathways: [
        "Hospitalization Assistance",
        "Teleconsultations",
        "Pathology Routing",
        "Smart Health Card",
        "Emergency Transport"
      ],
      platformLinks: [
        "The Three Pillars",
        "Quiet Scale & Proof",
        "Network Hospitals (46+)",
        "Clinical Quality Vetting",
        "Institutional Grants"
      ]
    },
    booking: {
      title: "Access Clinical Coordination",
      subtitle: "Submit your requirement. A dedicated Swasthya-Mitra coordinator will contact you.",
      serviceLabel: "Required Care Pathway *",
      nameLabel: "Full Name of Patient / Guardian *",
      namePlaceholder: "e.g. Rahul Sharma",
      contactLabel: "Phone Number / WhatsApp *",
      contactPlaceholder: "10-digit mobile number",
      cityLabel: "City / District *",
      cityPlaceholder: "e.g. Meerut, Bulandshahr, Delhi NCR",
      uploadLabel: "Upload Document (Reports / Prescription)",
      uploadOptionalTag: "Optional",
      uploadHelper: "PDF, JPG, or PNG up to 2 MB (Optional)",
      submitButton: "Request Care Navigation",
      submittingButton: "Initiating Coordination...",
      successTitle: "Coordination Request Logged",
      successDesc: "Our clinical coordination desk has received your request. A dedicated care navigator will reach you.",
      closeButton: "Close Window",
      serviceOptions: {
        hospitalization: "Hospitalization & Surgery Coordination",
        consultation: "Doctor Teleconsultation (Instant / Scheduled)",
        diagnostics: "Diagnostic Lab & Pathology Home Collection",
        emergency: "Emergency Transport & Bed Reservation",
        card: "Smart Health Card Inquiry"
      }
    },
    testimonials: {
      tag: "Why Aapka",
      title: "Why Families Choose Aapka",
      subtitle: "Authentic accounts from patients and families who received transparent pricing, dedicated hospital guidance, and compassionate care through Aapka across 17+ cities.",
      verifiedBadge: "Verified Patient",
      items: [
        {
          id: "amarpal-singh",
          name: "Mr. AmarPal Singh",
          location: "Gautam Budh Nagar, Delhi NCR",
          rating: 5,
          treatment: "Tumor Operation & Hospital Guidance",
          story: "I was diagnosed with a critical head tumor and given an operation date 3 years away at government hospitals, while doctors warned it needed surgery within months. Private hospitals were completely unaffordable. The Aapka team intervened immediately, guided us to an accredited partner hospital with transparent package pricing, and had everything scheduled in days. They saved our family from financial ruin.",
          initials: "AS",
          mitraHelp: "Hospital Guidance & Surgical Rate Audit"
        },
        {
          id: "kumar-madhur",
          name: "Mr Kumar Madhur",
          location: "Raj Nagar Extension, Ghaziabad",
          rating: 5,
          treatment: "Specialist Consultation & Procedure Coordination",
          story: "I was confused about finding a trustworthy specialist for my procedure. I contacted Aapka, and their team scheduled consultations across 3 top clinics, coordinated our local transport, and had a dedicated care coordinator assist us through the entire admission at institutional discounted rates. Highly recommended for their transparency.",
          initials: "KM",
          mitraHelp: "Multi-Center Consultation & Transport Support"
        },
        {
          id: "anupam",
          name: "Ms Anupam",
          location: "Chhapraula, Greater Noida",
          rating: 5,
          treatment: "Kidney Stone Surgery & Paperwork Clearance",
          story: "When I needed urgent kidney stone surgery, our local clinic couldn't handle it, and we had no experience dealing with city hospital paperwork. Aapka's care coordinator personally managed our doctor appointment, pre-admission authorization, and discharge procedure. Having that on-ground companion made all the difference.",
          initials: "A",
          mitraHelp: "Paperwork Clearance & Surgery Procedure Support"
        },
        {
          id: "rajesh-verma",
          name: "Rajesh Verma",
          location: "Sector 62, Noida",
          rating: 5,
          treatment: "Emergency Gallbladder Surgery & Tariff Audit",
          story: "During an emergency hospital admission for acute gallbladder issues, the initial hospital desk estimate was inflated with unexpected line items. Aapka audited the billing on the spot, verified standard package tariffs, and saved our family over ₹65,000 before discharge. Truly patient-first care.",
          initials: "RV",
          mitraHelp: "Pre-Admission Tariff Audit & Price Protection"
        },
        {
          id: "meenakshi-sharma",
          name: "Meenakshi Sharma",
          location: "Indirapuram, Ghaziabad",
          rating: 5,
          treatment: "Maternity Care & Cashless Claim Navigation",
          story: "Handling hospital admissions and insurance paperwork during medical distress is overwhelming. Aapka’s care coordinator was physically present at the admission desk, cleared our cashless claim without delay, and ensured zero hidden fees. Their 24/7 responsiveness gave us tremendous peace of mind.",
          initials: "MS",
          mitraHelp: "On-Site Admission Escort & Insurance Clearance"
        },
        {
          id: "sk-gupta",
          name: "Dr. S. K. Gupta",
          location: "Meerut City, NCR Hub",
          rating: 5,
          treatment: "Senior Cardiac Care & Emergency ICU Staging",
          story: "When my uncle suffered an acute cardiac episode, securing an emergency ICU bed with an active cath lab seemed impossible. Aapka coordinated bed staging before our ambulance even arrived at the emergency bay. Fast, transparent, and medically coordinated with immense professionalism.",
          initials: "SG",
          mitraHelp: "Emergency ICU Staging & Trauma Transfer"
        }
      ]
    }
  },

  hi: {
    nav: {
      home: "होम",
      about: "हमारे बारे में",
      services: "सेवाएं",
      specialities: "विशेषज्ञताएं",
      international: "अंतर्राष्ट्रीय",
      testimonials: "AAPKA ही क्यों?",
      team: "टीम",
      media: "मीडिया",
      contact: "संपर्क करें",
      network: "अस्पताल नेटवर्क",
      directSupport: "24/7 सहायता",
      activeLangLabel: "हिन्दी (IN)",
      switchTo: "Switch to English"
    },
    hero: {
      preHeadline: "",
      headline: "भारत का सबसे विश्वसनीय स्वास्थ्य सेवा मंच।",
      subheadline: "आपकी देखभाल, हमारी ज़िम्मेदारी।",
      primaryCta: "हमारा हेल्थकेयर नेटवर्क देखें",
      secondaryCta: "यह कैसे काम करता है →",
      communitiesSupported: "17+ शहर",
      villagesCovered: "1,900+ गाँव कवर",
      hospitalPartners: "250+ सत्यापित अस्पताल भागीदार",
      floatingCare: "24/7 स्वास्थ्य मार्गदर्शन",
      floatingCareSub: "सत्यापित स्वास्थ्य-मित्र सदैव उपलब्ध",
      floatingVetted: "100% सत्यापित चिकित्सा भागीदार",
      downloadApp: "ऐप डाउनलोड करें",
      connectLabel: "संपर्क करें",
      govPartnerLine1: "वाणिज्य मंत्रालय (Ministry of Commerce) के साथ भागीदार",
      govPartnerLine2: "इलेक्ट्रॉनिक्स और सूचना प्रौद्योगिकी मंत्रालय (MeitY) द्वारा समर्थित"
    },
    pillars: {
      tag: "हमारी प्रतिबद्धता",
      title: "विश्वास, विशेषज्ञता और मानवीय गरिमा पर आधारित स्वास्थ्य सेवा तंत्र।",
      items: [
        {
          id: "01",
          title: "सत्यापित अस्पताल नेटवर्क",
          description: "टियर-1 सुपर-स्पेशियलिटी अस्पतालों और मेडिकल संस्थानों की कठोर जांच। हर सर्जन, विशेषज्ञ और स्वास्थ्य सुविधा उच्चतम मानकों पर खरी उतरती है।",
          detail: "100% प्रमाणित विशेषज्ञ डॉक्टर"
        },
        {
          id: "02",
          title: "सहज व सरल समन्वय",
          description: "हमारे समर्पित केयर-नेविगेटर अस्पताल में भर्ती, बेड आवंटन, इंश्योरेंस क्लीयरेंस और डिस्चार्ज के बाद तक सभी प्रशासनिक व्यवस्थाएं संभालते हैं।",
          detail: "समर्पित स्वास्थ्य समन्वयक (Swasthya-Mitra)"
        },
        {
          id: "03",
          title: "पूर्ण पारदर्शिता",
          description: "पूर्व-निर्धारित स्पष्ट शुल्क और शून्य छिपा हुआ खर्च। साथ ही बैंक-स्तरीय सुरक्षा जिससे आपके परिवार का स्वास्थ्य डेटा पूरी तरह सुरक्षित रहे।",
          detail: "पारदर्शी एवं पूर्व-निर्धारित दरें"
        }
      ]
    },
    services: {
      tag: "स्वास्थ्य समाधान",
      title: "सरल, सुलभ और व्यापक स्वास्थ्य सेवाएं।",
      tabs: {
        all: "सभी सेवाएं",
        hospital: "अस्पताल व सर्जरी",
        home: "घर पर जांच व परामर्श"
      },
      learnMore: "विस्तार से जानें",
      items: [
        {
          id: "hospitalization",
          category: "hospital",
          title: "अस्पताल भर्ती सहायता",
          tagline: "सर्जरी और अस्पताल भर्ती में संपूर्ण कागजी व प्रशासनिक सहायता।",
          description: "हमारे केयर समन्वयक आपके साथ अस्पताल में उपस्थित रहकर त्वरित भर्ती, बेड आरक्षण और रियायती दरों की गारंटी देते हैं।",
          badge: "सर्जरी व भर्ती",
          features: ["पूर्व-निर्धारित दरें", "आईसीयू व बेड व्यवस्था", "अस्पताल व्यक्तिगत साथ"],
          image: "/services/hospitalization.webp"
        },
        {
          id: "teleconsult",
          category: "home",
          title: "ऑनलाइन डॉक्टर परामर्श",
          tagline: "शीर्ष विशेषज्ञ डॉक्टरों के साथ तुरंत वीडियो परामर्श।",
          description: "देश के प्रमुख कार्डियोलॉजिस्ट, ऑन्कोलॉजिस्ट, पीडियाट्रिशियन और सामान्य चिकित्सकों से घर बैठे परामर्श प्राप्त करें।",
          badge: "तुरंत वीडियो परामर्श",
          features: ["वरिष्ठ विशेषज्ञ डॉक्टर", "ई-प्रिस्क्रिप्शन व फॉलो-अप", "यात्रा से मुक्ति"],
          image: "/services/teleconsult.webp"
        },
        {
          id: "pathology",
          category: "home",
          title: "पैथोलॉजी व डायग्नोस्टिक टेस्ट",
          tagline: "सटीक पैथोलॉजी जांच, घर बैठे सैंपल कलेक्शन के साथ।",
          description: "एनएबीएल (NABL) मान्यता प्राप्त प्रयोगशालाओं से जांच और 24 घंटे के भीतर डिजिटल रिपोर्ट की सुविधा।",
          badge: "लैब व खून जांच",
          features: ["घर से सैंपल पिकअप", "NABL प्रमाणित लैब्स", "24 घंटे में डिजिटल रिपोर्ट"],
          image: "/services/pathology.webp"
        },
        {
          id: "smartcard",
          category: "hospital",
          title: "आपका स्मार्ट हेल्थ कार्ड",
          tagline: "परिवार के लिए रियायती उपचार और संपूर्ण स्वास्थ्य सुरक्षा।",
          description: "एक डिजिटल हेल्थ कार्ड जिसके माध्यम से सर्जरी पर विशेष छूट, निःशुल्क वार्षिक जांच और दवाइयों पर रियायत मिलती है।",
          badge: "फैमिली हेल्थ कार्ड",
          features: ["सर्जरी पर 50% तक छूट", "वार्षिक हेल्थ चेकअप", "दवाइयों पर बचत"],
          image: "/services/smartcard.webp"
        },
        {
          id: "caretaker",
          category: "home",
          title: "होम केयर व नर्सिंग अटेंडेंट",
          tagline: "बुजुर्गों और सर्जरी के बाद देखभाल हेतु प्रशिक्षित स्वास्थ्यकर्मी।",
          description: "घर या अस्पताल में निरंतर स्वास्थ्य निगरानी और देखभाल के लिए संवेदनशील एवं प्रमाणित नर्सिंग स्टाफ।",
          badge: "नर्सिंग व देखभाल",
          features: ["प्रमाणित नर्सिंग कर्मी", "सर्जरी उपरांत देखभाल", "वाइटल मॉनिटरिंग"],
          image: "/services/caretaker.webp"
        },
        {
          id: "emergency",
          category: "hospital",
          title: "आपातकालीन एम्बुलेंस नेटवर्क",
          tagline: "जीपीएस-सक्षम त्वरित क्रिटिकल केयर एम्बुलेंस सेवा।",
          description: "उन्नत लाइफ-सपोर्ट (ALS) एम्बुलेंस और नजदीकी ट्रॉमा सेंटर में पूर्व-आरक्षित आईसीयू बेड की त्वरित व्यवस्था।",
          badge: "24/7 एम्बुलेंस",
          features: ["ALS / BLS सुविधा", "पूर्व-आरक्षित आईसीयू", "24/7 आपात हेल्पलाइन"],
          image: "/services/emergency.webp"
        },
        {
          id: "insurance",
          category: "hospital",
          title: "आयुष्मान एवं कैशलेस बीमा डेस्क",
          tagline: "100% कैशलेस क्लेम और सरकारी स्वास्थ्य योजना सहायता।",
          description: "समर्पित बीमा डेस्क प्रबंधक आपकी पॉलिसी और आयुष्मान कार्ड की पात्रता जांचते हैं, टीपीए अप्रूवल कराते हैं और अनपेक्षित खर्चों से बचाते हैं।",
          badge: "कैशलेस योजनाएं",
          features: ["आयुष्मान भारत (PM-JAY)", "कैशलेस प्री-ऑथराइजेशन", "जीरो कमीशन"],
          image: "/services/insurance.webp"
        },
        {
          id: "opinion",
          category: "home",
          title: "वरिष्ठ डॉक्टरों से सेकंड ओपिनियन",
          tagline: "शीर्ष सुपर-स्पेशलिस्ट पैनल द्वारा जांच रिपोर्ट की निष्पक्ष समीक्षा।",
          description: "एम्स और प्रतिष्ठित अस्पतालों के वरिष्ठ सर्जनों व विशेषज्ञों से सर्जरी की आवश्यकता, एमआरआई/सीटी स्कैन रिपोर्ट की पुष्टि और सही इलाज का मार्गदर्शन पाएं।",
          badge: "विशेषज्ञ राय",
          features: ["एम्स व शीर्ष विशेषज्ञ", "एमआरआई/सीटी स्कैन जांच", "निष्पक्ष उपचार योजना"],
          image: "/services/opinion.webp"
        },
        {
          id: "audit",
          category: "hospital",
          title: "अस्पताल बिल व पैकेज प्री-ऑडिट",
          tagline: "अस्पताल में भर्ती होने से पहले लिखित दर सुरक्षा।",
          description: "हमारे मेडिकल ऑडिटर अस्पताल के अनुमानित बिल की एक-एक मद की जांच करते हैं, छुपे हुए शुल्कों को हटाते हैं और तय रियायती पैकेज सुनिश्चित करते हैं।",
          badge: "दर सुरक्षा",
          features: ["30-50% तक की बचत", "बिल की मद-दर-मद जांच", "लिखित दर गारंटी"],
          image: "/services/audit.webp"
        }
      ]
    },
    network: {
      tag: "नेटवर्क क्षमता",
      title: "46+ सत्यापित अस्पताल और मान्यता प्राप्त डायग्नोस्टिक लैब्स।",
      description: "हमारे नेटवर्क का प्रत्येक केंद्र पारदर्शी दरों, शून्य अनावश्यक शुल्क और मरीजों के त्वरित उपचार के लिए प्रतिबद्ध है।",
      requestDirectory: "विस्तृत अस्पताल सूची का अनुरोध करें",
      hubs: [
        {
          region: "उत्तर भारत नेटवर्क",
          specialties: "ऑन्कोलॉजी, कार्डियोलॉजी एवं ऑर्थोपेडिक केंद्र",
          centers: "18 टियर-1 पार्टनर अस्पताल",
          coverage: "एनसीआर, पश्चिमी यूपी, हरियाणा एवं पंजाब",
          status: "सीधा बेड आवंटन सक्रिय"
        },
        {
          region: "मध्य एवं ग्रामीण नेटवर्क",
          specialties: "जनरल सर्जरी, मातृ स्वास्थ्य एवं नेफ्रोलॉजी",
          centers: "16 जिला रेफरल केंद्र",
          coverage: "बुलंदशहर, मेरठ, अलीगढ़ एवं मथुरा",
          status: "स्वास्थ्य-मित्र ऑन-ड्यूटी"
        },
        {
          region: "डायग्नोस्टिक व टेलीहेल्थ ग्रिड",
          specialties: "एनएबीएल पैथोलॉजी, एमआरआई/सीटी और 24/7 डॉक्टर",
          centers: "12 मान्यता प्राप्त क्षेत्रीय प्रयोगशालाएं",
          coverage: "अखिल भारतीय 40,000+ पिनकोड",
          status: "होम सैंपल कलेक्शन चालू"
        }
      ]
    },
    proof: {
      tag: "मान्यता एवं सम्मान",
      recognitionTag: "राष्ट्रीय सम्मान एवं उपलब्धियां",
      sectionTitle: "भारत के प्रमुख स्वास्थ्य एवं नवाचार संस्थानों द्वारा सम्मानित।",
      sectionSubtitle: "ग्रामीण व अर्ध-शहरी क्षेत्रों में सुलभ एवं गुणवत्तापूर्ण स्वास्थ्य सेवाओं के लिए प्रतिष्ठित पुरस्कार।",
      awards: [
        {
          id: "swati-rai",
          title: "स्वाति राय अवार्ड फॉर एक्सीलेंस इन एंटरप्रेन्योरशिप",
          badge: "प्रथम पुरस्कार (₹10 लाख विजेता)",
          organization: "संकल्प भारत सम्मेलन",
          description: "संकल्प भारत समिट में उद्यमिता में उत्कृष्टता के लिए स्वाति राय पुरस्कार (10 लाख रुपये का प्रथम पुरस्कार) विजेता।",
          image: "/awards/swati-rai-sankalp-photo.png"
        },
        {
          id: "ficci",
          title: "फिक्की हेल्थकेयर इंडिया एक्सीलेंस अवार्ड्स",
          badge: "फाइनलिस्ट (शीर्ष 3)",
          organization: "फिक्की (FICCI) नई दिल्ली",
          description: "फेडरेशन ऑफ इंडियन चैंबर्स ऑफ कॉमर्स एंड इंडस्ट्री (FICCI), नई दिल्ली द्वारा आयोजित हेल्थकेयर एक्सीलेंस अवार्ड्स में शीर्ष 3 फाइनलिस्ट।",
          image: "/awards/ficci-healthcare-photo.png"
        },
        {
          id: "amba-bga",
          title: "एएमबीए और बीजीए बिज़नेस एक्सीलेंस अवार्ड्स",
          badge: "प्रथम उपविजेता (स्टार्ट-अप ऑफ द ईयर)",
          organization: "AMBA & BGA ग्लोबल फोरम",
          description: "पारदर्शी और भरोसेमंद स्वास्थ्य सेवा मॉडल के लिए स्टार्ट-अप ऑफ द ईयर (प्रथम उपविजेता) से सम्मानित।",
          image: ""
        }
      ]
    },
    footer: {
      tagline: "आपका (Aapka) 17+ शहरों और उभरते कस्बों में मरीजों और परिवारों को सत्यापित अस्पताल नेटवर्क, समर्पित केयर समन्वयकों और पारदर्शी दरों से जोड़ने वाला भारत का विश्वसनीय स्वास्थ्य सेवा मंच है।",
      company: "एसपी रूरल इंडिया सर्विसेज प्राइवेट लिमिटेड",
      location: "ऑफिस नं. 6, प्रथम तल, विश्वकर्मा, एबीईएस इंजीनियरिंग कॉलेज",
      phone: "+91 9667033044",
      email: "Info@Aapka.co.in",
      carePathwaysTitle: "स्वास्थ्य सेवाएं",
      platformReachTitle: "मंच व पहुंच",
      globalSupportTitle: "सहायता व संपर्क",
      privacy: "डेटा गोपनीयता व सुरक्षा",
      terms: "सेवा नियम व शर्तें",
      governance: "क्लिनिकल गवर्नेंस",
      copyright: "© 2026 एसपी रूरल इंडिया सर्विसेज प्राइवेट लिमिटेड। सर्वाधिकार सुरक्षित।",
      pathways: [
        "अस्पताल भर्ती सहायता",
        "ऑनलाइन डॉक्टर परामर्श",
        "पैथोलॉजी व लैब जांच",
        "स्मार्ट हेल्थ कार्ड",
        "आपातकालीन एम्बुलेंस"
      ],
      platformLinks: [
        "हमारे तीन स्तंभ",
        "विश्वसनीयता और प्रभाव",
        "नेटवर्क अस्पताल (46+)",
        "गुणवत्ता जांच मानक",
        "राष्ट्रीय अनुदान"
      ]
    },
    booking: {
      title: "स्वास्थ्य समन्वय सहायता",
      subtitle: "कृपया अपनी आवश्यकता दर्ज करें। हमारे केयर-कोऑर्डिनेटर (स्वास्थ्य-मित्र) आपसे संपर्क करेंगे।",
      serviceLabel: "आवश्यक स्वास्थ्य सेवा *",
      nameLabel: "मरीज या अभिभावक का नाम *",
      namePlaceholder: "उदा. राहुल शर्मा",
      contactLabel: "फोन नंबर / व्हाट्सएप *",
      contactPlaceholder: "10 अंकों का मोबाइल नंबर",
      cityLabel: "शहर या जिला *",
      cityPlaceholder: "उदा. मेरठ, बुलंदशहर, दिल्ली एनसीआर",
      uploadLabel: "दस्तावेज़ अपलोड करें (रिपोर्ट / प्रिस्क्रिप्शन)",
      uploadOptionalTag: "वैकल्पिक",
      uploadHelper: "PDF, JPG या PNG अधिकतम 2 MB (वैकल्पिक)",
      submitButton: "सहायता अनुरोध भेजें",
      submittingButton: "अनुरोध दर्ज हो रहा है...",
      successTitle: "अनुरोध सफलतापूर्वक प्राप्त हुआ",
      successDesc: "हमारे स्वास्थ्य-मित्र आपके विवरण की समीक्षा कर रहे हैं और आपसे संपर्क करेंगे।",
      closeButton: "विंडो बंद करें",
      serviceOptions: {
        hospitalization: "अस्पताल भर्ती व सर्जरी सहायता",
        consultation: "ऑनलाइन डॉक्टर परामर्श (Teleconsultation)",
        diagnostics: "पैथोलॉजी व डायग्नोस्टिक लैब टेस्ट",
        emergency: "आपातकालीन एम्बुलेंस व आईसीयू बेड",
        card: "स्मार्ट हेल्थ कार्ड पूछताछ"
      }
    },
    testimonials: {
      tag: "AAPKA ही क्यों?",
      title: "परिवार 'आपका' को क्यों चुनते हैं?",
      subtitle: "17+ शहरों में 'आपका' केयर समन्वयकों द्वारा पारदर्शी दरों और अस्पताल सहायता से उपचार कराने वाले मरीजों और परिवारों के वास्तविक अनुभव।",
      verifiedBadge: "सत्यापित मरीज",
      items: [
        {
          id: "amarpal-singh",
          name: "श्री अमरपाल सिंह",
          location: "गौतम बुद्ध नगर, दिल्ली एनसीआर",
          rating: 5,
          treatment: "ट्यूमर ऑपरेशन एवं अस्पताल मार्गदर्शन",
          story: "मेरे सिर में गंभीर ट्यूमर था, सरकारी अस्पताल में ऑपरेशन के लिए 3 साल बाद की तारीख मिली थी जबकि डॉक्टरों ने तुरंत ऑपरेशन की चेतावनी दी थी। प्राइवेट अस्पताल हमारी क्षमता से बाहर थे। 'आपका' टीम ने तुरंत हस्तक्षेप किया, हमें उचित पैकेज दरों पर मान्यता प्राप्त अस्पताल से जोड़ा और कुछ ही दिनों में सब व्यवस्थित कराया। उन्होंने हमारे परिवार को बचाया।",
          initials: "AS",
          mitraHelp: "अस्पताल मार्गदर्शन एवं सही खर्च पर समन्वय"
        },
        {
          id: "kumar-madhur",
          name: "श्री कुमार मधुर",
          location: "राज नगर एक्सटेंशन, गाजियाबाद",
          rating: 5,
          treatment: "विशेषज्ञ परामर्श एवं उपचार व्यवस्था",
          story: "मुझे समझ नहीं आ रहा था कि सही विशेषज्ञ के लिए कहाँ जाऊँ। मैंने 'आपका' टीम से संपर्क किया और उन्होंने 3 प्रमुख केंद्रों पर अपॉइंटमेंट तय किए, स्थानीय आवागमन में मदद की और उनके केयर समन्वयक ने अस्पताल में डिस्काउंटेड दरों पर पूरी सहायता कराई। अत्यंत पारदर्शी और भरोसेमंद सेवा।",
          initials: "KM",
          mitraHelp: "मल्टी-सेंटर परामर्श एवं आवागमन सुविधा"
        },
        {
          id: "anupam",
          name: "सुश्री अनुपम",
          location: "छपरौला, ग्रेटर नोएडा",
          rating: 5,
          treatment: "किडनी स्टोन सर्जरी व कागजी कार्रवाई",
          story: "किडनी स्टोन के आपातकालीन ऑपरेशन के लिए हमें शहर के अस्पतालों और कागजी कार्रवाई की कोई जानकारी नहीं थी। 'आपका' केयर समन्वयक ने व्यक्तिगत रूप से अस्पताल पहुंचकर अपॉइंटमेंट, प्री-ऑथराइजेशन और डिस्चार्ज की कागजी कार्रवाई पूरी कराई। संकट के समय साथ खड़े होने के लिए दिल से आभारी हूँ।",
          initials: "A",
          mitraHelp: "कागजी कार्रवाई एवं सर्जरी प्रक्रिया सहायता"
        },
        {
          id: "rajesh-verma",
          name: "राजेश वर्मा",
          location: "सेक्टर 62, नोएडा",
          rating: 5,
          treatment: "आपातकालीन पित्त की थैली सर्जरी व बिल ऑडिट",
          story: "रात को आपातकालीन स्थिति में अस्पताल के प्रारंभिक बिल में कई अप्रत्याशित और छुपे हुए शुल्क जोड़ दिए गए थे। 'आपका' ने तुरंत बिल की जांच की, तय पैकेज दरें लागू कराईं और डिस्चार्ज से पहले हमारे ₹65,000 बचाए। वास्तव में मरीज-हितैषी सेवा।",
          initials: "RV",
          mitraHelp: "बिल पूर्व-जांच एवं दर सुरक्षा"
        },
        {
          id: "meenakshi-sharma",
          name: "मीनाक्षी शर्मा",
          location: "इंदिरापुरम, गाजियाबाद",
          rating: 5,
          treatment: "प्रसूति देखभाल एवं कैशलेस इंश्योरेंस सहायता",
          story: "डिलीवरी के समय अस्पताल भर्ती और बीमा क्लेम की भागदौड़ बहुत तनावपूर्ण होती है। 'आपका' केयर समन्वयक अस्पताल काउंटर पर मौजूद रहे, कैशलेस क्लेम बिना किसी देरी के पास कराया और कोई छुपा हुआ चार्ज नहीं लगने दिया। 24/7 तत्परता ने बड़ा संबल दिया।",
          initials: "MS",
          mitraHelp: "अस्पताल ऑन-साइट सहायता एवं क्लेम समन्वय"
        },
        {
          id: "sk-gupta",
          name: "डॉ. एस. के. गुप्ता",
          location: "मेरठ शहर, एनसीआर",
          rating: 5,
          treatment: "वरिष्ठ हृदय रोग व आपातकालीन आईसीयू बेड",
          story: "जब मेरे चाचा को तीव्र हृदय घात हुआ, तो शहर में तुरंत कैथ लैब वाला आईसीयू बेड पाना असंभव लग रहा था। 'आपका' ने हमारे अस्पताल पहुंचने से पहले ही बेड और मेडिकल टीम तैयार करा दी। त्वरित, पारदर्शी और बेहद पेशेवर मेडिकल समन्वय।",
          initials: "SG",
          mitraHelp: "आपातकालीन आईसीयू व्यवस्था एवं ट्रॉमा ट्रांसफर"
        }
      ]
    }
  }
};
