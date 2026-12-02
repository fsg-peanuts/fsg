'use client';
import { Download } from 'lucide-react';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { canInstall, promptInstall, subscribeInstall } from '@/lib/pwa';

/** Appears only when the browser offers installation (or on iPhone, where it explains how). */
export function InstallAppButton() {
  const available = useSyncExternalStore(subscribeInstall, canInstall, () => false);
  const [ios, setIos] = useState(false);
  useEffect(() => {
    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const standalone = window.matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
    setIos(isIos && !standalone);
  }, []);

  if (available) {
    return (
      <button type="button" onClick={() => { void promptInstall(); }} className="inline-flex items-center gap-2 border border-butter px-4 py-2 text-sm font-semibold text-butter transition-colors hover:bg-butter hover:text-espresso">
        <Download aria-hidden className="h-4 w-4" />Install the Fauzey app
      </button>
    );
  }
  if (ios) return <p className="text-sm text-butter/90">To install on iPhone: tap Share, then “Add to Home Screen”.</p>;
  return null;
}
