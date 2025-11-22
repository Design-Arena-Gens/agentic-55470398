const testimonials = [
  {
    name: "سارة المدني",
    title: "مصممة جرافيك ومدربة إبداع",
    quote:
      "Mawj Studio أصبح مرجعي الأساسي لتحويل الإلهام إلى مشاريع فعلية. أحببت جدا طقوس الإحماء الصباحية لأنها تضعني في مزاج الإنجاز فوراً.",
    result: "وفرت 6 ساعات أسبوعياً من التنظيم اليدوي."
  },
  {
    name: "عبدالله القحطاني",
    title: "رائد أعمال في مجال المحتوى",
    quote:
      "أخيراً أداة عربية تحترم طريقة تفكيرنا كمبدعين. أحببت نظام الكانبان لأنه مرتبط بالإلهام وليس مجرد مهام جامدة.",
    result: "ارتفع معدل تنفيذ الأفكار إلى 74٪ خلال شهر."
  },
  {
    name: "عبير العتيبي",
    title: "صانعة محتوى مرئي",
    quote:
      "المنتج أنقذني من التشتت بين أدوات كثيرة. الآن لدي أرشيف فكرة واضح، ومكتبة عملاء، وجدول نشر متكامل داخل مساحة واحدة.",
    result: "ضاعفت عدد الحملات المنجزة بدون ضغط."
  }
];

export function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden bg-slate-900 py-24 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(108,99,255,0.35),_transparent_60%)]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 text-right sm:items-end">
          <span className="inline-flex items-center rounded-full bg-white/10 px-5 py-2 text-sm font-semibold">
            قصص من مجتمعنا
          </span>
          <h2 className="font-display text-3xl sm:text-4xl">
            نتائج ملموسة من رواد الأعمال والمبدعين
          </h2>
          <p className="max-w-3xl text-lg text-slate-200">
            تم اختبار Mawj Studio لمدة ثلاثة أشهر مع مجموعة من المبدعين العرب. كل
            تحديث نضيفه مبني على ملاحظاتهم وتحدياتهم اليومية.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="flex h-full flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur"
            >
              <p className="text-sm leading-relaxed text-slate-100">
                “{testimonial.quote}”
              </p>
              <div className="space-y-2 text-sm text-slate-300">
                <p className="font-semibold text-white">{testimonial.name}</p>
                <p>{testimonial.title}</p>
              </div>
              <p className="mt-auto text-xs font-semibold uppercase tracking-wide text-brand-light">
                {testimonial.result}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
