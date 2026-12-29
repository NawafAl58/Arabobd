"use client";

import Link from "next/link";
import { useSavedCodes } from "@/hooks/useSavedCodes";
import type { OBDCode } from "@/lib/obd";

export function SavedCodeStrip({ codes }: { codes: OBDCode[] }) {
  const { favorites, recent } = useSavedCodes();
  const byCode = new Map(codes.map((item) => [item.code.toUpperCase(), item]));
  const recentCodes = recent.map((code) => byCode.get(code.toUpperCase())).filter((item): item is OBDCode => Boolean(item));
  const favoriteCodes = favorites.map((code) => byCode.get(code.toUpperCase())).filter((item): item is OBDCode => Boolean(item));

  if (recentCodes.length === 0 && favoriteCodes.length === 0) return null;

  const renderLinks = (items: OBDCode[]) => (
    <div className="mt-3 flex flex-wrap gap-2">
      {items.map((item) => (
        <Link key={item.code} href={`/code/${encodeURIComponent(item.code)}`} className="rounded-full bg-stone-100 px-3 py-1.5 font-mono text-sm font-bold text-stone-700 transition hover:bg-amber-100 hover:text-amber-900" dir="ltr">
          {item.code}
        </Link>
      ))}
    </div>
  );

  return (
    <section className="mb-7 grid gap-4 rounded-2xl border border-stone-200 bg-white p-4 sm:grid-cols-2 sm:p-5" aria-label="أكوادك المحفوظة">
      {recentCodes.length > 0 && <div><h2 className="text-sm font-bold text-stone-800">آخر الأكواد</h2>{renderLinks(recentCodes)}</div>}
      {favoriteCodes.length > 0 && <div><h2 className="text-sm font-bold text-stone-800">المفضلة</h2>{renderLinks(favoriteCodes)}</div>}
    </section>
  );
}
