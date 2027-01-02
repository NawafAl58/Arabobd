import { scannerRecommendation } from "@/lib/affiliates";

export function ScannerRecommendation() {
  if (!scannerRecommendation.enabled || !scannerRecommendation.href) return null;

  return (
    <aside className="rounded-2xl border border-stone-200 bg-stone-50 p-5 sm:p-6">
      <p className="text-xs font-semibold text-stone-500">اقتراح أداة فحص</p>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-bold text-stone-900">تأكد من التشخيص بقراءة البيانات الحية</h2>
          <p className="mt-1 text-sm leading-7 text-stone-600">{scannerRecommendation.description}</p>
        </div>
        <a href={scannerRecommendation.href} target="_blank" rel="sponsored noopener noreferrer" className="shrink-0 rounded-full bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 ring-1 ring-amber-500 hover:bg-amber-400">
          {scannerRecommendation.label}
        </a>
      </div>
      <p className="mt-3 text-xs leading-6 text-stone-500">إفصاح: روابط الشراء في هذه الصفحة روابط تسويقية؛ إذا اشتريت من خلالها قد نحصل على عمولة بدون أي تكلفة إضافية عليك. تحقق من توافق الجهاز مع سيارتك وهاتفك قبل الشراء. هذا اقتراح لأداة مساعدة وليس تشخيصًا أو ضمانًا للنتيجة.</p>
    </aside>
  );
}
