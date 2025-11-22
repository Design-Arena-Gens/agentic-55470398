import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { BrainCircuit, CalendarCheck, Infinity, Sparkles } from "lucide-react";

const features = [
  {
    title: "لوحة إلهام ذكية",
    description:
      "اجمع مصادر الإلهام، صوّر أفكارك، وأضف ملاحظات صوتية تُحوَّل إلى مهام واضحة.",
    icon: Sparkles,
    vibe: "from-brand/20 via-brand/10 to-transparent"
  },
  {
    title: "إدارة مشاريع مرنة",
    description:
      "تابع تقدم المشاريع أسبوعياً، حدد أولوياتك بعرض كانبان، واحصل على تنبيهات تلقائية.",
    icon: CalendarCheck,
    vibe: "from-[#FF9A8B]/30 via-[#FF99AC]/10 to-transparent"
  },
  {
    title: "نظام طقوس الإنتاجية",
    description:
      "خطط ليومك بثلاث خطوات: نوايا اليوم، طقس الإحماء الإبداعي، ولحظة التفريغ قبل النوم.",
    icon: BrainCircuit,
    vibe: "from-[#4BD0C9]/30 via-[#A1F0E1]/10 to-transparent"
  },
  {
    title: "دعم التحديثات مدى الحياة",
    description:
      "جميع المشترين يحصلون على تحديثات مجانية مستمرة وإضافات حصرية للمحتوى.",
    icon: Infinity,
    vibe: "from-[#FFD966]/30 via-[#FFF2B6]/10 to-transparent"
  }
];

export function FeaturesSection() {
  return (
    <section id="features" className="bg-white py-20 dark:bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6">
        <div className="max-w-3xl text-right">
          <Badge className="bg-brand/10 text-brand-dark dark:text-brand">
            لماذا Mawj Studio؟
          </Badge>
          <h2 className="mt-6 font-display text-3xl text-slate-900 sm:text-4xl dark:text-white">
            تجربة رقمية تحترم طموحك الإبداعي وتضعك في حالة تدفق مستمرة
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            صممنا هذا المنتج من خلال مقابلات مع أكثر من 40 مبدعاً عربياً. ركزنا
            على بناء بيئة عمل رقمية تتكيف مع أوقاتك وتدعم مزاجك المتغير وتدفعك
            إلى الإكتمال، وليس الكمال.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-10 shadow-lg shadow-slate-100/60 transition hover:-translate-y-1 hover:border-brand/30 dark:border-white/10 dark:bg-slate-900/60 dark:shadow-brand/10"
            >
              <div
                className={cn(
                  "pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100",
                  "bg-gradient-to-br",
                  feature.vibe
                )}
              />
              <div className="relative">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10 text-brand dark:bg-white/10 dark:text-white">
                  <feature.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 font-display text-2xl text-slate-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
