"use client";

import { CODES_PER_PAGE, useUrlPagination } from "@/hooks/useUrlPagination";
import { CodeCard } from "@/app/components/code-card";
import { PaginationBar } from "@/app/components/pagination-bar";
import type { OBDCode } from "@/lib/obd";

export function CategoryCodeList({ codes }: { codes: OBDCode[] }) {
  const gridId = "category-code-grid";
  const { page, pageCount, goToPage } = useUrlPagination(codes.length, gridId);
  const visibleCodes = codes.slice((page - 1) * CODES_PER_PAGE, page * CODES_PER_PAGE);

  return (
    <>
      <section id={gridId} className="mt-7 scroll-mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-label="أكواد هذا القسم">
        {visibleCodes.map((code) => <CodeCard key={code.code} code={code} />)}
      </section>
      {codes.length > 0 && <PaginationBar page={page} pageCount={pageCount} totalItems={codes.length} onPageChange={goToPage} />}
    </>
  );
}
