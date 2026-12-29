export type CodeFaqItem = { question: string; answer: string };

export function CodeFaq({ code, items }: { code: string; items: CodeFaqItem[] }) {
  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-7">
      <h2 className="text-xl font-bold text-stone-900">أسئلة شائعة حول كود {code}</h2>
      <div className="mt-4 divide-y divide-stone-200">
        {items.map((item) => (
          <details key={item.question} className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-stone-800 marker:hidden">
              {item.question}
              <span aria-hidden="true" className="text-amber-600 transition group-open:rotate-45">＋</span>
            </summary>
            <p className="mt-3 text-sm leading-8 text-stone-600">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
