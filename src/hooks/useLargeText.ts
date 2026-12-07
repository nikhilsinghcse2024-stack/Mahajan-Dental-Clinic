import { useEffect, useState } from 'react';
import { trackEvent } from '../lib/analytics';

const STORAGE_KEY = 'mahajan_clinic_large_text';

export function useLargeText() {
  const [isLargeText, setIsLargeText] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.localStorage.getItem(STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isLargeText) {
      root.classList.add('large-text');
    } else {
      root.classList.remove('large-text');
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, String(isLargeText));
    } catch {
      // Ignore storage restrictions
    }
  }, [isLargeText]);

  const toggleLargeText = () => {
    setIsLargeText((prev) => {
      const next = !prev;
      trackEvent('large_text_toggle', { enabled: next });
      return next;
    });
  };

  return { isLargeText, toggleLargeText };
}
