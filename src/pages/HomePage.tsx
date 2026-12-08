import React from 'react';
import { Hero } from '../components/Hero';
import { PatientSavings } from '../components/PatientSavings';
import { WhyAapka } from '../components/WhyAapka';
import { WhatsAppContactSection } from '../components/WhatsAppContactSection';
import { QuietProof } from '../components/QuietProof';
import { PatientTestimonials } from '../components/PatientTestimonials';
import type { Language, Translations } from '../i18n/translations';

interface HomePageProps {
  onOpenBooking: (service?: string) => void;
  lang?: Language;
  t?: {
    hero?: Translations['hero'];
    proof?: Translations['proof'];
    testimonials?: Translations['testimonials'];
  };
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenBooking, lang = 'en', t }) => {
  return (
    <div className="space-y-0">
      {/* 1. Hero Section (Trusted platform narrative + App download) */}
      <Hero 
        onSearch={() => onOpenBooking('hospitalization')} 
        onOpenBooking={onOpenBooking}
        t={t?.hero}
      />

      {/* 2. Real-Time Patient Savings Telemetry: 3 Chronograph Dials */}
      <PatientSavings lang={lang} />

      {/* 3. Human Ground Healthcare Guidance: Why AAPKA? */}
      <WhyAapka 
        lang={lang} 
        onOpenBooking={onOpenBooking} 
      />

      {/* 4. Direct WhatsApp & 24/7 Care Guidance Section */}
      <WhatsAppContactSection onOpenBooking={onOpenBooking} />

      {/* 5. Awards Section */}
      <QuietProof t={t?.proof} />

      {/* 6. Written Patient Testimonials (Final Home Section) */}
      <PatientTestimonials
        lang={lang}
        t={t?.testimonials}
        onOpenBooking={onOpenBooking}
      />
    </div>
  );
};
