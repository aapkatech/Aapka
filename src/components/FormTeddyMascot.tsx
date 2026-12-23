import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface FormTeddyMascotProps {
  /** Animates faster / perks up while the user is typing in the form */
  isActive?: boolean;
  /** Celebratory bounce after the form is submitted */
  isSubmitted?: boolean;
  /** Optional class override for positioning atop a card ledge */
  className?: string;
}

export const FormTeddyMascot: React.FC<FormTeddyMascotProps> = ({
  isActive = false,
  isSubmitted = false,
  className = '-top-20 sm:-top-24 right-5 sm:right-8',
}) => {
  const [hopCount, setHopCount] = useState(0);

  const statusText = isSubmitted
    ? 'Request received!'
    : isActive
      ? 'Taking your details...'
      : 'Need help? Fill below!';

  return (
    <div
      className={`pointer-events-none absolute z-30 flex flex-col items-center select-none ${className}`}
      aria-hidden="true"
    >
      {/* Subtle Speech Pill */}
      <motion.div
        animate={{
          y: isActive ? [-2, 1, -2] : [0, -2, 0],
          scale: isSubmitted ? [1, 1.06, 1] : 1,
        }}
        transition={{
          duration: isActive ? 1.8 : 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="mb-1 px-2.5 py-0.5 rounded-full bg-white/95 backdrop-blur-sm border border-sky-200 shadow-sm text-[10px] font-bold tracking-tight text-sky-900 whitespace-nowrap"
      >
        {statusText}
      </motion.div>

      {/* Seated Animated Doctor Teddy */}
      <motion.button
        type="button"
        tabIndex={-1}
        onClick={() => setHopCount((c) => c + 1)}
        key={hopCount > 0 ? `hop-${hopCount}` : 'idle'}
        className="pointer-events-auto relative cursor-pointer focus:outline-none group"
        initial={hopCount > 0 ? { y: -18, rotate: -6, scale: 1.08 } : false}
        animate={
          isSubmitted
            ? {
                y: [0, -14, -2, -10, 0],
                rotate: [-4, 5, -5, 4, -4],
                scale: [1, 1.05, 1],
              }
            : isActive
              ? {
                  y: [0, -7, -1, -5, 0],
                  rotate: [-4, 4, -3, 3, -4],
                  scale: [1, 1.025, 1],
                }
              : {
                  y: [0, -5, 0],
                  rotate: [-2.2, 2.2, -2.2],
                  scale: [1, 1.015, 1],
                }
        }
        transition={{
          duration: isSubmitted ? 1.5 : isActive ? 1.9 : 3.4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        whileHover={{ scale: 1.07, rotate: 4, y: -6 }}
        whileTap={{ scale: 0.94, y: 2 }}
        title="Aapka Care Teddy"
      >
        {/* Subtle sitting shadow on the form ledge */}
        <motion.div
          animate={{
            scaleX: isActive ? [0.95, 0.85, 0.95] : [1, 0.9, 1],
            opacity: isActive ? [0.22, 0.14, 0.22] : [0.26, 0.18, 0.26],
          }}
          transition={{
            duration: isActive ? 1.9 : 3.4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute bottom-1 left-1/2 -translate-x-1/2 w-20 sm:w-24 h-3 rounded-full bg-sky-950/35 blur-[3px]"
        />

        <picture>
          <source srcSet="/aapka-teddy-sitting.webp" type="image/webp" />
          <img
            src="/aapka-teddy-sitting.png"
            alt="Aapka Doctor Teddy Mascot"
            draggable={false}
            className="relative w-24 h-24 sm:w-28 sm:h-28 object-contain drop-shadow-[0_10px_16px_rgba(2,132,199,0.2)]"
          />
        </picture>
      </motion.button>
    </div>
  );
};
