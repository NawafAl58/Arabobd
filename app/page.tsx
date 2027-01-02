import type { Metadata } from "next";
import { CodeDirectory } from "@/app/components/code-directory";
import { getAllCodes, getCategories } from "@/lib/obd";

export const metadata: Metadata = {
  title: { absolute: "ArabOBD | أكواد أعطال السيارات OBD2 بالعربية" },
  description: "ابحث عن كود عطل سيارتك OBD2 وتعرّف على معناه وأسبابه وأعراضه وخطوات التشخيص.",
};

export default function Home() {
  const codes = getAllCodes();

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 pb-16 pt-5 sm:px-8 sm:pt-8">
      <CodeDirectory codes={codes} categories={getCategories()} />
    </main>
  );
}
