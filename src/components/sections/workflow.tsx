const steps = [
  {
    title: "اكتشف طاقتك الإبداعية",
    description:
      "ابدأ بتحديد نوع المزاج الإبداعي لليوم واحصل على اقتراحات لأنشطة دافعة للإلهام مثل جلسة Moodboarding أو كتابة حرة."
  },
  {
    title: "نظم مشاريعك بسرعة",
    description:
      "اسحب المهام من لوحة الإلهام إلى مشروعك الحالي، حدد الأولويات، وتابع التقدم عبر نظام نقاط بسيط يريك مستوى نشاطك."
  },
  {
    title: "حلل أسبوعك بصرياً",
    description:
      "تابع ساعاتك الإبداعية، مصادر إلهامك، والنتائج التي حققتها. أعد ضبط خطتك للأسبوع القادم بضغطة زر واحدة."
  }
];

export function WorkflowSection() {
  return (
    <section className="bg-gradient-to-b from-white via-white to-brand-light/30 py-24 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 text-right">
        <div className="ml-auto max-w-2xl">
          <p className="font-display text-3xl text-slate-900 sm:text-4xl dark:text-white">
            ثلاث مراحل بسيطة تعيد التوازن بين الإلهام والتنفيذ
          </p>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            تم بناء مسار العمل ليعكس فطرة المبدع: تلتقط، تنظّم، ثم تتأمل النتائج.
            كل ذلك داخل مساحة رقمية واحدة تطمئنك بأن جميع أجزاء مشروعك في مكانها
            الصحيح.
          </p>
        </div>
        <div className="grid gap-10 md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="flex flex-col rounded-3xl border border-white/60 bg-white/90 p-8 backdrop-blur shadow-slate-200/60 dark:border-white/10 dark:bg-slate-900/80"
            >
              <span className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white text-lg font-semibold">
                {index + 1}
              </span>
              <h3 className="font-display text-2xl text-slate-900 dark:text-white">
                {step.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
