import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/app/components/info-page";

export const metadata: Metadata = {
  title: "من نحن",
  description: "دليل عربي مبسط لأكواد أعطال السيارات OBD2 لمساعدة السائقين على فهم رموز الأعطال.",
};

export default function AboutPage() {
  return (
    <>
      <InfoPage
        eyebrow="عن الدليل"
        title="من نحن"
        intro="دليل عربي مبسط لأكواد أعطال السيارات، يساعدك على فهم الرمز الذي يظهره جهاز الفحص ومعرفة ما الذي يستحق الانتباه."
        sections={[
          { title: "ماذا يقدم الدليل؟", body: "نرتب معلومات أكواد OBD2 في صفحات واضحة تتناول معنى الكود والأعراض والأسباب المحتملة وخطوات التشخيص، لتسهيل الوصول إلى المعلومات الأساسية باللغة العربية." },
          { title: "هدفنا", body: "تقديم معلومات تعليمية سهلة القراءة تساعد مالك السيارة على إجراء حوار أوضح مع فني الصيانة، دون استبدال الفحص المهني أو الحكم الفني." },
          { title: "عن المطور", body: "نواف أحمد النزاوي طالب تقنية معلومات وأمن سيبراني، ومهتم بتطوير الويب وتشخيص أعطال السيارات. يمكنك التعرف على أعماله عبر موقعه الشخصي." },
        ]}
      />
      <div className="mx-auto -mt-10 mb-12 w-full max-w-4xl px-5 sm:px-8">
        <Link href="https://nawafalnazawi.me" target="_blank" rel="noopener noreferrer" className="inline-flex rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-amber-800 hover:bg-amber-50">
          زيارة موقع نواف أحمد النزاوي
        </Link>
      </div>
    </>
  );
}
