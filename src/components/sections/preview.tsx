import Image from "next/image";

const previews = [
  {
    title: "طقوس البدء الإبداعي",
    description:
      "ابدأ يومك بمساحة مخصصة لتثبيت نواياك، اختيار طقس الإحماء، وتحديد مؤشرات الطاقة المتوقعة.",
    src: "/preview-ritual.svg"
  },
  {
    title: "لوحة الإلهام المجمّعة",
    description:
      "ارفع لقطات الشاشة وروابط مصادر الإلهام، صنّفها بالألوان، ثم حولها لاحقاً إلى مهام واضحة.",
    src: "/preview-inspiration.svg"
  },
  {
    title: "لوحة القيادة الشاملة",
    description:
      "راجع تقدم مشاريعك، سجلات العملاء، وخطط الإطلاق القادمة بواجهة بصرية سهلة التخصيص.",
    src: "/preview-dashboard.svg"
  }
];

export function PreviewSection() {
  return (
    <section id="preview" className="bg-white py-24 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 text-right sm:items-end">
          <h2 className="font-display text-3xl text-slate-900 sm:text-4xl dark:text-white">
            تصفح أبرز الصفحات قبل التحميل
          </h2>
          <p className="max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            كل صفحة قابلة للتخصيص الكامل داخل Notion أو GoodNotes. يمكنك إعادة
            ترتيب الأقسام، إضافة حقول جديدة، وتغيير الألوان لتلائم هويتك
            الشخصية أو هوية فريقك.
          </p>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {previews.map((preview) => (
            <div
              key={preview.title}
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-lg shadow-slate-100 transition hover:-translate-y-2 hover:shadow-2xl dark:border-white/10 dark:bg-slate-900/60 dark:shadow-brand/10"
            >
              <div className="relative h-64 overflow-hidden bg-slate-50 dark:bg-slate-900">
                <Image
                  src={preview.src}
                  alt={preview.title}
                  fill
                  sizes="(min-width: 1024px) 320px, (min-width: 768px) 33vw, 100vw"
                  className="object-cover object-top transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-8 text-right">
                <h3 className="font-display text-xl text-slate-900 dark:text-white">
                  {preview.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {preview.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
