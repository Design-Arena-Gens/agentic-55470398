import { ThemeToggle } from "@/components/theme-toggle";
import Link from "next/link";

const links = [
  { label: "خريطة المنتج", href: "#features" },
  { label: "الأسعار", href: "#pricing" },
  { label: "المعاينة", href: "#preview" },
  { label: "الأسئلة الشائعة", href: "#faq" }
];

export function Footer() {
  return (
    <footer className="bg-slate-950 py-12 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-3 text-right">
          <p className="font-display text-2xl">Mawj Studio</p>
          <p className="text-sm text-slate-300">
            منتج رقمي عربي يضع كل أدواتك الإبداعية في مساحة واحدة.
          </p>
        </div>
        <div className="flex flex-1 flex-col items-end gap-4 sm:flex-row sm:items-center sm:justify-end">
          <nav className="flex flex-wrap justify-end gap-5 text-sm text-slate-300">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-white">
                {link.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </div>
      <div className="mt-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Mawj Studio. جميع الحقوق محفوظة.
      </div>
    </footer>
  );
}
