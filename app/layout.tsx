import type { Metadata } from "next";
import Script from "next/script";
import { Tajawal } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import { AdblockNotice } from "@/app/components/adblock-notice";
import { SiteFooter } from "@/app/components/site-footer";
import { SiteHeader } from "@/app/components/site-header";
import { ADBLOCK_NOTICE_ENABLED, ADSENSE_CLIENT_ID } from "@/lib/affiliates";
import "./globals.css";

const tajawal = Tajawal({
  variable: "--font-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: ["/icon.svg"],
  },
  title: {
    default: "ArabOBD | دليل أعطال السيارات وشرح أكواد OBD2 بالعربية",
    template: "%s | ArabOBD — دليل أعطال السيارات",
  },
  description: "دليل عربي مبسط لمعرفة معاني أكواد أعطال السيارات OBD2 وأسبابها وأعراضها وخطوات تشخيصها.",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://nawafalnazawi.me/#person",
      name: "Nawaf Ahmed Mohammed Alnazawi",
      alternateName: "نواف أحمد محمد النزاوي",
      url: "https://nawafalnazawi.me",
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "ArabOBD",
      alternateName: "دليل أعطال السيارات OBD2",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icon.svg`,
        width: 48,
        height: 48,
      },
    },
    {
      "@type": "WebSite",
      name: "ArabOBD",
      alternateName: "دليل أعطال السيارات",
      url: SITE_URL,
      inLanguage: "ar",
      author: { "@id": "https://nawafalnazawi.me/#person" },
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" dir="rtl" className={`${tajawal.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col"  suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
        {ADSENSE_CLIENT_ID && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
        <SiteHeader />
        {children}
        <SiteFooter />
        <AdblockNotice enabled={ADBLOCK_NOTICE_ENABLED} />
      </body>
    </html>
  );
}
