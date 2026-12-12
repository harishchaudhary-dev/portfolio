import Section from "./Section.jsx";

export default function Focus({ focus }) {
  return (
    <Section id="focus" index="02" title="What I build"
      lead="The areas where I spend my time, each backed by projects above.">
      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
        {focus.map((f, i) => (
          <div key={f.title} className="bg-panel p-7 transition hover:bg-panel2">
            <span className="font-mono text-xs text-zinc-600">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-3 text-lg font-semibold text-white">{f.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-zinc-400">{f.text}</p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {f.tags.map((t) => <span key={t} className="rounded-md border border-line bg-ink px-2 py-0.5 text-[11px] text-zinc-400">{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
