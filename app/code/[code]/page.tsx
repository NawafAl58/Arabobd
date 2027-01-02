import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/app/components/ad-slot";
import { CodeFaq, type CodeFaqItem } from "@/app/components/code-faq";
import { CodeViewTracker } from "@/app/components/code-view-tracker";
import { DiagnosisChecklist } from "@/app/components/diagnosis-checklist";
import { FavoriteButton } from "@/app/components/favorite-button";
import { PrintButton } from "@/app/components/print-button";
import { ScannerRecommendation } from "@/app/components/scanner-recommendation";
import { ShareCodeActions } from "@/app/components/share-code-actions";
import { ADSENSE_SLOT_IDS } from "@/lib/affiliates";
import { SITE_URL } from "@/lib/site";
import { getAllCodes, getCategoryDisplayName, getCategorySlug, getCodeBySlug, getRelatedCodes, type OBDCode, type Severity } from "@/lib/obd";

type Props = {
  params: Promise<{ code: string }>;
};

const severityLabels: Record<Severity, string> = {
  low: "منخفضة",
  medium: "متوسطة",
  high: "عالية",
};

const severityStyles: Record<Severity, string> = {
  low: "bg-emerald-100 text-emerald-900",
  medium: "bg-amber-100 text-amber-900",
  high: "bg-rose-100 text-rose-900",
};

const driveStripStyles: Record<Severity, string> = {
  low: "border-stone-200 bg-stone-50 text-stone-900",
  medium: "border-amber-300 bg-amber-50 text-amber-950",
  high: "border-rose-300 bg-rose-50 text-rose-950",
};

export function generateStaticParams() {
  return getAllCodes().map((item) => ({ code: item.code }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { code } = await params;
  const item = getCodeBySlug(code);
  if (!item) return { title: "الكود غير موجود" };

  return {
    title: `كود ${item.code}: معناه، الأسباب، الأعراض وطريقة الإصلاح`,
    description: `تعرف على معنى كود ${item.code} (${item.titleAr})، وأبرز أسبابه وأعراضه وخطوات تشخيصه.`,
  };
}

function ListSection({ title, items, ordered = false }: { title: string; items: string[]; ordered?: boolean }) {
  const List = ordered ? "ol" : "ul";
  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-7">
      <h2 className="text-xl font-bold text-stone-900">{title}</h2>
      <List className={`mt-4 space-y-3 pr-5 text-sm leading-7 text-stone-700 ${ordered ? "list-decimal" : "list-disc"}`}>
        {items.map((item, index) => <li key={`${index}-${item}`}>{item}</li>)}
      </List>
    </section>
  );
}

function getFaqItems(item: OBDCode): CodeFaqItem[] {
  if (item.faqs && item.faqs.length > 0) return item.faqs;
  const causes = item.causes.slice(0, 3).join("، ");
  const severityAdvice = item.severity === "high"
    ? "نظرًا لارتفاع درجة الخطورة، اتبع تنبيه القيادة وافحص السيارة لدى فني مختص."
    : item.severity === "medium"
      ? "رتب فحص السيارة قريبًا ولا تعتمد على اختفاء اللمبة وحده."
      : "يمكن ترتيب الفحص دون إهمال السبب أو تجاهل عودة الكود.";

  return [
    { question: `ماذا يعني كود ${item.code}؟`, answer: item.summary },
    { question: `ما الأسباب المحتملة لكود ${item.code}؟`, answer: causes || "تختلف الأسباب بحسب السيارة، ويُحدد الفحص السبب بدقة." },
    { question: `هل يمكن قيادة السيارة مع كود ${item.code}؟`, answer: `${item.canDrive} ${severityAdvice}` },
    {
      question: `ما أول خطوة لتشخيص كود ${item.code}؟`,
      answer: item.diagnosisSteps[0] ?? `ابدأ بتسجيل الكود وبيانات السيارة، ثم أجرِ فحصًا مناسبًا قبل استبدال أي قطعة. ${severityAdvice}`,
    },
  ];
}

function getCommonMistakes(item: OBDCode): string[] {
  const mistakes = [
    "لا تمسح الكود قبل تدوينه وقراءة بيانات لحظة تسجيله؛ فقد تفقد معلومات تساعد في تحديد السبب.",
    "لا تغيّر القطع الأغلى مباشرةً قبل فحص الفيوزات والأسلاك والوصلات والتسريبات ذات الصلة.",
  ];

  if (/evap|تبخير الوقود/i.test(item.category)) {
    mistakes.push("في أكواد نظام تبخير الوقود، لا تستبدل الصمام أو غطاء الوقود قبل إجراء اختبار تسريب وفحص الخراطيم.");
  }
  if (/ناقل الحركة|القير/i.test(item.category)) {
    mistakes.push("في أعطال ناقل الحركة، لا تضف أو تغيّر سائل القير قبل مراجعة النوع والمستوى والطريقة المحددة في دليل السيارة.");
  }
  if (item.severity === "high") {
    mistakes.push("لا تواصل القيادة لمجرد أن السيارة ما زالت تعمل؛ اتبع تنبيه القيادة أعلاه واستعن بفني عند الحاجة.");
  }

  return mistakes;
}

function getStructuredData(item: OBDCode, faqItems: CodeFaqItem[]) {
  const pageUrl = `${SITE_URL}/code/${encodeURIComponent(item.code)}`;

  return [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      author: { "@id": "https://nawafalnazawi.me/#person" },
      publisher: { "@id": `${SITE_URL}/#organization` },
      headline: `كود ${item.code}: ${item.titleAr}`,
      description: item.summary,
      inLanguage: "ar",
      mainEntityOfPage: pageUrl,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqItems.map((question) => ({
        "@type": "Question",
        name: question.question,
        acceptedAnswer: { "@type": "Answer", text: question.answer },
      })),
    },
  ];
}

export default async function CodeDetailPage({ params }: Props) {
  const { code } = await params;
  const item = getCodeBySlug(code);
  if (!item) notFound();

  const relatedCodes = getRelatedCodes(item.code);
  const relatedCodeMap = new Map(relatedCodes.map((related) => [related.code.toUpperCase(), related]));
  const faqItems = getFaqItems(item);
  const jsonLd = getStructuredData(item, faqItems);
  const repairDifficulty = item.severity === "low" ? "سهل مبدئيًا" : item.severity === "medium" ? "متوسط" : "يحتاج مختص";

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-5 pb-16 pt-8 sm:px-8">
      <nav aria-label="مسار التنقل" className="mb-6 text-sm text-stone-500">
        <Link href="/" className="hover:text-amber-700">الرئيسية</Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <span className="text-stone-700">الكود {item.code}</span>
      </nav>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <article className="space-y-5">
        <CodeViewTracker code={item.code} />
        <header className="rounded-3xl border border-[#1E293B] bg-[#111827] p-6 text-white sm:p-9">
          <div className="flex flex-wrap items-center gap-3">
            <span dir="ltr" className="rounded-lg bg-white/10 px-3 py-1.5 font-mono text-lg font-bold">{item.code}</span>
          </div>
          <h1 className="mt-5 text-2xl font-extrabold leading-tight sm:text-3xl">{item.titleAr}</h1>
          <aside className={`mt-4 rounded-2xl border p-4 ${driveStripStyles[item.severity]}`}>
            <div className="flex flex-wrap items-start gap-3">
              <span className={`rounded-full px-3 py-1 text-xs font-bold ${severityStyles[item.severity]}`}>
                خطورة {severityLabels[item.severity]}
              </span>
              <span aria-hidden="true" className="text-xl leading-none">{item.severity === "high" ? "⛔" : item.severity === "low" ? "✓" : "⚠️"}</span>
              <div className="min-w-0 flex-1">
                <h2 className="font-bold">قرار القيادة</h2>
                <p className="mt-1 text-sm leading-7">{item.canDrive}</p>
              </div>
            </div>
          </aside>
          <p dir="ltr" className="mt-2 text-left text-slate-300">{item.titleEn}</p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs text-slate-300">
            {getCategorySlug(item.category) ? (
              <Link href={`/category/${getCategorySlug(item.category)}`} className="rounded-full bg-white/10 px-3 py-1.5 hover:bg-white/20">{getCategoryDisplayName(item.category)}</Link>
            ) : <span className="rounded-full bg-white/10 px-3 py-1.5">{getCategoryDisplayName(item.category)}</span>}
            <span className="rounded-full bg-white/10 px-3 py-1.5">{item.brand || "عام"}</span>
          </div>
          <div className="no-print mt-5 flex flex-wrap gap-2">
            <FavoriteButton code={item.code} />
            <Link href={`/compare?a=${encodeURIComponent(item.code)}`} className="inline-flex items-center rounded-full border border-white/25 px-4 py-2 text-sm font-medium text-white hover:bg-white/10">
              قارن مع كود آخر
            </Link>
            <PrintButton />
          </div>
        </header>

        <section className="grid gap-3 sm:grid-cols-3" aria-label="نظرة سريعة على الكود">
          <div className="rounded-2xl border border-stone-200 bg-white p-4"><p className="text-xs text-stone-500">درجة الخطورة</p><p className="mt-1 font-bold text-stone-900">{severityLabels[item.severity]}</p></div>
          <div className="rounded-2xl border border-stone-200 bg-white p-4"><p className="text-xs text-stone-500">نوع الكود</p><p className="mt-1 font-bold text-stone-900">{item.isManufacturerSpecific ? `خاص بـ ${item.brand}` : "عام"}</p></div>
          <div className="rounded-2xl border border-stone-200 bg-white p-4"><p className="text-xs text-stone-500">مستوى الإصلاح المقترح</p><p className="mt-1 font-bold text-stone-900">{repairDifficulty}</p></div>
        </section>

        <section className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-7">
          <h2 className="text-xl font-bold text-stone-900">ملخص الكود</h2>
          <p className="mt-3 text-sm leading-8 text-stone-700">{item.summary}</p>
        </section>
        <AdSlot slotId={ADSENSE_SLOT_IDS.codeSummary} label={`إعلان بعد ملخص ${item.code}`} />
        <section className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-7">
          <h2 className="text-xl font-bold text-stone-900">كيف تبدأ فحص كود {item.code}؟</h2>
          <p className="mt-3 text-sm leading-8 text-stone-700">
            ابدأ بتسجيل الكود ومراجعة الأعراض التي تظهر على السيارة، ثم اتبع خطوات الفحص أدناه بالترتيب. أول فحص مقترح هو: {item.diagnosisSteps[0] ?? "قراءة بيانات السيارة بجهاز فحص مناسب"}.
            تختلف النتيجة بحسب طراز السيارة وظروف العطل، لذلك لا تعتمد على الرمز وحده لتقرير استبدال قطعة.
          </p>
        </section>
        <ListSection title="الأعراض الشائعة" items={item.symptoms} />
        <ListSection title="الأسباب المحتملة" items={item.causes} ordered />
        <DiagnosisChecklist code={item.code} steps={item.diagnosisSteps} />
        <ListSection title="أخطاء شائعة تجنّبها" items={getCommonMistakes(item)} />
        {item.costAr && item.costAr.length > 0 && (
          <ListSection title="كم تكلفة الإصلاح في السعودية؟ (تقريبي)" items={item.costAr} />
        )}
        {item.mechanicScript && (
          <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-7">
            <h2 className="text-xl font-bold text-stone-900">ماذا تقول للميكانيكي؟</h2>
            <blockquote className="mt-3 border-r-4 border-amber-400 pr-4 text-sm leading-8 text-stone-700">{item.mechanicScript}</blockquote>
            <p className="mt-3 text-sm leading-7 text-stone-600">هذه الجمل توفّر عليك تغيير قطعة سليمة، لأنها تثبت أنك فاهم أن الكود يشير للإشارة، لا للحساس مباشرة.</p>
          </section>
        )}
        <CodeFaq code={item.code} items={faqItems} />
        <div className="no-print"><ShareCodeActions code={item} /></div>
        <ScannerRecommendation />
        <AdSlot slotId={ADSENSE_SLOT_IDS.codeRelated} label={`إعلان قبل الأكواد المرتبطة بـ ${item.code}`} />

        {item.relatedCodes.length > 0 && (
          <section className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-7">
            <h2 className="text-xl font-bold text-stone-900">أكواد ذات صلة</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {item.relatedCodes.map((relatedCode) => {
                const related = relatedCodeMap.get(relatedCode.trim().toUpperCase());
                return related ? (
                  <Link key={relatedCode} href={`/code/${encodeURIComponent(related.code)}`} className="rounded-full bg-amber-50 px-4 py-2 font-mono text-sm font-bold text-amber-900 hover:bg-amber-100" dir="ltr">
                    {related.code}
                  </Link>
                ) : (
                  <span key={relatedCode} className="rounded-full bg-stone-100 px-4 py-2 font-mono text-sm text-stone-500" dir="ltr">
                    {relatedCode}
                  </span>
                );
              })}
            </div>
          </section>
        )}
      </article>
    </main>
  );
}
