"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "obd-guide:saved-codes";
const CHANGE_EVENT = "obd-guide:saved-codes-change";
const MAX_RECENT = 8;

type SavedState = {
  favorites: string[];
  recent: string[];
};

const EMPTY_STATE: SavedState = { favorites: [], recent: [] };

function readSavedState(): SavedState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return EMPTY_STATE;
    const parsed: unknown = JSON.parse(stored);
    if (!parsed || typeof parsed !== "object") return EMPTY_STATE;
    const value = parsed as Record<string, unknown>;
    return {
      favorites: Array.isArray(value.favorites)
        ? value.favorites.filter((item): item is string => typeof item === "string")
        : [],
      recent: Array.isArray(value.recent)
        ? value.recent.filter((item): item is string => typeof item === "string").slice(0, MAX_RECENT)
        : [],
    };
  } catch {
    return EMPTY_STATE;
  }
}

export function useSavedCodes() {
  const [saved, setSaved] = useState<SavedState>(EMPTY_STATE);

  useEffect(() => {
    const sync = () => setSaved(readSavedState());
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener(CHANGE_EVENT, sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(CHANGE_EVENT, sync);
    };
  }, []);

  const update = useCallback((updater: (current: SavedState) => SavedState) => {
    const next = updater(readSavedState());
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Keep the in-memory interaction available if storage is disabled or full.
    }
    setSaved(next);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  const toggleFavorite = useCallback((code: string) => {
    update((current) => ({
      ...current,
      favorites: current.favorites.includes(code)
        ? current.favorites.filter((item) => item !== code)
        : [code, ...current.favorites],
    }));
  }, [update]);

  const addRecent = useCallback((code: string) => {
    update((current) => ({
      ...current,
      recent: [code, ...current.recent.filter((item) => item !== code)].slice(0, MAX_RECENT),
    }));
  }, [update]);

  return {
    favorites: saved.favorites,
    recent: saved.recent,
    toggleFavorite,
    addRecent,
  };
}
