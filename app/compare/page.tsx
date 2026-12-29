import type { Metadata } from "next";
import { Suspense } from "react";
import { CodeComparison } from "@/app/components/code-comparison";
import { getAllCodes } from "@/lib/obd";

export const metadata: Metadata = {
  title: "مقارنة أكواد أعطال السيارات",
  description: "قارن بين كودين لأعطال السيارات من حيث المعنى والخطورة والأعراض والأسباب المشتركة.",
  alternates: { canonical: "/compare" },
};

type Props = { searchParams: Promise<{ a?: string | string[]; b?: string | string[] }> };

async function CompareContent({ searchParams }: Props) {
  const params = await searchParams;
  const codes = getAllCodes();
  const initialA = Array.isArray(params.a) ? params.a[0] : params.a ?? "";
  const initialB = Array.isArray(params.b) ? params.b[0] : params.b ?? "";
  return codes.length >= 2
    ? <CodeComparison codes={codes} initialA={initialA} initialB={initialB} />
    : <p className="rounded-2xl border border-stone-200 bg-white p-6 text-stone-600">أضف كودين على الأقل إلى الدليل لاستخدام المقارنة.</p>;
}

export default function ComparePage(props: Props) {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 pb-16 pt-9 sm:px-8 sm:pt-12">
      <header className="mb-6 rounded-3xl border border-[#1E293B] bg-[#111827] p-6 text-white sm:p-9">
        <p className="text-sm font-semibold text-amber-400">أداة مقارنة</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight">قارن بين كودين</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">قارن مستوى الخطورة ومعلومات القيادة واكتشف الأعراض والأسباب المتطابقة في بيانات الدليل.</p>
      </header>
      <Suspense fallback={<p className="rounded-2xl border border-stone-200 bg-white p-6 text-sm text-stone-500">جارٍ تجهيز أداة المقارنة...</p>}>
        <CompareContent searchParams={props.searchParams} />
      </Suspense>
    </main>
  );
}
