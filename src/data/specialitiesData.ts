import type { LucideIcon } from 'lucide-react';
import {
  HeartPulse,
  Activity,
  Bone,
  Brain,
  Droplets,
  Stethoscope,
  Baby,
  Eye,
  ShieldCheck,
  Wind,
  Sparkles,
  HeartHandshake
} from 'lucide-react';

export interface MedicalSpeciality {
  id: string;
  title: string;
  tag: string;
  icon: LucideIcon;
  accent: string;
  description: string;
  procedures: string[];
}

export const SPECIALITIES_LIST: MedicalSpeciality[] = [
  {
    id: 'cardiology',
    title: 'Cardiology & Cardiac Care',
    tag: 'Heart & Cardiac Attack Care',
    icon: HeartPulse,
    accent: 'text-rose-700 bg-rose-50 border-rose-200/80',
    description:
      'Emergency cardiac attack stabilization, cath-lab staging, angioplasty, CABG bypass surgery, pacemaker implantation, and cardiac ICU routing.',
    procedures: ['Cardiac Attack / Emergency', 'Angiography & Stents', 'CABG / Bypass']
  },
  {
    id: 'oncology',
    title: 'Oncology & Cancer Care',
    tag: 'Comprehensive Cancer',
    icon: Activity,
    accent: 'text-sky-700 bg-sky-50 border-sky-200/80',
    description:
      'Multi-specialty tumor board guidance, surgical oncology, chemotherapy protocols, and pre-audited institutional tariffs.',
    procedures: ['Surgical Oncology', 'Chemotherapy Plans', 'Senior Second Opinion']
  },
  {
    id: 'orthopaedics',
    title: 'Orthopaedics & Joint Care',
    tag: 'Bones & Trauma',
    icon: Bone,
    accent: 'text-amber-700 bg-amber-50 border-amber-200/80',
    description:
      'Total knee & hip replacement, spine decompression, arthroscopy, and emergency fracture reconstruction.',
    procedures: ['Knee & Hip Replacement', 'Spine Surgery', 'Trauma Care']
  },
  {
    id: 'neurology',
    title: 'Neurology & Neurosurgery',
    tag: 'Brain & Spine',
    icon: Brain,
    accent: 'text-indigo-700 bg-indigo-50 border-indigo-200/80',
    description:
      'Urgent neuro-surgical evaluation, brain tumor intervention, stroke care, and high-dependency neurological recovery.',
    procedures: ['Brain Tumor Surgery', 'Stroke Triage', 'Neuro ICU']
  },
  {
    id: 'nephrology-urology',
    title: 'Nephrology & Urology',
    tag: 'Kidney & Urinary',
    icon: Droplets,
    accent: 'text-cyan-700 bg-cyan-50 border-cyan-200/80',
    description:
      'Laser kidney stone removal (RIRS / PCNL), prostate procedures, dialysis scheduling, and renal specialist routing.',
    procedures: ['Kidney Stone Laser', 'TURP / Prostate', 'Dialysis Support']
  },
  {
    id: 'general-laparoscopic',
    title: 'General & Laparoscopic Surgery',
    tag: 'Minimally Invasive',
    icon: Stethoscope,
    accent: 'text-teal-700 bg-teal-50 border-teal-200/80',
    description:
      'Pre-negotiated keyhole surgery packages for gallbladder stones, hernia repair, appendicitis, and gastrointestinal care.',
    procedures: ['Gallbladder Surgery', 'Hernia Repair', 'Laparoscopic Procedures']
  },
  {
    id: 'maternity-gynecology',
    title: 'Maternity & Gynecology',
    tag: "Women's Health",
    icon: Baby,
    accent: 'text-pink-700 bg-pink-50 border-pink-200/80',
    description:
      'Safe obstetric delivery packages, high-risk pregnancy coordination, hysterectomy, and cashless insurance clearance.',
    procedures: ['Normal & C-Section', 'High-Risk Maternity', 'Gynec Surgery']
  },
  {
    id: 'ophthalmology',
    title: 'Ophthalmology & Eye Care',
    tag: 'Vision Specialists',
    icon: Eye,
    accent: 'text-emerald-700 bg-emerald-50 border-emerald-200/80',
    description:
      'Phacoemulsification cataract surgeries, retinal diagnostics, and affordable intraocular lens packages.',
    procedures: ['Cataract Phaco', 'Retina Evaluation', 'Vision Screening']
  },
  {
    id: 'gastroenterology',
    title: 'Gastroenterology & Internal Medicine',
    tag: 'Digestive & Critical Care',
    icon: ShieldCheck,
    accent: 'text-blue-700 bg-blue-50 border-blue-200/80',
    description:
      'Endoscopy, liver & hepatobiliary treatment, acute medical admissions, and chronic internal medicine specialist consults.',
    procedures: ['Endoscopy / ERCP', 'Liver & GI Care', 'Critical Care Routing']
  },
  {
    id: 'pulmonology',
    title: 'Pulmonology & Respiratory Care (Pulmo)',
    tag: 'Pulmo & Lung Care',
    icon: Wind,
    accent: 'text-sky-700 bg-sky-50 border-sky-200/80',
    description:
      'Specialized respiratory medicine for asthma & COPD, interstitial lung disease (ILD), bronchoscopy diagnostics, sleep apnea, and ICU ventilator support.',
    procedures: [
      'Asthma & COPD Management',
      'Bronchoscopy & EBUS',
      'Interstitial Lung Disease (ILD)',
      'Sleep Apnea & BiPAP / CPAP',
      'Tuberculosis & Chest Infections',
      'Pulmonary ICU & Ventilator Care'
    ]
  },
  {
    id: 'aesthetics',
    title: 'Aesthetics, Hair & Reconstructive Care',
    tag: 'Aesthetics & Cosmetic',
    icon: Sparkles,
    accent: 'text-violet-700 bg-violet-50 border-violet-200/80',
    description:
      'Certified FUE/FUT hair transplantation, PRP hair restoration, reconstructive plastic surgery, cosmetic facial sculpting, and laser dermatology packages.',
    procedures: [
      'Hair Transplant (FUE / FUT)',
      'PRP & Hair Restoration',
      'Cosmetic & Plastic Surgery',
      'Rhinoplasty & Facial Aesthetics',
      'Liposuction & Body Contouring',
      'Laser Skin & Scar Revision'
    ]
  },
  {
    id: 'organ-transplant',
    title: 'Organ Transplant & Multi-Organ Care',
    tag: 'Organ Transplant',
    icon: HeartHandshake,
    accent: 'text-emerald-700 bg-emerald-50 border-emerald-200/80',
    description:
      'End-to-end transplant coordination covering donor compatibility matching, NOTTO regulatory approvals, renal & liver transplant surgery, bone marrow transplant, and post-op care.',
    procedures: [
      'Kidney (Renal) Transplant',
      'Liver Transplant & HPB',
      'Heart & Lung Transplant',
      'Bone Marrow Transplant (BMT)',
      'Cornea (Eye) Transplant',
      'Donor Matching & NOTTO Approvals'
    ]
  }
];
