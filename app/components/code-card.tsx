import Link from "next/link";
import { FavoriteButton } from "@/app/components/favorite-button";
import { getCategoryDisplayName, getCategorySlug, type OBDCode, type Severity } from "@/lib/obd";

const severityLabels: Record<Severity, string> = {
  low: "منخفضة",
  medium: "متوسطة",
  high: "عالية",
};

const severityStyles: Record<Severity, string> = {
  low: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  medium: "bg-amber-50 text-amber-800 ring-amber-200",
  high: "bg-rose-50 text-rose-800 ring-rose-200",
};

export function CodeCard({ code }: { code: OBDCode }) {
  const categorySlug = getCategorySlug(code.category);
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#334155] hover:shadow-md">
      <div className="flex items-center justify-between gap-3">
        <Link href={`/code/${encodeURIComponent(code.code)}`} dir="ltr" className="rounded-lg bg-stone-100 px-2.5 py-1 font-mono text-sm font-bold text-stone-800 hover:text-amber-700">{code.code}</Link>
        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${severityStyles[code.severity]}`}>
          {severityLabels[code.severity]}
        </span>
      </div>
      <Link href={`/code/${encodeURIComponent(code.code)}`} className="block">
        <h3 className="mt-5 text-lg font-bold text-stone-900 group-hover:text-amber-700">{code.titleAr}</h3>
        <p className="mt-1 text-sm text-stone-500" dir="ltr">{code.titleEn}</p>
        <p className="mt-4 line-clamp-3 text-sm leading-7 text-stone-600">{code.summary}</p>
      </Link>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">
        {categorySlug
          ? <Link href={`/category/${categorySlug}`} className="rounded-full bg-stone-100 px-3 py-1 text-xs text-stone-600 hover:bg-amber-50 hover:text-amber-800">{getCategoryDisplayName(code.category)}</Link>
          : <span className="text-xs text-stone-500">{getCategoryDisplayName(code.category)}</span>}
        <FavoriteButton code={code.code} compact />
      </div>
    </article>
  );
}
