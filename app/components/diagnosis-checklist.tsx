"use client";

import { useEffect, useState } from "react";

function getStorageKey(code: string) {
  return `obd-guide:checklist:${code.toUpperCase()}`;
}

export function DiagnosisChecklist({ code, steps }: { code: string; steps: string[] }) {
  const [checked, setChecked] = useState<number[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let initial: number[] = [];
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(getStorageKey(code)) ?? "[]");
      if (Array.isArray(stored)) {
        initial = stored.filter((index): index is number =>
          Number.isInteger(index) && index >= 0 && index < steps.length,
        );
      }
    } catch {
      initial = [];
    }
    setChecked(initial);
    setReady(true);
  }, [code, steps.length]);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(getStorageKey(code), JSON.stringify(checked));
    } catch {
      // Checklist interactions remain available for the current visit.
    }
  }, [checked, code, ready]);

  const toggle = (index: number) => {
    setChecked((current) =>
      current.includes(index) ? current.filter((item) => item !== index) : [...current, index],
    );
  };

  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-7">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-stone-900">قائمة فحص قبل زيارة الفني</h2>
          <p className="mt-1 text-sm text-stone-500">ضع علامة على الخطوات التي تحققت منها؛ تحفظ العلامات على هذا الجهاز.</p>
        </div>
        <span className="text-xs font-semibold text-stone-500">{checked.length} من {steps.length} مكتمل</span>
      </div>
      <ul className="mt-5 space-y-3">
        {steps.map((step, index) => (
          <li key={`${index}-${step}`}>
            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-stone-100 p-3 transition hover:border-amber-200 hover:bg-amber-50/40">
              <input type="checkbox" checked={checked.includes(index)} onChange={() => toggle(index)} className="mt-1 size-4 shrink-0 accent-amber-500" />
              <span className={`text-sm leading-7 ${checked.includes(index) ? "text-stone-400 line-through" : "text-stone-700"}`}>{step}</span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}
