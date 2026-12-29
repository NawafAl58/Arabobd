"use client";

import { useEffect, useState } from "react";
import { SITE_URL } from "@/lib/site";
import type { OBDCode, Severity } from "@/lib/obd";

const severityLabels: Record<Severity, string> = {
  low: "منخفضة",
  medium: "متوسطة",
  high: "عالية",
};

function copyText(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text);
  return new Promise((resolve, reject) => {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand("copy");
    textarea.remove();
    copied ? resolve() : reject(new Error("تعذر نسخ النص إلى الحافظة."));
  });
}

export function ShareCodeActions({ code }: { code: OBDCode }) {
  const [feedback, setFeedback] = useState("");
  const [pageUrl, setPageUrl] = useState("");

  useEffect(() => {
    setPageUrl(new URL(window.location.pathname, SITE_URL).href);
  }, []);

  const getSummary = () => {
    return `كود ${code.code}: ${code.titleAr}\nدرجة الخطورة: ${severityLabels[code.severity]}\nتنبيه القيادة: ${code.canDrive}\nاقرأ المزيد: ${pageUrl}`;
  };

  const handleCopy = async () => {
    try {
      await copyText(getSummary());
      setFeedback("تم النسخ");
    } catch {
      setFeedback("تعذر النسخ. يمكنك استخدام أزرار المشاركة.");
    }
    window.setTimeout(() => setFeedback(""), 3000);
  };

  const shareUrl = "https://wa.me/?text=" + encodeURIComponent(getSummary());
  const shareX = "https://twitter.com/intent/tweet?text=" + encodeURIComponent(getSummary()) + "&url=" + encodeURIComponent(pageUrl);

  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6" aria-label="مشاركة الكود">
      <h2 className="font-bold text-stone-900">شارك معلومات الكود</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={handleCopy} className="rounded-full bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-amber-400">
          نسخ الملخص
        </button>
        <a href={shareUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-stone-100 px-4 py-2 text-sm font-semibold text-stone-800 ring-1 ring-stone-200 hover:bg-stone-200">
          مشاركة واتساب
        </a>
        <a href={shareX} target="_blank" rel="noopener noreferrer" className="rounded-full bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-900 ring-1 ring-sky-200 hover:bg-sky-100">
          مشاركة X
        </a>
      </div>
      <p className="mt-2 min-h-5 text-sm text-amber-700" role="status" aria-live="polite">{feedback}</p>
    </section>
  );
}
