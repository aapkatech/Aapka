import React, { useState } from 'react';
import { videoTestimonialsData } from './testimonialsData';
import { VideoTestimonialCard } from './VideoTestimonialCard';
import type { Language } from '../../i18n/translations';

interface VideoTestimonialsProps {
  lang?: Language;
  onOpenBooking?: (service?: string) => void;
}

export const VideoTestimonials: React.FC<VideoTestimonialsProps> = ({ 
  lang = 'en',
}) => {
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  const handlePlayStateChange = (id: string, isPlaying: boolean) => {
    if (isPlaying) {
      setActiveVideoId(id);
    } else if (activeVideoId === id) {
      setActiveVideoId(null);
    }
  };

  const heading = lang === 'hi'
    ? 'मरीजों के वीडियो अनुभव'
    : 'Patient Video Testimonials';

  return (
    <section id="video-testimonials" className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-5">
      {/* Section Header */}
      <div className="space-y-1">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700">
          <span>Verified Stories</span>
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900 leading-[1.18]">
          {heading}
        </h2>
      </div>

      {/* 4 Native Video Cards Grid (Videos Only, No Descriptions) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
        {videoTestimonialsData.map((item) => (
          <VideoTestimonialCard
            key={item.id}
            testimonial={item}
            lang={lang}
            activeVideoId={activeVideoId}
            onPlayStateChange={handlePlayStateChange}
          />
        ))}
      </div>
    </section>
  );
};
