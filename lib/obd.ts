import rawCodes from "@/data/obd-codes.json";

export type Severity = "low" | "medium" | "high";

export interface OBDCode {
  code: string;
  titleAr: string;
  titleEn: string;
  category: string;
  isManufacturerSpecific: boolean;
  brand: string;
  severity: Severity;
  canDrive: string;
  summary: string;
  symptoms: string[];
  causes: string[];
  diagnosisSteps: string[];
  relatedCodes: string[];
  keywords: string[];
  costAr?: string[];
  mechanicScript?: string;
  faqs?: { question: string; answer: string }[];
}

export interface CategorySummary {
  slug: string;
  name: string;
  count: number;
}

const codes = rawCodes as OBDCode[];

const arabicTransliteration: Record<string, string> = {
  ا: "a", أ: "a", إ: "i", آ: "a", ب: "b", ت: "t", ث: "th", ج: "j", ح: "h", خ: "kh",
  د: "d", ذ: "dh", ر: "r", ز: "z", س: "s", ش: "sh", ص: "s", ض: "d", ط: "t", ظ: "z",
  ع: "a", غ: "gh", ف: "f", ق: "q", ك: "k", ل: "l", م: "m", ن: "n", ه: "h", و: "w",
  ي: "y", ى: "a", ة: "h", ء: "", ئ: "y", ؤ: "w",
};

function categoryToSlug(category: string): string {
  const normalizedCategory = category.replace(/^عام\s*-\s*/, "general-");
  const transliterated = Array.from(normalizedCategory.toLocaleLowerCase("ar"))
    .map((character) => arabicTransliteration[character] ?? character)
    .join("");

  return transliterated
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function getAllCodes(): OBDCode[] {
  return codes;
}

export function getCodeBySlug(code: string): OBDCode | undefined {
  const slug = code.trim().toUpperCase();
  return codes.find((item) => item.code.toUpperCase() === slug);
}

export function getCategories(): string[] {
  return [...new Set(codes.map((item) => item.category).filter(Boolean))].sort();
}

export function getCategorySummaries(): CategorySummary[] {
  const counts = new Map<string, number>();
  for (const item of codes) {
    counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
  }

  return [...counts.entries()]
    .map(([name, count]) => ({ slug: categoryToSlug(name), name, count }))
    .sort((a, b) => a.name.localeCompare(b.name, "ar"));
}

export function getCodesByCategorySlug(slug: string): OBDCode[] {
  const category = getCategorySummaries().find((item) => item.slug === slug);
  return category ? codes.filter((item) => item.category === category.name) : [];
}

export function getCategoryBySlug(slug: string): CategorySummary | undefined {
  return getCategorySummaries().find((item) => item.slug === slug);
}

export function getCategorySlug(category: string): string | undefined {
  return getCategorySummaries().find((item) => item.name === category)?.slug;
}

export function getCategoryDisplayName(category: string): string {
  return category.replace(/^عام\s*-\s*/, "").trim();
}

export function getRelatedCodes(code: string): OBDCode[] {
  const item = getCodeBySlug(code);
  if (!item) return [];

  return item.relatedCodes
    .map((relatedCode) => getCodeBySlug(relatedCode))
    .filter((related): related is OBDCode => related !== undefined);
}
