import React, { useEffect, useState } from 'react';
import { Clock, TrendingUp, ShieldCheck } from 'lucide-react';
import {
  getSavingsSnapshot,
  formatCrores,
  formatINR,
  type SavingsSnapshot,
} from '../utils/savingsTelemetry';
import { DialRingSvg } from './savings/DialRingSvg';
import { SavingsDialCard } from './savings/SavingsDialCard';
import type { Language } from '../i18n/translations';

interface PatientSavingsProps {
  lang?: Language;
}

export const PatientSavings: React.FC<PatientSavingsProps> = ({ lang = 'en' }) => {
  const isHi = lang === 'hi';
  const [snapshot, setSnapshot] = useState<SavingsSnapshot>(() => getSavingsSnapshot());

  // Live telemetry tick: advances hourly dial and adds completed hourly savings automatically
  useEffect(() => {
    const id = window.setInterval(() => {
      setSnapshot(getSavingsSnapshot());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const formattedMinutes = String(snapshot.minutesIntoHour).padStart(2, '0');
  const formattedSeconds = String(snapshot.secondsIntoMinute).padStart(2, '0');
  const ytdCr = formatCrores(snapshot.ytdSavedRupees);
  const lifetimeCr = formatCrores(snapshot.lifetimeSavedRupees);
  const hourlyFormatted = formatINR(snapshot.hourlyRateRounded);
  const ytdExactFormatted = formatINR(snapshot.ytdSavedRupees);
  const lifetimeExactFormatted = formatINR(snapshot.lifetimeSavedRupees);

  return (
    <section
      id="savings"
      className="py-5 sm:py-6 lg:py-7 bg-white/70 backdrop-blur-sm border-t border-sky-100/80 scroll-mt-20 relative overflow-hidden"
    >
      {/* Subtle Aura Wave Ambient Glow */}
      <div className="absolute top-1/2 -right-24 -translate-y-1/2 w-96 h-96 bg-cyan-200/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 -left-20 w-80 h-80 bg-sky-200/15 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-4 sm:space-y-5">
        {/* Section Header */}
        <div className="space-y-1.5">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] xl:text-5xl font-semibold tracking-tight text-slate-900 leading-[1.18] lg:whitespace-nowrap">
            {isHi
              ? 'हर घंटा कीमती है, हर रुपया सुरक्षित है।'
              : 'Every Hour Counts. Every Rupee Protected.'}
          </h2>
          <p className="max-w-3xl text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            {isHi
              ? `वार्षिक ₹1.64 करोड़ (₹${hourlyFormatted}/घंटा) की निरंतर गति से बचत। अब तक 1,270+ मरीजों के ₹${lifetimeCr} करोड़+ के चिकित्सा खर्च सुरक्षित।`
              : `Aapka saves patients ₹1.64 Crores per year (~₹${hourlyFormatted}/hour). Over ₹${lifetimeCr} Crores (₹${lifetimeExactFormatted}) in cumulative medical expenses saved across 1,270+ patients.`}
          </p>
        </div>

        {/* 3 Chronograph Impact Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* DIAL 1: Current Hour Live Pace */}
          <SavingsDialCard
            badgeIcon={Clock}
            badgeText={isHi ? 'प्रति घंटा लाइव बचत' : 'Live Hourly Savings'}
            badgeTone="text-teal-800 bg-teal-50 border-teal-200/80"
            title={
              isHi
                ? `हर 1 घंटे में ₹${hourlyFormatted} की बचत`
                : `₹${hourlyFormatted} Saved Per Hour`
            }
            subtitle={
              isHi
                ? 'हर घंटे यह राशि कुल बचत में जुड़ जाती है'
                : `Automatically adds +₹${hourlyFormatted} every completed hour`
            }
            dial={
              <DialRingSvg
                gradientId="liveHourGrad"
                gradientFrom="#0d9488"
                gradientTo="#10b981"
                tickCount={60}
                tickHighlightEvery={5}
                progress={snapshot.hourProgress}
                showTipDot={true}
                tipDotColor="#0f766e"
              >
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-teal-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>{isHi ? 'हर 1 घंटे की गति' : 'Per Hour Rate'}</span>
                </span>
                <span className="text-2xl sm:text-[1.7rem] font-bold font-serif text-slate-950 tracking-tight leading-tight mt-0.5 tabular-nums">
                  ₹{hourlyFormatted}
                </span>
                <span className="mt-1 px-2.5 py-0.5 rounded-full bg-teal-50 border border-teal-200/70 text-[10px] font-mono font-semibold text-teal-800 tabular-nums">
                  {formattedMinutes}:{formattedSeconds}m • ₹{formatINR(snapshot.currentHourAccumulated)}
                </span>
              </DialRingSvg>
            }
          />

          {/* DIAL 2: Year-to-Date Savings with Hourly Auto-Increment */}
          <SavingsDialCard
            badgeIcon={TrendingUp}
            badgeText={isHi ? 'इस वर्ष की बचत' : 'Year-to-Date Savings'}
            badgeTone="text-sky-800 bg-sky-50 border-sky-200/80"
            title={
              isHi
                ? `इस वर्ष आज तक ₹${ytdCr} करोड़ सुरक्षित`
                : `₹${ytdCr} Cr Saved This Year`
            }
            subtitle={
              isHi
                ? `आज तक: ${snapshot.formattedDateHi} • +₹${hourlyFormatted}/घंटा`
                : `Till ${snapshot.formattedDateEn} • +₹${hourlyFormatted}/hour`
            }
            dial={
              <DialRingSvg
                gradientId="ytdGrad"
                gradientFrom="#0284c7"
                gradientTo="#0d9488"
                tickCount={12}
                tickHighlightEvery={3}
                tickStrokeColor="#94a3b8"
                progress={snapshot.yearProgress}
                animateOnMount={true}
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700">
                  {isHi ? 'इस वर्ष की कुल बचत' : 'Saved This Year'}
                </span>
                <span className="text-2xl sm:text-[1.7rem] font-bold font-serif text-slate-950 tracking-tight leading-tight mt-0.5 tabular-nums">
                  ₹{ytdCr} Cr
                </span>
                <span className="mt-1 px-2.5 py-0.5 rounded-full bg-sky-50 border border-sky-200/70 text-[10px] font-mono font-semibold text-sky-800 tabular-nums">
                  ₹{ytdExactFormatted}
                </span>
              </DialRingSvg>
            }
          />

          {/* DIAL 3: Cumulative Lifetime Savings with Permanent Hourly Addition */}
          <SavingsDialCard
            badgeIcon={ShieldCheck}
            badgeText={isHi ? 'लाइफटाइम संचयी बचत' : 'Lifetime Total Impact'}
            badgeTone="text-emerald-800 bg-emerald-50 border-emerald-200/80"
            title={
              isHi
                ? `अब तक ₹${lifetimeCr} करोड़ लाइफटाइम बचत`
                : `₹${lifetimeCr} Cr Saved in Lifetime`
            }
            subtitle={
              isHi
                ? `1,270+ मरीज लाभान्वित • +₹${hourlyFormatted}/घंटा`
                : `1,270+ Patients Protected • +₹${hourlyFormatted}/hour`
            }
            dial={
              <DialRingSvg
                gradientId="lifetimeGrad"
                gradientFrom="#059669"
                gradientMid="#0d9488"
                gradientTo="#d97706"
                tickCount={24}
                tickHighlightEvery={6}
                progress={1}
                showOuterHalo={true}
                animateOnMount={true}
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                  {isHi ? 'लाइफटाइम कुल बचत' : 'Saved in Lifetime'}
                </span>
                <span className="text-2xl sm:text-[1.7rem] font-bold font-serif text-slate-950 tracking-tight leading-tight mt-0.5 tabular-nums">
                  ₹{lifetimeCr} Cr
                </span>
                <span className="mt-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200/70 text-[10px] font-mono font-semibold text-emerald-800 tabular-nums">
                  ₹{lifetimeExactFormatted}
                </span>
              </DialRingSvg>
            }
          />
        </div>
      </div>
    </section>
  );
};
