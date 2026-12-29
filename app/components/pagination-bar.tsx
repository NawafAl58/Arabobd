"use client";

import { CODES_PER_PAGE } from "@/hooks/useUrlPagination";

type Props = {
  page: number;
  pageCount: number;
  totalItems: number;
  onPageChange: (page: number) => void;
};

function getVisiblePages(page: number, pageCount: number): (number | "ellipsis")[] {
  const pages = new Set([1, pageCount, page - 1, page, page + 1]);
  const sorted = [...pages].filter((item) => item >= 1 && item <= pageCount).sort((a, b) => a - b);
  const result: (number | "ellipsis")[] = [];
  sorted.forEach((item, index) => {
    if (index > 0 && item - sorted[index - 1] > 1) result.push("ellipsis");
    result.push(item);
  });
  return result;
}

export function PaginationBar({ page, pageCount, totalItems, onPageChange }: Props) {
  const start = totalItems === 0 ? 0 : (page - 1) * CODES_PER_PAGE + 1;
  const end = Math.min(page * CODES_PER_PAGE, totalItems);
  const pages = getVisiblePages(page, pageCount);

  return (
    <div className="mt-6 flex flex-col items-center gap-3">
      <p className="text-sm text-stone-500" aria-live="polite">
        عرض {start}–{end} من أصل {totalItems} كود
      </p>
      <nav aria-label="صفحات الأكواد" className="flex flex-wrap items-center justify-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          className="rounded-full border border-stone-200 px-3 py-2 text-sm font-semibold text-stone-700 transition hover:border-amber-400 hover:bg-amber-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          السابق
        </button>
        {pages.map((item, index) => item === "ellipsis" ? (
          <span key={`ellipsis-${index}`} className="px-1 text-stone-400" aria-hidden="true">…</span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => onPageChange(item)}
            aria-current={page === item ? "page" : undefined}
            aria-label={`الصفحة ${item}`}
            className={`min-w-10 rounded-full px-3 py-2 text-sm font-bold transition ${
              page === item
                ? "bg-amber-500 text-slate-950"
                : "border border-stone-200 text-stone-700 hover:border-amber-400 hover:bg-amber-50"
            }`}
          >
            {item}
          </button>
        ))}
        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= pageCount}
          className="rounded-full border border-stone-200 px-3 py-2 text-sm font-semibold text-stone-700 transition hover:border-amber-400 hover:bg-amber-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          التالي
        </button>
      </nav>
    </div>
  );
}
