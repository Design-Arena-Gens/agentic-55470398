import { Button } from "@/components/ui/button";
import Link from "next/link";

const navLinks = [
  { label: "المزايا", href: "#features" },
  { label: "تجربة العمل", href: "#workflow" },
  { label: "المعاينة", href: "#preview" },
  { label: "الأسعار", href: "#pricing" },
  { label: "الأسئلة", href: "#faq" }
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/20 bg-white/70 backdrop-blur dark:border-white/10 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="#" className="font-display text-xl text-brand dark:text-white">
          Mawj Studio
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-600 md:flex dark:text-slate-200">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-brand">
              {link.label}
            </Link>
          ))}
        </nav>
        <Button asChild size="sm" className="hidden md:inline-flex">
          <Link href="#purchase">تحميل مباشر</Link>
        </Button>
      </div>
    </header>
  );
}
