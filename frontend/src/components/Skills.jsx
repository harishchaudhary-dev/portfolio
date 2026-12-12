import Section from "./Section.jsx";

export default function Skills({ skills }) {
  return (
    <Section id="skills" index="03" title="Stack & tooling" lead="What I reach for day to day.">
      <dl className="divide-y divide-line border-y border-line">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group} className="grid gap-3 py-5 sm:grid-cols-[13rem_1fr] sm:gap-8">
            <dt className="text-sm font-medium text-white">{group}</dt>
            <dd className="flex flex-wrap gap-2">
              {items.map((s) => (
                <span key={s} className="rounded-md border border-line bg-panel px-2.5 py-1 text-xs text-zinc-300">{s}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
