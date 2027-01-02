export const ADBLOCK_NOTICE_ENABLED = true;
export const ADSENSE_CLIENT_ID = process.env.NEXT_PUBLIC_ADSENSE_ID || "";

export const ADSENSE_SLOT_IDS = {
  home: process.env.NEXT_PUBLIC_ADSENSE_HOME_SLOT_ID || "",
  codeSummary: process.env.NEXT_PUBLIC_ADSENSE_CODE_SUMMARY_SLOT_ID || "",
  codeRelated: process.env.NEXT_PUBLIC_ADSENSE_CODE_RELATED_SLOT_ID || "",
} as const;

export type ScannerProduct = {
  tier: string;
  name: string;
  description: string;
  href: string;
};

export const scannerProducts: ScannerProduct[] = [
  {
    tier: "اقتصادي",
    name: "Foseal WiFi OBD2",
    description: "محول واي فاي لقراءة أكواد الأعطال ومسح لمبة المكينة من الجوال، آيفون وأندرويد.",
    href: "https://link.amazon/B0e6Hot0a",
  },
  {
    tier: "بشاشة",
    name: "KONNWEI KW340",
    description: "جهاز فحص بشاشة ملونة، بيانات حية وفحص بطارية، بدون تطبيق جوال.",
    href: "https://link.amazon/B0j2noZIq",
  },
  {
    tier: "احترافي",
    name: "KDIAG Bluetooth",
    description: "فحص أنظمة كاملة: محرك وقير وABS وحساسات، مع تحكم ثنائي الاتجاه وإعادة ضبط.",
    href: "https://link.amazon/B0crao5rb",
  },
];

export const scannerRecommendation = {
  enabled: true,
  label: "OBDLink MX+",
  href: "https://www.obdlink.com/products/obdlink-mxp/",
  description: "قد يساعد جهاز فحص OBD2 المتوافق في قراءة البيانات الحية وتأكيد التشخيص.",
} as const;
