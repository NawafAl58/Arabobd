"use client";

import { useEffect } from "react";
import { useSavedCodes } from "@/hooks/useSavedCodes";

export function CodeViewTracker({ code }: { code: string }) {
  const { addRecent } = useSavedCodes();

  useEffect(() => {
    addRecent(code);
  }, [addRecent, code]);

  return null;
}
