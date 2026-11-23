import {useCallback, useEffect, useState} from 'react';

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{outcome: 'accepted' | 'dismissed'; platform: string}>;
}

declare global {
  interface Window {
    __sspotDeferredPrompt?: BeforeInstallPromptEvent | null;
    __sspotAppInstalled?: boolean;
  }
}

export type InstallResult = 'accepted' | 'dismissed' | 'unavailable';

function checkIsStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.__sspotAppInstalled) return true;

  const standaloneMedia =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: minimal-ui)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches;

  const safariStandalone =
    (window.navigator as unknown as {standalone?: boolean}).standalone === true;

  const androidTwa =
    typeof document !== 'undefined' && document.referrer.startsWith('android-app://');

  return standaloneMedia || safariStandalone || androidTwa;
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(() =>
    typeof window !== 'undefined' ? (window.__sspotDeferredPrompt ?? null) : null
  );
  const [isInstalled, setIsInstalled] = useState<boolean>(() => checkIsStandalone());
  const [isIOS] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const ua = window.navigator.userAgent.toLowerCase();
    return /iphone|ipad|ipod/.test(ua) || (ua.includes('mac') && 'ontouchend' in document);
  });

  useEffect(() => {
    const syncState = () => {
      setIsInstalled(checkIsStandalone());
      setDeferredPrompt(window.__sspotDeferredPrompt ?? null);
    };

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      const promptEvent = e as BeforeInstallPromptEvent;
      window.__sspotAppInstalled = false;
      window.__sspotDeferredPrompt = promptEvent;
      setIsInstalled(false);
      setDeferredPrompt(promptEvent);
    };

    const handleAppInstalled = () => {
      window.__sspotAppInstalled = true;
      window.__sspotDeferredPrompt = null;
      setIsInstalled(true);
      setDeferredPrompt(null);
      window.dispatchEvent(new Event('sspot-pwa-state'));
    };

    const mediaQuery = window.matchMedia('(display-mode: standalone)');
    const handleDisplayModeChange = () => {
      if (checkIsStandalone()) {
        window.__sspotAppInstalled = true;
        window.__sspotDeferredPrompt = null;
        setIsInstalled(true);
        setDeferredPrompt(null);
      }
    };

    syncState();

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    window.addEventListener('sspot-pwa-state', syncState);
    mediaQuery.addEventListener('change', handleDisplayModeChange);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      window.removeEventListener('sspot-pwa-state', syncState);
      mediaQuery.removeEventListener('change', handleDisplayModeChange);
    };
  }, []);

  const install = useCallback(async (): Promise<InstallResult> => {
    const promptEvent = deferredPrompt ?? window.__sspotDeferredPrompt ?? null;
    if (!promptEvent) {
      return 'unavailable';
    }

    try {
      await promptEvent.prompt();
      const {outcome} = await promptEvent.userChoice;
      // Clear deferred prompt after single use per browser specification
      window.__sspotDeferredPrompt = null;
      setDeferredPrompt(null);

      if (outcome === 'accepted') {
        window.__sspotAppInstalled = true;
        setIsInstalled(true);
        window.dispatchEvent(new Event('sspot-pwa-state'));
        return 'accepted';
      }

      window.dispatchEvent(new Event('sspot-pwa-state'));
      return 'dismissed';
    } catch {
      window.__sspotDeferredPrompt = null;
      setDeferredPrompt(null);
      window.dispatchEvent(new Event('sspot-pwa-state'));
      return 'unavailable';
    }
  }, [deferredPrompt]);

  return {
    isInstallable: !!(deferredPrompt ?? (typeof window !== 'undefined' ? window.__sspotDeferredPrompt : null)),
    isInstalled,
    isIOS,
    install,
  };
}

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}
