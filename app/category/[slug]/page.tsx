import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CategoryCodeList } from "@/app/components/category-code-list";
import { getCategoryBySlug, getCategorySummaries, getCodesByCategorySlug } from "@/lib/obd";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getCategorySummaries().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "القسم غير موجود" };

  return {
    title: `أكواد ${category.name} وأعراضها وأسبابها`,
    description: `تصفح ${category.count} من أكواد أعطال ${category.name}، مع الشرح والأعراض والأسباب وخطوات التشخيص.`,
    alternates: { canonical: `/category/${category.slug}` },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();
  const codes = getCodesByCategorySlug(slug);

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 pb-16 pt-8 sm:px-8">
      <nav aria-label="مسار التنقل" className="mb-6 text-sm text-stone-500">
        <Link href="/" className="hover:text-amber-700">الرئيسية</Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <span className="text-stone-700">{category.name}</span>
      </nav>
      <header className="rounded-3xl border border-[#1E293B] bg-[#111827] p-6 text-white sm:p-9">
        <p className="text-sm font-semibold text-amber-400">قسم أكواد الأعطال</p>
        <h1 className="mt-3 text-2xl font-extrabold leading-tight sm:text-3xl">{category.name}</h1>
        <p className="mt-3 text-sm leading-7 text-slate-300">تصفح {category.count} كودًا في هذا القسم، واقرأ شرح كل عطل وأعراضه وأسبابه المحتملة.</p>
      </header>
      <CategoryCodeList codes={codes} />
    </main>
  );
}
