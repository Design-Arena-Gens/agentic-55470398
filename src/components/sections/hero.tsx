import type { CSSProperties } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const perks = [
  "متوافق مع Notion وGoodNotes",
  "يدعم إدارة المشاريع الإبداعية",
  "يشمل أكثر من 90 قالب جاهز"
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div
        className={cn(
          "grid-overlay absolute inset-0 opacity-70",
          "dark:opacity-40"
        )}
        style={
          {
            "--grid-image": "var(--grid-light)",
            "--tw-bg-opacity": 1
          } as CSSProperties
        }
      />
      <div
        className="absolute inset-0 opacity-0 transition dark:opacity-80"
        style={
          {
            "--grid-image": "var(--grid-dark)"
          } as CSSProperties
        }
      />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-16 px-6 py-24 text-right sm:py-28">
        <div className="flex items-center justify-between">
          <Badge>إطلاق حصري للمبدعين العرب</Badge>
          <Link
            href="#pricing"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand"
          >
            شاهد العروض <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-8">
            <h1 className="font-display text-4xl leading-tight text-slate-900 sm:text-5xl sm:leading-[1.2] dark:text-white">
              Mawj Studio
              <span className="block text-brand">
                دفتر رقمي يطلق العنان لخيالك ويضبط جدولك
              </span>
            </h1>
            <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              منتج رقمي متكامل يجمع بين التخطيط، إدارة المشاريع، وتتبع الإلهام.
              مصمم خصيصاً للمصممين، صانعي المحتوى، ورواد الأعمال العرب ليوفر
              عليهم ساعات من التنظيم والبحث في أدوات متفرقة.
            </p>
            <ul className="grid gap-3 text-sm font-medium text-slate-700 dark:text-slate-200">
              {perks.map((perk) => (
                <li key={perk} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-brand" />
                  {perk}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center justify-end gap-4">
              <Button asChild className="min-w-[180px]">
                <Link href="#purchase">شراء فوري وتحميل مباشر</Link>
              </Button>
              <Button variant="ghost" asChild className="min-w-[180px]">
                <Link href="#preview">تصفح نموذج تفاعلي</Link>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute -inset-6 rounded-3xl bg-gradient-to-br from-brand/25 via-brand/10 to-transparent blur-3xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white/50 bg-white shadow-2xl shadow-brand/20 dark:border-white/10 dark:bg-slate-900/80">
              <Image
                src="/preview-dashboard.svg"
                alt="معاينة لواجهة المنتج الرقمي"
                width={880}
                height={660}
                priority
                className="h-auto w-full"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white via-white/70 to-transparent p-6 text-sm text-slate-600 backdrop-blur md:text-base dark:from-slate-900/90 dark:via-slate-900/60 dark:text-slate-200">
                لوحة تحكم مرئية تلخص كل مشاريعك وإلهامك اليومي في مكان واحد.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
