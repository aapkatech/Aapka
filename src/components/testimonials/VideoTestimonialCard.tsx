import React, { useRef, useState, useEffect } from 'react';
import { Play, AlertCircle } from 'lucide-react';
import type { VideoTestimonial } from './testimonialsData';
import type { Language } from '../../i18n/translations';

interface VideoTestimonialCardProps {
  testimonial: VideoTestimonial;
  lang?: Language;
  activeVideoId: string | null;
  onPlayStateChange: (id: string, isPlaying: boolean) => void;
}

export const VideoTestimonialCard: React.FC<VideoTestimonialCardProps> = ({
  testimonial,
  lang = 'en',
  activeVideoId,
  onPlayStateChange,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  // If another video becomes active, pause this video's playback
  const isCurrentActive = activeVideoId === testimonial.id;
  useEffect(() => {
    if (!isCurrentActive && videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
  }, [isCurrentActive]);

  const togglePlay = () => {
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.muted = false;
      setHasStarted(true);
      videoRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          onPlayStateChange(testimonial.id, true);
        })
        .catch(() => {
          setHasError(true);
        });
    }
  };

  const handleNativePlay = () => {
    setIsPlaying(true);
    setHasStarted(true);
    onPlayStateChange(testimonial.id, true);
  };

  const handleNativePause = () => {
    setIsPlaying(false);
    onPlayStateChange(testimonial.id, false);
  };

  const handleVideoEnded = () => {
    setIsPlaying(false);
    onPlayStateChange(testimonial.id, false);
  };

  return (
    <article className="group bg-white/95 backdrop-blur-md rounded-3xl border border-sky-100 shadow-[0_4px_20px_-4px_rgba(2,132,199,0.06)] hover:shadow-xl hover:border-sky-300/80 transition-all duration-300 overflow-hidden relative">
      {/* Precision Beveled Aura Top Rim Gradient */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 z-20 pointer-events-none" />

      {/* Native HTML5 Video Container (Video Only, No Bottom Descriptions) */}
      <div className="relative aspect-[4/5] sm:aspect-[3/4] max-h-[460px] w-full bg-slate-950 overflow-hidden flex items-center justify-center">
        <video
          ref={videoRef}
          src={testimonial.videoSrc}
          poster={testimonial.posterSrc}
          preload="metadata"
          playsInline
          controls={hasStarted}
          onPlay={handleNativePlay}
          onPause={handleNativePause}
          onEnded={handleVideoEnded}
          onError={() => setHasError(true)}
          className="w-full h-full object-contain bg-black"
        >
          {testimonial.captions?.map((cap, idx) => (
            <track
              key={idx}
              kind="subtitles"
              src={cap.src}
              srcLang={cap.srclang}
              label={cap.label}
              default={cap.default || (cap.srclang === lang)}
            />
          ))}
          Your browser does not support the native HTML5 video element.
        </video>

        {/* Centered Play Overlay (Shown before first play) */}
        {!hasStarted && !hasError && (
          <div
            onClick={togglePlay}
            className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/15 to-slate-950/30 flex items-center justify-center p-5 cursor-pointer z-10"
            role="button"
            tabIndex={0}
            aria-label={`Play testimonial video of ${testimonial.name}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                togglePlay();
              }
            }}
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-teal-600/90 text-white flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:bg-teal-500 transition-all duration-300 border-2 border-white/80 ring-4 ring-teal-500/20">
              <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-current ml-1" />
            </div>
          </div>
        )}

        {/* Video Error Fallback */}
        {hasError && (
          <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center text-white z-30 space-y-2">
            <AlertCircle className="w-8 h-8 text-amber-400" />
            <p className="text-xs font-semibold text-slate-200">
              {lang === 'hi' ? 'वीडियो फ़ाइल लोड नहीं हो सकी' : 'Video Loading Error'}
            </p>
          </div>
        )}
      </div>
    </article>
  );
};
