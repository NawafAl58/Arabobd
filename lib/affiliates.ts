export const ADBLOCK_NOTICE_ENABLED = true;
export const ADSENSE_CLIENT_ID = process.env.NEXT_PUBLIC_ADSENSE_ID || "";

export const ADSENSE_SLOT_IDS = {
  home: process.env.NEXT_PUBLIC_ADSENSE_HOME_SLOT_ID || "",
  codeSummary: process.env.NEXT_PUBLIC_ADSENSE_CODE_SUMMARY_SLOT_ID || "",
  codeRelated: process.env.NEXT_PUBLIC_ADSENSE_CODE_RELATED_SLOT_ID || "",
} as const;

export const scannerRecommendation = {
  enabled: true,
  label: "OBDLink MX+",
  href: "https://www.obdlink.com/products/obdlink-mxp/",
  description: "قد يساعد جهاز فحص OBD2 المتوافق في قراءة البيانات الحية وتأكيد التشخيص.",
} as const;
