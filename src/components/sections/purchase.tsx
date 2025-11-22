"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Download, Mail, Rocket } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";

const formSchema = z.object({
  email: z
    .string()
    .min(1, "الرجاء إدخال بريد إلكتروني")
    .email("البريد الإلكتروني غير صالح"),
  intent: z
    .string()
    .min(1, "اختر الغاية الأساسية")
    .max(80, "الرجاء الاختصار بحدود 80 حرفاً")
});

type FormValues = z.infer<typeof formSchema>;

const intents = [
  "إطلاق منتج رقمي جديد",
  "تنظيم استوديو تصميم",
  "بناء نظام محتوى أسبوعي",
  "إدارة عمل حر بشكل احترافي"
];

export function PurchaseSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      intent: intents[0]
    }
  });

  const onSubmit = form.handleSubmit((values) => {
    setIsSubmitting(true);
    setTimeout(() => {
      toast.success("تم إرسال رابط التحميل إلى بريدك الإلكتروني ✨", {
        description: `تأكد من التحقق من صندوق الوارد والمجلد غير الهام.`
      });
      console.table(values);
      setIsSubmitting(false);
      form.reset({ email: "", intent: intents[0] });
    }, 1400);
  });

  return (
    <section
      id="purchase"
      className="relative overflow-hidden bg-gradient-to-tr from-brand via-brand-dark to-slate-900 py-24 text-white"
    >
      <div className="absolute inset-0 opacity-20">
        <div className="grid h-full grid-cols-12">
          {Array.from({ length: 12 }).map((_, index) => (
            <div key={index} className="border-l border-white/10" />
          ))}
        </div>
      </div>
      <div className="relative mx-auto flex max-w-5xl flex-col gap-12 px-6 text-right">
        <div className="flex flex-col items-end gap-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2 text-xs font-semibold">
            <Rocket className="h-4 w-4" /> تحميل فوري بعد الدفع
          </span>
          <h2 className="font-display text-3xl sm:text-4xl">
            جاهز للانطلاق؟ احصل على Mawj Studio الآن
          </h2>
          <p className="max-w-3xl text-lg text-slate-100">
            أرسل بريدك الإلكتروني لنرسل لك رابط الدفع الآمن والتحميل المباشر +
            دليل الاستخدام خلال دقائق.
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          className="grid gap-6 rounded-3xl border border-white/15 bg-white/10 p-8 backdrop-blur md:grid-cols-[1.2fr_0.8fr_auto]"
        >
          <label className="flex flex-col gap-2 text-sm font-semibold text-white">
            البريد الإلكتروني
            <div
              className={cn(
                "flex w-full items-center gap-3 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-base text-white",
                form.formState.errors.email && "border-red-300 bg-red-500/10"
              )}
            >
              <Mail className="h-5 w-5 opacity-70" />
              <input
                type="email"
                placeholder="name@email.com"
                {...form.register("email")}
                className="w-full bg-transparent text-white placeholder:text-white/50 focus:outline-none"
              />
            </div>
            {form.formState.errors.email && (
              <span className="text-xs text-rose-200">
                {form.formState.errors.email.message}
              </span>
            )}
          </label>

          <label className="flex flex-col gap-2 text-sm font-semibold text-white">
            هدفك الرئيسي
            <select
              {...form.register("intent")}
              className={cn(
                "w-full rounded-full border border-white/30 bg-white/10 px-5 py-3 text-base text-white focus:border-white focus:outline-none",
                form.formState.errors.intent && "border-red-300 bg-red-500/10"
              )}
            >
              {intents.map((intent) => (
                <option key={intent} value={intent} className="text-slate-900">
                  {intent}
                </option>
              ))}
            </select>
            {form.formState.errors.intent && (
              <span className="text-xs text-rose-200">
                {form.formState.errors.intent.message}
              </span>
            )}
          </label>

          <div className="flex items-end">
            <Button
              type="submit"
              className="h-full min-w-[180px] rounded-full bg-white text-brand hover:bg-white/90"
              disabled={isSubmitting}
            >
              {isSubmitting ? "جارٍ الإرسال..." : "أرسل رابط الدفع"}
              <Download className="mr-2 hidden h-4 w-4 sm:inline" />
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
