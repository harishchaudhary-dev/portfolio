import Section from "./Section.jsx";

export default function Focus({ focus }) {
  return (
    <Section id="focus" eyebrow="02 / focus" title="What I build">
      <div className="grid gap-5 md:grid-cols-2">
        {focus.map((f, i) => (
          <div key={f.title} className="rounded-xl border border-line bg-panel p-6">
            <span className="font-mono text-xs text-zinc-600">0{i + 1}</span>
            <h3 className="mt-1 font-semibold text-white">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">{f.text}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {f.tags.map((t) => <span key={t} className="rounded border border-line bg-ink px-2 py-0.5 font-mono text-[11px] text-zinc-400">{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
