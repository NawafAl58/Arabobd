"use client";

export function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="rounded-full border border-white/25 px-4 py-2 text-sm font-semibold text-white transition hover:border-amber-300 hover:bg-amber-400 hover:text-slate-950">
      حفظ / طباعة PDF
    </button>
  );
}
