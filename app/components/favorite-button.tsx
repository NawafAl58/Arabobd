"use client";

import { useSavedCodes } from "@/hooks/useSavedCodes";

export function FavoriteButton({ code, compact = false }: { code: string; compact?: boolean }) {
  const { favorites, toggleFavorite } = useSavedCodes();
  const isFavorite = favorites.includes(code);

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(code)}
      aria-pressed={isFavorite}
      aria-label={isFavorite ? `إزالة ${code} من المفضلة` : `إضافة ${code} إلى المفضلة`}
      className={`inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white font-medium text-stone-600 transition hover:border-amber-300 hover:text-amber-700 ${compact ? "px-2.5 py-1.5 text-xs" : "px-4 py-2 text-sm"}`}
    >
      <span aria-hidden="true" className={isFavorite ? "text-amber-500" : ""}>{isFavorite ? "★" : "☆"}</span>
      {!compact && (isFavorite ? "في المفضلة" : "أضف للمفضلة")}
    </button>
  );
}
