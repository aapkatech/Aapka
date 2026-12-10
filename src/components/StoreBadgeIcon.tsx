import React from 'react';
import type { AppPlatform } from '../utils/appDownload';

interface StoreBadgeIconProps {
  isIOS?: boolean;
  platform?: AppPlatform;
  className?: string;
}

/** Renders Apple App Store mark (iOS), Google Play mark (Android), or device download mark (desktop). */
export const StoreBadgeIcon: React.FC<StoreBadgeIconProps> = ({
  isIOS,
  platform,
  className = 'w-4 h-4 fill-current',
}) => {
  const resolved: AppPlatform = platform ?? (isIOS ? 'ios' : 'android');

  if (resolved === 'ios') {
    return (
      <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.67-.81 1.12-1.94.99-3.08-.96.04-2.13.64-2.82 1.45-.61.71-1.15 1.86-1 2.98 1.07.08 2.16-.54 2.83-1.35Z" />
      </svg>
    );
  }

  if (resolved === 'android') {
    return (
      <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3.609 1.814L13.793 12 3.61 22.186c-.195-.195-.31-.476-.31-.786V2.6c0-.31.115-.591.31-.786zm11.238 11.24l2.585 2.586-11.45 6.47 8.865-9.056zm0-2.108L5.982 1.89l11.45 6.47-2.585 2.586zm1.485 1.054l3.52-1.987c.666-.376.666-.99 0-1.366l-3.52-1.987-2.109 2.109 2.109 2.231z" />
      </svg>
    );
  }

  return (
    <svg
      className={className.replace('fill-current', '')}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
      <path d="M12 18h.01" />
    </svg>
  );
};
