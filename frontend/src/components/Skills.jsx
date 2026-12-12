import Section from "./Section.jsx";

export default function Skills({ skills }) {
  return (
    <Section id="skills" eyebrow="03 / skills" title="Stack & tooling">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group} className="rounded-xl border border-line bg-panel p-5">
            <h3 className="font-mono text-xs uppercase tracking-wider text-accent2">{group}</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {items.map((s) => (
                <span key={s} className="rounded-md border border-line bg-ink px-2.5 py-1 text-xs text-zinc-300">{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
