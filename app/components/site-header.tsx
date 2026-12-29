import Image from "next/image";
import Link from "next/link";
import { ThemeToggle } from "@/app/components/theme-toggle";

export function SiteHeader() {
  return (
    <header className="site-chrome border-b border-stone-200/80 bg-white/90">
      <div className="mx-auto flex min-h-17 max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-2 sm:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="دليل OBD، الرئيسية">
          <Image src="/icon.svg" alt="" width={40} height={40} priority />
          <span className="text-base font-bold tracking-tight text-stone-900 sm:text-lg">
            دليل أعطال السيارات
          </span>
        </Link>
        <nav aria-label="القائمة الرئيسية" className="flex flex-wrap items-center justify-end gap-x-3 gap-y-1 text-xs text-stone-600 sm:gap-x-5 sm:text-sm">
          <Link className="transition hover:text-amber-700" href="/">الرئيسية</Link>
          <Link className="transition hover:text-amber-700" href="/compare">مقارنة الأكواد</Link>
          <Link className="transition hover:text-amber-700" href="/#categories">الأقسام</Link>
          <Link className="transition hover:text-amber-700" href="/about">من نحن</Link>
          <Link className="transition hover:text-amber-700" href="/contact">تواصل معنا</Link>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
