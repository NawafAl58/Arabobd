import type { Metadata } from "next";
import { InfoPage } from "@/app/components/info-page";
import { SuggestCodeForm } from "@/app/components/suggest-code-form";
import { getAllCodes } from "@/lib/obd";

export const metadata: Metadata = {
  title: "تواصل معنا",
  description: "تواصل مع فريق دليل أعطال السيارات للاستفسارات والملاحظات وتصحيح المعلومات.",
};

export default function ContactPage() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  const codes = getAllCodes();
  return (
    <>
      <InfoPage
        eyebrow="نرحب بملاحظاتك"
        title="تواصل معنا"
        intro="هل لديك ملاحظة على محتوى أو اقتراح لتحسين الدليل؟ يسعدنا الاستماع إليك."
        sections={[
          {
            title: "الاستفسارات والتصحيحات",
            body: email
              ? `للاستفسارات التحريرية أو الإبلاغ عن خطأ في المعلومات، راسلنا على ${email}.`
              : "للاستفسارات التحريرية أو الإبلاغ عن خطأ في المعلومات، استخدم نموذج اقتراح الكود أدناه. يمكنك تعيين بريد التواصل في إعدادات الموقع.",
          },
        ]}
      />
      <div className="mx-auto -mt-10 mb-12 w-full max-w-4xl px-5 sm:px-8">
        <SuggestCodeForm knownCodes={codes.map((item) => item.code)} contactEmail={email} />
      </div>
    </>
  );
}
