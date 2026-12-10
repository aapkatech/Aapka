import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { StoreBadgeIcon } from './StoreBadgeIcon';
import {
  APP_STORE_URL,
  PLAY_STORE_URL,
  getDevicePlatform,
  handleAppDownloadClick,
  type AppPlatform
} from '../utils/appDownload';

interface AppDownloadButtonProps {
  label?: string;
  variant?: 'hero' | 'footer';
  onMenuOpen?: () => void;
}

const STORE_OPTIONS: Array<{
  platform: 'ios' | 'android';
  label: string;
  storeName: string;
  href: string;
  iconWrapperClass: string;
  titleHoverClass: string;
  rowHoverClass: string;
}> = [
  {
    platform: 'ios',
    label: 'Download for iOS',
    storeName: 'Apple App Store',
    href: APP_STORE_URL,
    iconWrapperClass: 'bg-slate-900 text-white border-slate-800',
    titleHoverClass: 'group-hover/store:text-sky-800',
    rowHoverClass: 'hover:bg-sky-50/80'
  },
  {
    platform: 'android',
    label: 'Download for Android',
    storeName: 'Google Play Store',
    href: PLAY_STORE_URL,
    iconWrapperClass: 'bg-emerald-50 text-emerald-600 border-emerald-200/70',
    titleHoverClass: 'group-hover/store:text-emerald-700',
    rowHoverClass: 'hover:bg-emerald-50/70'
  }
];

/**
 * OS-aware app download control:
 * - iOS phones/iPads show Apple App Store badge and link directly to the App Store.
 * - Android devices show Google Play badge and link directly to Google Play.
 * - Desktop/laptop shows a chooser offering Download for iOS and Download for Android.
 */
export const AppDownloadButton: React.FC<AppDownloadButtonProps> = ({
  label = 'Download the App',
  variant = 'hero',
  onMenuOpen
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [forcedDesktopChooser, setForcedDesktopChooser] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const detectedPlatform: AppPlatform = forcedDesktopChooser ? 'desktop' : getDevicePlatform();

  useEffect(() => {
    if (!menuOpen) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [menuOpen]);

  const toggleMenu = (nextOpen: boolean) => {
    setMenuOpen(nextOpen);
    if (nextOpen && onMenuOpen) {
      onMenuOpen();
    }
  };

  // Direct mobile store link when on iOS or Android
  if (detectedPlatform !== 'desktop') {
    const directUrl = detectedPlatform === 'ios' ? APP_STORE_URL : PLAY_STORE_URL;
    const isHero = variant === 'hero';
    const mobileFooterLabel =
      detectedPlatform === 'ios' ? 'App Store • Download App' : 'Google Play • Download App';

    return (
      <a
        href={directUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) =>
          handleAppDownloadClick(e, directUrl, () => {
            setForcedDesktopChooser(true);
            toggleMenu(true);
          })
        }
        className={
          isHero
            ? 'inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-950 hover:bg-slate-800 text-white font-medium text-xs sm:text-sm tracking-tight shadow-xs hover:shadow transition-all group'
            : 'inline-flex items-center gap-2 text-xs font-medium text-slate-800 hover:text-teal-700 transition-colors'
        }
      >
        <StoreBadgeIcon
          platform={detectedPlatform}
          className={
            isHero
              ? 'w-4 h-4 fill-current text-teal-400 group-hover:scale-110 transition-transform shrink-0'
              : 'w-3.5 h-3.5 fill-current text-teal-600 shrink-0'
          }
        />
        <span>{isHero ? label : mobileFooterLabel}</span>
      </a>
    );
  }

  // Desktop / Laptop interactive platform chooser (Download for iOS vs Download for Android)
  const isHero = variant === 'hero';

  return (
    <div
      ref={containerRef}
      className="relative inline-block"
      onMouseEnter={() => toggleMenu(true)}
      onMouseLeave={() => toggleMenu(false)}
    >
      <button
        type="button"
        onClick={() => toggleMenu(!menuOpen)}
        aria-expanded={menuOpen}
        aria-haspopup="true"
        className={
          isHero
            ? 'inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-950 hover:bg-slate-800 text-white font-medium text-xs sm:text-sm tracking-tight shadow-xs hover:shadow transition-all group cursor-pointer'
            : 'inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-sky-50 border border-slate-200 hover:border-sky-200 text-xs font-medium text-slate-800 hover:text-sky-900 transition-colors cursor-pointer'
        }
      >
        <StoreBadgeIcon
          platform="desktop"
          className={
            isHero
              ? 'w-4 h-4 text-teal-400 group-hover:scale-105 transition-transform shrink-0'
              : 'w-3.5 h-3.5 text-teal-600 shrink-0'
          }
        />
        <span>{label}</span>
        {isHero ? (
          <ChevronDown
            className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
              menuOpen ? 'rotate-180 text-teal-400' : ''
            }`}
          />
        ) : (
          <ChevronUp
            className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-200 ${
              menuOpen ? '' : 'rotate-180'
            }`}
          />
        )}
      </button>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: isHero ? -4 : 4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: isHero ? -4 : 4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className={
              isHero
                ? 'absolute left-0 top-full pt-2 z-50'
                : 'absolute left-0 bottom-full pb-2 z-50'
            }
          >
            <div className="relative w-64 bg-white rounded-2xl shadow-xl shadow-slate-900/15 border border-slate-200/90 p-2 space-y-1">
              <div
                className={
                  isHero
                    ? 'hidden sm:block absolute left-6 -top-1.5 w-3 h-3 bg-white border-l border-t border-slate-200/90 rotate-45'
                    : 'hidden sm:block absolute left-6 -bottom-1.5 w-3 h-3 bg-white border-r border-b border-slate-200/90 rotate-45'
                }
              />

              {STORE_OPTIONS.map((opt) => (
                <a
                  key={opt.platform}
                  href={opt.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center gap-3 p-2.5 rounded-xl transition-colors group/store ${opt.rowHoverClass}`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border group-hover/store:scale-105 transition-transform shadow-2xs ${opt.iconWrapperClass}`}
                  >
                    <StoreBadgeIcon platform={opt.platform} className="w-4 h-4 fill-current" />
                  </div>
                  <div className="text-left min-w-0">
                    <span
                      className={`text-xs font-semibold text-slate-900 block transition-colors ${opt.titleHoverClass}`}
                    >
                      {opt.label}
                    </span>
                    <span className="text-[11px] text-slate-500 font-medium block">
                      {opt.storeName}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
