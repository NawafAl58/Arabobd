import { scannerProducts } from "@/lib/affiliates";

export function ScannerRecommendation() {
  if (scannerProducts.length === 0) return null;

  return (
    <aside className="rounded-2xl border border-stone-200 bg-stone-50 p-5 sm:p-6">
      <p className="text-xs font-semibold text-stone-500">اقتراح أداة فحص</p>
      <h2 className="mt-2 font-bold text-stone-900">تأكد من التشخيص بجهاز فحص OBD2</h2>
      <p className="mt-1 text-sm leading-7 text-stone-600">
        قراءة البيانات الحية تساعدك تأكد سبب الكود قبل تغيير أي قطعة. اختر حسب ميزانيتك:
      </p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-3">
        {scannerProducts.map((product) => (
          <li key={product.href} className="flex flex-col rounded-xl border border-stone-200 bg-white p-4">
            <span className="text-xs font-semibold text-amber-600">{product.tier}</span>
            <span className="mt-1 font-bold text-stone-900">{product.name}</span>
            <span className="mt-1 flex-1 text-sm leading-6 text-stone-600">{product.description}</span>
            <a
              href={product.href}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="mt-3 inline-block rounded-full bg-amber-500 px-4 py-2 text-center text-sm font-semibold text-slate-950 ring-1 ring-amber-500 hover:bg-amber-400"
            >
              شوف السعر في أمازون
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs leading-6 text-stone-500">
        إفصاح: روابط الشراء في هذه الصفحة روابط تسويقية؛ إذا اشتريت من خلالها قد نحصل على عمولة بدون أي تكلفة إضافية عليك. تحقق من توافق الجهاز مع سيارتك وهاتفك قبل الشراء. هذا اقتراح لأداة مساعدة وليس تشخيصًا أو ضمانًا للنتيجة.
      </p>
    </aside>
  );
}
