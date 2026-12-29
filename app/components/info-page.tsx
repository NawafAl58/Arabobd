type Props = {
  eyebrow: string;
  title: string;
  intro: string;
  sections: { title: string; body: string }[];
};

export function InfoPage({ eyebrow, title, intro, sections }: Props) {
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-5 pb-16 pt-10 sm:px-8 sm:pt-14">
      <div className="rounded-3xl border border-[#1E293B] bg-[#111827] px-6 py-8 text-white sm:px-9 sm:py-10">
        <p className="text-sm font-semibold text-amber-400">{eyebrow}</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight">{title}</h1>
        <p className="mt-4 max-w-2xl text-sm leading-8 text-slate-300">{intro}</p>
      </div>
      <div className="mt-6 space-y-4">
        {sections.map((section) => (
          <section key={section.title} className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-7">
            <h2 className="text-lg font-bold text-stone-900">{section.title}</h2>
            <p className="mt-3 text-sm leading-8 text-stone-600">{section.body}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
