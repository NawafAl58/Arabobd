"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { OBDCode, Severity } from "@/lib/obd";

const severityText: Record<Severity, string> = { low: "منخفضة", medium: "متوسطة", high: "عالية" };
const severityColor: Record<Severity, string> = {
  low: "bg-emerald-50 text-emerald-800",
  medium: "bg-amber-50 text-amber-800",
  high: "bg-rose-50 text-rose-800",
};

function normalizePhrase(value: string) {
  return value.toLocaleLowerCase("ar").replace(/[ًٌٍَُِّْـ]/g, "").replace(/[^\p{L}\p{N}\s]/gu, "").replace(/\s+/g, " ").trim();
}

const stopWords = new Set(["من", "في", "أو", "على", "عند", "مع", "إلى", "عن", "بعد", "قبل", "بين", "فيها", "بشكل", "أحياناً"]);

function meaningfulWords(value: string) {
  return normalizePhrase(value)
    .split(" ")
    .map((word) => word.startsWith("ال") && word.length > 4 ? word.slice(2) : word)
    .filter((word) => word.length > 1 && !stopWords.has(word));
}

function commonPhrases(left: string[], right: string[]) {
  const rightNormalized = right.map((phrase) => ({
    phrase,
    normalized: normalizePhrase(phrase),
    words: new Set(meaningfulWords(phrase)),
  }));
  const result: string[] = [];

  for (const phrase of left) {
    const normalized = normalizePhrase(phrase);
    const words = new Set(meaningfulWords(phrase));
    const match = rightNormalized.find((candidate) => {
      if (candidate.normalized === normalized) return true;
      const overlap = [...words].filter((word) => candidate.words.has(word));
      return overlap.length >= 2 && overlap.length / Math.min(words.size, candidate.words.size) >= 0.5;
    });

    if (!match) continue;
    if (match.normalized === normalized) {
      result.push(phrase);
      continue;
    }

    const shared = [...words].filter((word) => match.words.has(word));
    result.push(`مصطلحات مشتركة: ${shared.join("، ")}`);
  }

  return [...new Set(result)];
}

function CodePicker({ id, label, codes, value, onChange }: { id: string; label: string; codes: OBDCode[]; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block text-sm font-semibold text-stone-700">
      {label}
      <input
        list={`${id}-code-options`}
        value={value}
        onChange={(event) => onChange(event.target.value.toUpperCase())}
        placeholder="ابحث برقم الكود أو عنوانه"
        className="mt-2 h-12 w-full rounded-xl border border-stone-200 bg-white px-4 font-normal text-stone-900 outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10"
        dir="auto"
      />
      <datalist id={`${id}-code-options`}>
        {codes.map((code) => <option key={code.code} value={code.code}>{code.titleAr}</option>)}
      </datalist>
    </label>
  );
}

function ComparisonCard({ code }: { code: OBDCode }) {
  return (
    <article className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href={`/code/${encodeURIComponent(code.code)}`} className="font-mono text-lg font-bold text-amber-700 hover:underline" dir="ltr">{code.code}</Link>
        <span className={`rounded-full px-3 py-1 text-sm font-semibold ${severityColor[code.severity]}`}>خطورة {severityText[code.severity]}</span>
      </div>
      <h2 className="mt-4 text-xl font-bold text-stone-900">{code.titleAr}</h2>
      <p className="mt-1 text-sm text-stone-500" dir="ltr">{code.titleEn}</p>
      <dl className="mt-5 space-y-3 text-sm">
        <div><dt className="font-semibold text-stone-500">القسم</dt><dd className="mt-1 text-stone-800">{code.category}</dd></div>
        <div><dt className="font-semibold text-stone-500">الشركة</dt><dd className="mt-1 text-stone-800">{code.brand}</dd></div>
        <div><dt className="font-semibold text-stone-500">القيادة</dt><dd className="mt-1 leading-7 text-stone-800">{code.canDrive}</dd></div>
      </dl>
    </article>
  );
}

export function CodeComparison({ codes, initialA = "", initialB = "" }: { codes: OBDCode[]; initialA?: string; initialB?: string }) {
  const [aValue, setAValue] = useState(initialA.toUpperCase());
  const [bValue, setBValue] = useState(initialB.toUpperCase());
  const codeMap = useMemo(() => new Map(codes.map((code) => [code.code.toUpperCase(), code])), [codes]);
  const a = codeMap.get(aValue.trim());
  const b = codeMap.get(bValue.trim());
  const sharedSymptoms = a && b ? commonPhrases(a.symptoms, b.symptoms) : [];
  const sharedCauses = a && b ? commonPhrases(a.causes, b.causes) : [];

  return (
    <div>
      <div className="grid gap-4 rounded-2xl border border-stone-200 bg-white p-5 sm:grid-cols-2 sm:p-6">
        <CodePicker id="code-a" label="الكود الأول" codes={codes} value={aValue} onChange={setAValue} />
        <CodePicker id="code-b" label="الكود الثاني" codes={codes} value={bValue} onChange={setBValue} />
      </div>
      {(aValue && !a || bValue && !b) && <p className="mt-3 text-sm text-rose-700" role="status">اختر كودًا موجودًا في الدليل من القائمة.</p>}
      {a && b && (
        <div className="mt-6 space-y-5">
          <div className="grid gap-4 md:grid-cols-2">
            <ComparisonCard code={a} />
            <ComparisonCard code={b} />
          </div>
          <section className="grid gap-4 md:grid-cols-2">
            {[
              { title: "الأعراض المشتركة", items: sharedSymptoms },
              { title: "الأسباب المشتركة", items: sharedCauses },
            ].map(({ title, items }) => (
              <div key={title} className="rounded-2xl border border-stone-200 bg-stone-50 p-5">
                <h2 className="font-bold text-stone-900">{title}</h2>
                {items.length > 0
                  ? <ul className="mt-3 list-disc space-y-2 pr-5 text-sm leading-7 text-stone-700">{items.map((item) => <li key={item}>{item}</li>)}</ul>
                  : <p className="mt-3 text-sm leading-7 text-stone-600">لا توجد عبارات مشتركة حرفيًا في البيانات المتاحة؛ وقد تظل للأكواد أسباب أو أعراض متقاربة بصياغات مختلفة.</p>}
              </div>
            ))}
          </section>
        </div>
      )}
    </div>
  );
}
