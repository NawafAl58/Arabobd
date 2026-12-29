# دليل أعطال السيارات OBD2

دليل عربي مبني باستخدام Next.js App Router وTypeScript وTailwind CSS. يعرض الأكواد الموجودة في `data/obd-codes.json`، مع بحث فوري وفلاتر وصفحات تفاصيل مولدة مسبقًا وبيانات SEO.

## التشغيل

```bash
npm install
npm run dev
```

أنشئ إصدار الإنتاج واختبره باستخدام `npm run build`.

## بيانات الأكواد

أضف سجلات الأكواد إلى `data/obd-codes.json` كمصفوفة JSON. يحتوي كل سجل على `code` و`titleAr` و`titleEn` و`category` و`isManufacturerSpecific` و`brand` و`severity` و`canDrive` و`summary` و`symptoms` و`causes` و`diagnosisSteps` و`relatedCodes` و`keywords`. حقل `canDrive` نص توضيحي يظهر في تنبيه القيادة. الروابط الداخلية للأكواد ذات الصلة لا تُنشأ إلا عندما يكون الكود موجودًا في الملف.

## إعدادات النشر

النطاق الأساسي للبيانات الوصفية وملفات sitemap وrobots وروابط المشاركة معرّف في `lib/site.ts` على `https://arabobd.com`. عيّن `NEXT_PUBLIC_CONTACT_EMAIL` إلى بريد التواصل لعرضه في صفحة التواصل.

تفعيل AdSense اختياري عبر `NEXT_PUBLIC_ADSENSE_ID`. بعد إنشاء الوحدات الإعلانية، أضف معرّفاتها إلى `NEXT_PUBLIC_ADSENSE_HOME_SLOT_ID` و`NEXT_PUBLIC_ADSENSE_CODE_SUMMARY_SLOT_ID` و`NEXT_PUBLIC_ADSENSE_CODE_RELATED_SLOT_ID`. دون معرّف الناشر، تعرض الصفحات مساحات محجوزة خفيفة بدلًا من الإعلانات. يفضّل التحقق من إعدادات الموافقة والخصوصية المطلوبة قبل نشر الإعلانات.

يحفظ الوضع الداكن/الفاتح وقائمة فحص كل كود محليًا في المتصفح. لا تُرسل هذه التفضيلات إلى الخادم.
