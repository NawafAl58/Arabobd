"use client";

import { useCallback, useEffect, useState } from "react";

export const CODES_PER_PAGE = 24;

function parsePage(value: string | null): number {
  const page = Number(value);
  return Number.isInteger(page) && page > 0 ? page : 1;
}

export function useUrlPagination(totalItems: number, gridId: string) {
  const pageCount = Math.max(1, Math.ceil(totalItems / CODES_PER_PAGE));
  const [page, setPage] = useState(1);

  const updateUrlPage = useCallback((nextPage: number, replace: boolean) => {
    const url = new URL(window.location.href);
    if (nextPage <= 1) url.searchParams.delete("page");
    else url.searchParams.set("page", String(nextPage));
    const href = `${url.pathname}${url.search}${url.hash}`;
    if (replace) window.history.replaceState(null, "", href);
    else window.history.pushState(null, "", href);
  }, []);

  useEffect(() => {
    const syncPage = () => {
      const url = new URL(window.location.href);
      const rawPage = url.searchParams.get("page");
      const requestedPage = parsePage(rawPage);
      const validPage = Math.min(requestedPage, pageCount);
      setPage(validPage);
      if (rawPage !== null && rawPage !== String(validPage)) updateUrlPage(validPage, true);
    };

    syncPage();
    window.addEventListener("popstate", syncPage);
    return () => window.removeEventListener("popstate", syncPage);
  }, [pageCount, updateUrlPage]);

  const goToPage = useCallback((requestedPage: number, shouldScroll = true) => {
    const nextPage = Math.max(1, Math.min(requestedPage, pageCount));
    if (nextPage === page) return;
    setPage(nextPage);
    updateUrlPage(nextPage, false);
    if (shouldScroll && nextPage !== page) {
      window.requestAnimationFrame(() => {
        document.getElementById(gridId)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }, [gridId, page, pageCount, updateUrlPage]);

  const resetPage = useCallback(() => {
    setPage(1);
    const url = new URL(window.location.href);
    if (url.searchParams.has("page")) updateUrlPage(1, true);
  }, [updateUrlPage]);

  return { page, pageCount, goToPage, resetPage };
}
