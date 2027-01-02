import Link from "next/link";

const links = [
  { href: "/about", label: "من نحن" },
  { href: "/privacy", label: "سياسة الخصوصية" },
  { href: "/disclaimer", label: "إخلاء المسؤولية" },
  { href: "/contact", label: "تواصل معنا" },
  { href: "/affiliate-disclosure", label: "إفصاح الروابط التسويقية" },
];

export function SiteFooter() {
  return (
    <footer className="site-chrome mt-auto border-t border-stone-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-7 text-sm text-stone-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p>ArabOBD — دليل أعطال السيارات. معلومات مبسطة لمساعدتك.</p>
          <p className="mt-2">
            تطوير وإشراف:{" "}
            <a href="https://nawafalnazawi.me" target="_blank" rel="noopener noreferrer" className="font-semibold text-stone-700 underline decoration-stone-300 underline-offset-4 hover:text-amber-700">
              نواف أحمد محمد النزاوي
            </a>
          </p>
        </div>
        <nav aria-label="روابط مهمة" className="flex flex-wrap gap-x-5 gap-y-2">
          {links.map((link) => (
            <Link key={link.href} className="transition hover:text-amber-700" href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
