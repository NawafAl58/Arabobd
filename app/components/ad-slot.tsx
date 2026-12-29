"use client";

import { useEffect } from "react";
import { ADSENSE_CLIENT_ID } from "@/lib/affiliates";

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, never>>;
  }
}

export function AdSlot({ slotId = "", label = "مساحة إعلانية" }: { slotId?: string; label?: string }) {
  useEffect(() => {
    if (!ADSENSE_CLIENT_ID || !slotId) return;
    window.adsbygoogle = window.adsbygoogle || [];
    window.adsbygoogle.push({});
  }, [slotId]);

  if (ADSENSE_CLIENT_ID) {
    return (
      <div className="ad-slot my-6 min-h-24 overflow-hidden rounded-2xl border border-stone-200 bg-white/70 p-2 text-center" aria-label={label}>
        <ins
          className="adsbygoogle block min-h-20 w-full"
          style={{ display: "block", minHeight: "80px" }}
          data-ad-client={ADSENSE_CLIENT_ID}
          data-ad-slot={slotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    );
  }

  return (
    <div className="ad-slot my-5 flex min-h-16 items-center justify-center rounded-xl border border-dashed border-stone-200 bg-stone-50/70 px-4 py-3 text-center text-xs text-stone-500" aria-label={label}>
      مساحة إعلانية اختيارية
    </div>
  );
}
