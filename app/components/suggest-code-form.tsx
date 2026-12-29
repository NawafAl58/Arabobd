"use client";

import { useState, type FormEvent } from "react";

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
    copied ? resolve() : reject(new Error("تعذر نسخ الاقتراح."));
  });
}

export function SuggestCodeForm({ knownCodes, contactEmail }: { knownCodes: string[]; contactEmail?: string }) {
  const [code, setCode] = useState("");
  const [car, setCar] = useState("");
  const [notes, setNotes] = useState("");
  const [feedback, setFeedback] = useState("");
  const normalizedCode = code.trim().toUpperCase();
  const alreadyExists = knownCodes.some((item) => item.toUpperCase() === normalizedCode);
  const validCode = /^[PCBU][0-9A-F]{4}$/.test(normalizedCode);
  const request = `اقتراح كود عطل غير موجود\nالكود: ${normalizedCode}\nالسيارة: ${car.trim() || "غير محددة"}\nملاحظات: ${notes.trim() || "لا توجد"}\n`;
  const mailto = contactEmail
    ? `mailto:${contactEmail}?subject=${encodeURIComponent(`اقتراح كود OBD2: ${normalizedCode}`)}&body=${encodeURIComponent(request)}`
    : "";

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validCode || alreadyExists) return;
    try {
      await copyText(request);
      setFeedback(contactEmail ? "تم نسخ الاقتراح. يمكنك إرساله عبر البريد أدناه." : "تم نسخ الاقتراح. الصقه في رسالة واتساب أو بريد إلكتروني لإرساله.");
    } catch {
      setFeedback("تعذر النسخ تلقائيًا. حدّد نص الاقتراح أدناه وانسخه.");
    }
  };

  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-7">
      <h2 className="text-xl font-bold text-stone-900">اقتراح كود غير موجود</h2>
      <p className="mt-2 text-sm leading-7 text-stone-600">أدخل الكود وتفاصيل اختيارية. سنجهز رسالة يمكنك نسخها وإرسالها دون الحاجة إلى إنشاء حساب.</p>
      <form className="mt-5 space-y-4" onSubmit={submit}>
        <div>
          <label htmlFor="suggested-code" className="text-sm font-semibold text-stone-700">كود العطل</label>
          <input id="suggested-code" required value={code} onChange={(event) => setCode(event.target.value.toUpperCase())} placeholder="مثال: P1614" maxLength={5} pattern="[PCBU][0-9A-Fa-f]{4}" className="mt-1 h-12 w-full rounded-xl border border-stone-200 px-4 font-mono uppercase outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10" dir="ltr" />
          {normalizedCode && (!validCode || alreadyExists) && <p className="mt-1 text-xs text-rose-700">{alreadyExists ? "هذا الكود موجود بالفعل في الدليل." : "أدخل كود OBD صالحًا من 5 خانات، مثل P1614."}</p>}
        </div>
        <div>
          <label htmlFor="suggested-car" className="text-sm font-semibold text-stone-700">الشركة والطراز (اختياري)</label>
          <input id="suggested-car" value={car} onChange={(event) => setCar(event.target.value)} placeholder="مثال: تويوتا كامري 2018" className="mt-1 h-12 w-full rounded-xl border border-stone-200 px-4 outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10" />
        </div>
        <div>
          <label htmlFor="suggested-notes" className="text-sm font-semibold text-stone-700">ملاحظات (اختياري)</label>
          <textarea id="suggested-notes" value={notes} onChange={(event) => setNotes(event.target.value)} rows={3} className="mt-1 w-full rounded-xl border border-stone-200 p-4 outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10" />
        </div>
        <button type="submit" disabled={!validCode || alreadyExists} className="rounded-full bg-amber-500 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:bg-stone-300">
          إرسال الاقتراح
        </button>
      </form>
      {validCode && !alreadyExists && (
        <div className="mt-4 space-y-3">
          <p role="status" aria-live="polite" className="text-sm text-amber-700">{feedback}</p>
          <label htmlFor="suggestion-preview" className="text-xs font-semibold text-stone-500">نص الاقتراح الجاهز</label>
          <textarea id="suggestion-preview" readOnly value={request} rows={5} className="w-full rounded-xl border border-stone-200 bg-stone-50 p-3 text-sm leading-6 text-stone-700" />
          {contactEmail && <a href={mailto} className="inline-flex rounded-full border border-stone-200 px-4 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-50">فتح رسالة بريد جاهزة</a>}
        </div>
      )}
    </section>
  );
}
