import type React from 'react';

export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.kapp.smartgram&pli=1';

export const APP_STORE_URL =
  'https://apps.apple.com/in/app/aapka/id6745569996';

export type AppPlatform = 'ios' | 'android' | 'desktop';

/** Detects whether the client device is iOS/iPadOS, Android, or desktop/laptop. */
export function getDevicePlatform(): AppPlatform {
  if (typeof navigator === 'undefined') return 'desktop';
  const ua = navigator.userAgent || '';
  const isIPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  if (/iPad|iPhone|iPod/.test(ua) || isIPadOS) {
    return 'ios';
  }
  if (/Android/i.test(ua)) {
    return 'android';
  }
  return 'desktop';
}

/** Detects whether the active client device is running iOS or iPadOS. */
export function isIOSDevice(): boolean {
  return getDevicePlatform() === 'ios';
}

/** Returns App Store URL for iOS/iPadOS devices and Google Play Store URL for Android. */
export function getAppStoreUrl(): string {
  return isIOSDevice() ? APP_STORE_URL : PLAY_STORE_URL;
}

/** Re-evaluates the target store URL at click time for mobile platform links. */
export function handleAppDownloadClick(
  e: React.MouseEvent<HTMLAnchorElement>,
  renderedUrl: string,
  onDesktopFallback?: () => void
): void {
  const livePlatform = getDevicePlatform();
  if (livePlatform === 'desktop' && onDesktopFallback) {
    e.preventDefault();
    onDesktopFallback();
    return;
  }
  const liveUrl = livePlatform === 'ios' ? APP_STORE_URL : PLAY_STORE_URL;
  if (liveUrl !== renderedUrl) {
    e.preventDefault();
    window.open(liveUrl, '_blank', 'noopener,noreferrer');
  }
}
