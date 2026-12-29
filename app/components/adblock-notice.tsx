"use client";

import { useEffect, useState } from "react";

const DISMISS_KEY = "obd-guide:adblock-dismissed-until";
const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;

export function AdblockNotice({ enabled }: { enabled: boolean }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    let dismissedUntil = 0;
    try {
      dismissedUntil = Number(window.localStorage.getItem(DISMISS_KEY)) || 0;
    } catch {
      dismissedUntil = 0;
    }
    if (dismissedUntil > Date.now()) return;

    const timer = window.setTimeout(() => {
      const bait = document.querySelector<HTMLElement>(".obd-adblock-bait");
      if (bait && (bait.offsetHeight === 0 || getComputedStyle(bait).display === "none")) {
        setVisible(true);
      }
    }, 900);

    return () => window.clearTimeout(timer);
  }, [enabled]);

  const dismiss = () => {
    try {
      window.localStorage.setItem(DISMISS_KEY, String(Date.now() + SEVEN_DAYS));
    } catch {
      // Dismiss for the current page view if storage is unavailable.
    }
    setVisible(false);
  };

  return (
    <>
      {enabled && <div className="obd-adblock-bait ad adsbox ad-unit" aria-hidden="true" />}
      {visible && (
        <aside className="no-print fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-2xl border border-amber-300 bg-white p-4 text-stone-800 shadow-xl sm:inset-x-auto sm:left-4 sm:right-4" role="status" aria-live="polite">
          <p className="text-sm leading-7">
            نحافظ على هذا الدليل مجانياً ومحدّثاً للجميع. إذا استفدت من الشرح، نقدر لك إيقاف مانع الإعلانات لهذا الموقع لدعم استمراريته.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => window.location.reload()} className="rounded-full bg-amber-500 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-amber-400">
              أعد التحميل
            </button>
            <button type="button" onClick={dismiss} className="rounded-full border border-stone-300 px-4 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-50">
              متابعة بدون إيقاف
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
