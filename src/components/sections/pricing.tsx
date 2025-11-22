import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "الباقة الأساسية",
    price: "49",
    tagline: "للصنّاع الأفراد الذين يريدون مساحة عمل متوازنة",
    features: [
      "دفتر يومي + أسبوعي مع قوالب جاهزة",
      "لوحة إلهام مع روابط سريعة وملفات",
      "نظام تتبع تقدم من 3 مستويات",
      "دليل بدء سريع + فيديوهات تعليمية"
    ],
    cta: "تحميل فوري"
  },
  {
    name: "باقة الاستوديو",
    price: "89",
    tagline: "لفرق العمل الصغيرة التي تحتاج إلى تعاون متزامن",
    features: [
      "كل ما في الباقة الأساسية",
      "لوحة إدارة عملاء متقدمة",
      "نظام ملاحظات صوتية يتحول لمهام",
      "مساحة مراجعات مع تعليقات الفريق",
      "تراخيص استخدام لخمسة أعضاء"
    ],
    highlight: true,
    cta: "اشتر الآن"
  },
  {
    name: "باقة الإطلاق",
    price: "129",
    tagline: "مشاريع الإطلاق الرقمية بحملات متكاملة",
    features: [
      "كل ما في باقة الاستوديو",
      "مخطط إطلاق من 6 مراحل",
      "قوالب صفحات هبوط متكاملة",
      "نظام تتبع أداء المحتوى",
      "جلسة تهيئة مباشرة لمدة 60 دقيقة"
    ],
    cta: "ابدأ رحلتك"
  }
];

export function PricingSection() {
  return (
    <section id="pricing" className="bg-white py-24 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-end gap-5 text-right">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-light/60 px-5 py-2 text-xs font-semibold text-brand-dark dark:bg-white/10 dark:text-white">
            <Sparkles className="h-4 w-4" /> اختر المساحة التي تناسبك
          </span>
          <h2 className="font-display text-3xl text-slate-900 sm:text-4xl dark:text-white">
            خطط مرنة تضمن لك الوصول للتحديثات مدى الحياة
          </h2>
          <p className="max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            جميع الباقات تأتي مع ضمان استرداد لمدة 14 يوماً إذا لم تشعر بفرق واضح
            في طريقة تنظيم عملك الإبداعي.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex h-full flex-col gap-8 rounded-3xl border p-10 text-right transition ${
                plan.highlight
                  ? "border-brand/60 bg-brand text-white shadow-[0_20px_60px_rgba(108,99,255,0.25)]"
                  : "border-slate-200/80 bg-white shadow-lg shadow-slate-100/60 dark:border-white/10 dark:bg-slate-900/70 dark:shadow-brand/10"
              }`}
            >
              <div className="space-y-4">
                <h3 className="font-display text-2xl">{plan.name}</h3>
                <p className={plan.highlight ? "text-slate-100/90" : "text-slate-600 dark:text-slate-300"}>
                  {plan.tagline}
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold leading-none">
                    {plan.price}
                  </span>
                  <span className="text-sm font-semibold">
                    دولار لمرة واحدة
                  </span>
                </div>
              </div>
              <ul
                className={`space-y-3 text-sm ${
                  plan.highlight ? "text-slate-100/90" : "text-slate-600 dark:text-slate-300"
                }`}
              >
                {plan.features.map((feature) => (
                  <li key={feature} className="leading-relaxed">
                    • {feature}
                  </li>
                ))}
              </ul>
              <Button
                asChild
                variant={plan.highlight ? "ghost" : "default"}
                className={`w-full ${
                  plan.highlight
                    ? "bg-white text-brand hover:bg-white/90"
                    : "min-w-[160px]"
                }`}
              >
                <Link href="#purchase">{plan.cta}</Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
