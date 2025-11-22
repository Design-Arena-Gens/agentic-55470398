const faqs = [
  {
    question: "هل يعمل Mawj Studio على جميع الأجهزة؟",
    answer:
      "نعم. يمكنك استخدامه على الحاسب، التابلت، أو الهاتف عبر Notion، بالإضافة لنسخة PDF تفاعلية تدعم GoodNotes وNotability وNoteshelf."
  },
  {
    question: "هل التحديثات المستقبلية مجانية؟",
    answer:
      "كل من يشتري المنتج يحصل تلقائياً على تحديثات مدى الحياة. سنرسل لك بريدًا إلكترونياً يتضمن التغييرات وملفات التحميل الجديدة."
  },
  {
    question: "هل يمكن العمل مع الفريق؟",
    answer:
      "باقة الاستوديو وباقة الإطلاق تدعمان مشاركة المساحة مع الفريق، إضافة تعليقات مباشرة، وتتبع مساهمات كل عضو."
  },
  {
    question: "ماذا لو لم يناسبني المنتج؟",
    answer:
      "لدينا ضمان استرداد لمدة 14 يوماً. فقط راسلنا على support@mawj.studio وسنقوم بإرجاع المبلغ بالكامل."
  }
];

export function FAQSection() {
  return (
    <section className="bg-white py-24 dark:bg-slate-950">
      <div className="mx-auto max-w-5xl px-6 text-right">
        <h2 className="font-display text-3xl text-slate-900 sm:text-4xl dark:text-white">
          الأسئلة الأكثر شيوعاً
        </h2>
        <div className="mt-12 space-y-8">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm shadow-slate-100/40 dark:border-white/10 dark:bg-slate-900/60"
            >
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                {faq.question}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
