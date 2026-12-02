'use client';
import { useEffect } from 'react';
import { initInstallListeners } from '@/lib/pwa';
import { BASE_PATH } from '@/lib/utils/assets';

/** Registers the service worker (production only) and starts listening for the install prompt. */
export function PwaRegister() {
  useEffect(() => {
    const stop = initInstallListeners();
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
      const register = () => { navigator.serviceWorker.register(`${BASE_PATH}/sw.js`, { scope: `${BASE_PATH}/` }).catch(() => { /* offline support is optional */ }); };
      if (document.readyState === 'complete') register(); else window.addEventListener('load', register, { once: true });
    }
    return stop;
  }, []);
  return null;
}
