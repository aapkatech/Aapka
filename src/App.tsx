import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { ScrollToTop } from './components/ScrollToTop';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { PrivacyPolicyModal, type LegalTab } from './components/PrivacyPolicyModal';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { SpecialitiesPage } from './pages/SpecialitiesPage';
import { InternationalPage } from './pages/InternationalPage';
import { NetworkPage } from './pages/NetworkPage';
import { MediaPage } from './pages/MediaPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { translations, type Language } from './i18n/translations';

export function App() {
  const [lang, setLang] = useState<Language>('en');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('hospitalization');
  const [selectedSpeciality, setSelectedSpeciality] = useState<string | undefined>(undefined);
  const [selectedSubSpeciality, setSelectedSubSpeciality] = useState<string | undefined>(undefined);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [privacyTab, setPrivacyTab] = useState<LegalTab>('privacy');

  const t = translations[lang] || translations.en;

  const handleOpenBooking = (
    service: string = 'hospitalization',
    speciality?: string,
    subSpeciality?: string
  ) => {
    setSelectedService(service);
    setSelectedSpeciality(speciality);
    setSelectedSubSpeciality(subSpeciality);
    setIsBookingOpen(true);
  };

  const handleOpenPrivacy = (tab: LegalTab = 'privacy') => {
    setPrivacyTab(tab);
    setIsPrivacyOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col clinical-lattice-canvas text-slate-900 font-sans selection:bg-sky-900 selection:text-white relative overflow-x-hidden">
      {/* Ambient Aura Wave Light Discs (Subtle, Anti-Fatigue Healthcare Depth) */}
      <div className="aura-glow-top-right" />
      <div className="aura-glow-bottom-left" style={{ top: '1200px' }} />

      {/* Scroll to top automatically on route changes */}
      <ScrollToTop />

      {/* 1. Global Navigation Bar with Multi-Page Links & Language Switcher (LOCKED STYLING) */}
      <Navbar 
        onOpenPortal={() => handleOpenBooking('consultation')} 
        lang={lang} 
        setLang={setLang}
        t={t.nav}
      />

      {/* Main Multi-Page Routed Content */}
      <main className="flex-grow">
        <Routes>
          <Route 
            path="/" 
            element={
              <HomePage 
                onOpenBooking={handleOpenBooking} 
                lang={lang}
                t={{ hero: t.hero, proof: t.proof, testimonials: t.testimonials }} 
              />
            } 
          />
          <Route 
            path="/services" 
            element={
              <ServicesPage 
                t={t.services} 
              />
            } 
          />
          <Route 
            path="/specialities" 
            element={
              <SpecialitiesPage 
                onSelectSpeciality={(specTitle, subSpec) =>
                  handleOpenBooking('hospitalization', specTitle, subSpec)
                }
              />
            } 
          />
          <Route 
            path="/international" 
            element={
              <InternationalPage 
                onOpenBooking={handleOpenBooking}
              />
            } 
          />
          <Route 
            path="/network" 
            element={
              <NetworkPage 
                onOpenBooking={() => handleOpenBooking('hospitalization')} 
                t={t.network} 
              />
            } 
          />
          <Route 
            path="/team" 
            element={<Navigate to="/about#team" replace />} 
          />
          <Route 
            path="/media" 
            element={<MediaPage />} 
          />
          <Route 
            path="/founders" 
            element={<Navigate to="/about#team" replace />} 
          />
          <Route 
            path="/about" 
            element={<AboutPage />} 
          />
          <Route 
            path="/contact" 
            element={<ContactPage />} 
          />
          <Route 
            path="*" 
            element={<NotFoundPage />} 
          />
        </Routes>
      </main>

      {/* High-End Minimalist Multi-Column Footer with Deep Linkages */}
      <Footer t={t.footer} onOpenPrivacy={handleOpenPrivacy} />

      {/* Modern Clinical Coordination Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => {
          setIsBookingOpen(false);
          setSelectedSpeciality(undefined);
          setSelectedSubSpeciality(undefined);
        }}
        initialService={selectedService}
        initialSpeciality={selectedSpeciality}
        initialSubSpeciality={selectedSubSpeciality}
        t={t.booking}
      />

      {/* Privacy & Patient Data Safeguards Modal (DPDP Act 2023) */}
      <PrivacyPolicyModal
        key={isPrivacyOpen ? privacyTab : 'legal-closed'}
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
        initialTab={privacyTab}
      />
    </div>
  );
}

export default App;
