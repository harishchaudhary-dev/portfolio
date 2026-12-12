import { useState } from "react";
import Section from "./Section.jsx";

const dot = { Python: "#3572A5", "Jupyter Notebook": "#DA5B0B", HTML: "#e34c26", JavaScript: "#f1e05a", TypeScript: "#3178c6" };

function Tag({ children }) {
  return <span className="rounded border border-line bg-ink px-2 py-0.5 font-mono text-[11px] text-zinc-400">{children}</span>;
}

function Card({ p }) {
  return (
    <article className={`group flex flex-col rounded-xl border border-line bg-panel p-6 transition hover:-translate-y-0.5 hover:border-accent/60 ${p.featured ? "md:col-span-2" : ""}`}>
      <div className="flex items-center justify-between gap-3 font-mono text-[11px] text-zinc-500">
        <span className="uppercase tracking-wider text-accent2">{p.category}</span>
        {p.featured && <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-accent">featured</span>}
      </div>
      <h3 className="mt-3 text-lg font-semibold text-white">{p.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-400">{p.summary}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">{p.stack.map((s) => <Tag key={s}>{s}</Tag>)}</div>
      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5 font-mono text-xs">
        {p.language && (
          <span className="flex items-center gap-1.5 text-zinc-500">
            <i className="h-2.5 w-2.5 rounded-full" style={{ background: dot[p.language] || "#8b949e" }} />{p.language}
          </span>
        )}
        {p.updated && <span className="text-zinc-600">updated {p.updated}</span>}
        <span className="ml-auto flex gap-4">
          {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="text-accent2 hover:text-white">live ↗</a>}
          <a href={p.github} target="_blank" rel="noreferrer" className="text-zinc-300 hover:text-white">source ↗</a>
        </span>
      </div>
    </article>
  );
}

export default function Projects({ projects, source }) {
  const cats = ["All", ...new Set(projects.map((p) => p.category))];
  const [cat, setCat] = useState("All");
  const shown = projects
    .filter((p) => cat === "All" || p.category === cat)
    .sort((a, b) => b.featured - a.featured);
  return (
    <Section id="projects" eyebrow="01 / projects" title="Selected work">
      <div className="-mt-4 mb-6 flex flex-wrap items-center gap-2">
        {cats.map((c) => (
          <button key={c} onClick={() => setCat(c)}
            className={`rounded-full border px-3 py-1 font-mono text-xs transition ${cat === c ? "border-accent bg-accent/15 text-white" : "border-line text-zinc-400 hover:border-zinc-600 hover:text-white"}`}>{c}</button>
        ))}
        <span className="ml-auto font-mono text-[11px] text-zinc-600">{source === "github" ? "● synced from GitHub" : "○ offline snapshot"}</span>
      </div>
      <div className="grid gap-5 md:grid-cols-2">{shown.map((p) => <Card key={p.id} p={p} />)}</div>
    </Section>
  );
}
