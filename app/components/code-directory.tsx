"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { SavedCodeStrip } from "@/app/components/saved-code-strip";
import { AdSlot } from "@/app/components/ad-slot";
import { CodeCard } from "@/app/components/code-card";
import { PaginationBar } from "@/app/components/pagination-bar";
import { ADSENSE_SLOT_IDS } from "@/lib/affiliates";
import { CODES_PER_PAGE, useUrlPagination } from "@/hooks/useUrlPagination";
import { getCategoryDisplayName, getCategorySlug, type OBDCode, type Severity } from "@/lib/obd";

const severityLabels: Record<Severity, string> = {
  low: "منخفضة",
  medium: "متوسطة",
  high: "عالية",
};

const symptomChips = [
  { label: "تفتفة ورجة", terms: ["تفتفة", "رجة", "اهتزاز", "خلل إشعال", "خلل الاحتراق"] },
  { label: "صرفية بنزين", terms: ["صرفية البنزين", "صرفية الوقود", "استهلاك الوقود", "زيادة صرفية", "زيادة استهلاك"] },
  { label: "ضعف عزم", terms: ["ضعف عزم", "ضعف في عزم", "ضعف العزم", "تأخر في استجابة"] },
  { label: "لمبة المكينة", terms: ["لمبة المكينة", "لمبة المحرك", "check engine", "إضاءة لمبة"] },
  { label: "حرارة / مراوح", terms: ["ارتفاع حرارة", "حرارة المحرك", "المراوح", "مروحة التبريد"] },
  { label: "نتعة أو مشكلة قير", terms: ["نتعة", "القير", "ناقل الحركة", "تبديل السرعات"] },
  { label: "صعوبة تشغيل", terms: ["صعوبة تشغيل", "صعوبة في التشغيل", "تأخر تشغيل", "لا تعمل إطلاقاً", "لا يعمل"] },
  { label: "تسريب / رائحة بنزين", terms: ["تسريب", "رائحة بنزين", "أبخرة البنزين", "تسرب الوقود"] },
];

const searchShortcuts = ["تفتفة", "دبة التلوث", "حساس الأكسجين", "صرفية بنزين", "EVAP", "القير"];

type Props = {
  codes: OBDCode[];
  categories: string[];
};

export function CodeDirectory({ codes, categories }: Props) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("الكل");
  const [brand, setBrand] = useState("الكل");
  const [severity, setSeverity] = useState<Severity | "الكل">("الكل");
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const brands = useMemo(
    () => [...new Set(codes.filter((code) => code.isManufacturerSpecific).map((code) => code.brand.trim()).filter(Boolean))]
      .sort((a, b) => a.localeCompare(b)),
    [codes],
  );
  const filteredCodes = useMemo(() => {
    const term = query.trim().toLocaleLowerCase("ar");
    return codes.filter((code) => {
      const matchesQuery =
        !term ||
        [
          code.code,
          code.titleAr,
          code.titleEn,
          ...code.symptoms,
          ...code.keywords,
        ].some((value) => value.toLocaleLowerCase("ar").includes(term));
      const matchesCategory =
        category === "الكل" ||
        (category === "عام" && !code.isManufacturerSpecific) ||
        code.category === category;
      const matchesBrand =
        brand === "الكل" ||
        (brand === "عام" && !code.isManufacturerSpecific) ||
        (code.isManufacturerSpecific && code.brand.trim() === brand);
      const searchableFields = [
        code.titleAr,
        code.summary,
        ...code.symptoms,
        ...code.causes,
        ...code.keywords,
      ].map((value) => value.toLocaleLowerCase("ar"));
      const matchesSymptoms =
        selectedSymptoms.length === 0 ||
        selectedSymptoms.some((label) => {
          const chip = symptomChips.find((item) => item.label === label);
          return chip?.terms.some((term) =>
            searchableFields.some((field) => field.includes(term.toLocaleLowerCase("ar"))),
          ) ?? false;
        });
      return matchesQuery && matchesCategory && matchesBrand && matchesSymptoms && (severity === "الكل" || code.severity === severity);
    });
  }, [brand, category, codes, query, selectedSymptoms, severity]);
  const { page, pageCount, goToPage, resetPage } = useUrlPagination(filteredCodes.length, "code-grid");
  const visibleCodes = filteredCodes.slice((page - 1) * CODES_PER_PAGE, page * CODES_PER_PAGE);

  const toggleSymptom = (label: string) => {
    resetPage();
    setSelectedSymptoms((current) =>
      current.includes(label) ? current.filter((item) => item !== label) : [...current, label],
    );
  };

  const chipClass = (active: boolean) =>
    `rounded-full px-4 py-2 text-sm font-medium transition ${
      active
        ? "bg-amber-500 text-slate-950"
        : "bg-white text-stone-600 ring-1 ring-stone-200 hover:bg-stone-50"
    }`;

  return (
    <>
      <section className="overflow-hidden rounded-3xl border border-[#1E293B] bg-[#111827] px-5 py-6 text-white sm:px-8 sm:py-8">
        <p className="text-sm font-bold text-amber-400">دليل OBD2 باللغة العربية</p>
        <h1 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
          افهم كود العطل، واعرف خطوتك التالية.
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-300">
          ابحث عن معنى كود سيارتك أو ابدأ بالعرض الذي تلاحظه.
        </p>
        <label htmlFor="code-search" className="sr-only">ابحث عن كود أو عَرَض</label>
        <div className="relative mt-4">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-stone-400">
            <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.7" />
            <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
          <input
            id="code-search"
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              resetPage();
            }}
            placeholder="ابحث برقم الكود أو اسم العطل أو العَرَض..."
            className="h-14 w-full rounded-2xl border border-white/15 bg-white px-12 text-base text-stone-900 shadow-sm outline-none transition placeholder:text-stone-400 focus:border-amber-400 focus:ring-4 focus:ring-amber-400/20"
          />
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="ml-1 text-xs text-slate-400">بحث سريع</span>
          {searchShortcuts.map((shortcut) => (
            <button key={shortcut} type="button" onClick={() => {
              setQuery(shortcut);
              resetPage();
            }} className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-amber-400/60 hover:bg-amber-400/10 hover:text-amber-200">
              {shortcut}
            </button>
          ))}
        </div>
      </section>

      <AdSlot slotId={ADSENSE_SLOT_IDS.home} label="إعلان الصفحة الرئيسية" />

      <section className="mt-6 rounded-2xl border border-stone-200 bg-stone-50/70 p-4 sm:p-5" aria-labelledby="symptom-checker-title">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 id="symptom-checker-title" className="font-bold text-stone-900">افحص حسب العَرَض</h2>
            <p className="mt-1 text-xs text-stone-500">اختر عَرَضًا أو أكثر لعرض الأكواد المرتبطة به.</p>
          </div>
          {selectedSymptoms.length > 0 && (
            <button type="button" onClick={() => {
              setSelectedSymptoms([]);
              resetPage();
            }} className="text-xs font-semibold text-amber-700 underline underline-offset-4">
              مسح الأعراض
            </button>
          )}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {symptomChips.map(({ label }) => {
            const active = selectedSymptoms.includes(label);
            return (
              <button key={label} type="button" aria-pressed={active} onClick={() => toggleSymptom(label)} className={`rounded-full px-3 py-2 text-sm transition ${active ? "bg-amber-500 font-semibold text-slate-950" : "bg-white text-stone-700 ring-1 ring-stone-200 hover:ring-amber-300"}`}>
                {label}
              </button>
            );
          })}
        </div>
      </section>

      <div className="mt-5 space-y-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="shrink-0 text-xs font-semibold text-stone-500">التصنيف</span>
          <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto pb-2">
            {["الكل", "عام", ...categories].map((item) => (
              <button key={item} type="button" className={`${chipClass(category === item)} shrink-0`} onClick={() => {
                setCategory(item);
                resetPage();
              }}>
                {item === "الكل" || item === "عام" ? item : getCategoryDisplayName(item)}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="ml-1 text-xs font-semibold text-stone-500">الشركة</span>
          {["الكل", "عام", ...brands].map((item) => (
            <button key={item} type="button" className={chipClass(brand === item)} onClick={() => {
              setBrand(item);
              resetPage();
            }}>
              {item}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="ml-1 text-xs font-semibold text-stone-500">الخطورة</span>
          {(["الكل", "low", "medium", "high"] as const).map((item) => (
            <button key={item} type="button" className={chipClass(severity === item)} onClick={() => {
              setSeverity(item);
              resetPage();
            }}>
              {item === "الكل" ? item : severityLabels[item]}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4 mt-9 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-stone-900">أكواد الأعطال</h2>
          <p className="mt-1 text-sm text-stone-500">تصفح الأكواد وابحث عن معنى العطل وخطوات تشخيصه.</p>
        </div>
        <span className="shrink-0 rounded-full bg-white px-3 py-1 text-sm text-stone-500 ring-1 ring-stone-200">
          {filteredCodes.length} كود
        </span>
      </div>

      <SavedCodeStrip codes={codes} />

      <div id="code-grid" className="scroll-mt-24">
        {filteredCodes.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visibleCodes.map((code) => <CodeCard key={code.code} code={code} />)}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-stone-300 bg-white px-6 py-12 text-center">
          <p className="font-semibold text-stone-800">
            {codes.length === 0 ? "سيُضاف دليل الأكواد قريبًا" : "لم نعثر على أكواد مطابقة"}
          </p>
          <p className="mt-2 text-sm leading-7 text-stone-500">
            {codes.length === 0
              ? "لا توجد بيانات أكواد في قاعدة البيانات حاليًا. ستظهر الأكواد تلقائيًا عند إضافتها إلى ملف البيانات."
              : "جرّب كلمة بحث أخرى أو غيّر خيارات التصفية."}
          </p>
          </div>
        )}
      </div>
      <PaginationBar page={page} pageCount={pageCount} totalItems={filteredCodes.length} onPageChange={goToPage} />
      <section id="categories" className="mt-12 scroll-mt-6">
        <h2 className="text-xl font-bold text-stone-900">تصفح الأكواد حسب القسم</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map((item) => {
            const slug = getCategorySlug(item);
            return slug ? <Link key={item} href={`/category/${slug}`} className="rounded-full bg-white px-4 py-2 text-sm text-stone-700 ring-1 ring-stone-200 transition hover:bg-amber-50 hover:text-amber-900">{getCategoryDisplayName(item)}</Link> : null;
          })}
        </div>
      </section>
    </>
  );
}
