import { useState } from "react";
import Section from "./Section.jsx";

const dot = { Python: "#3572A5", "Jupyter Notebook": "#DA5B0B", HTML: "#e34c26", JavaScript: "#f1e05a", TypeScript: "#3178c6" };

const Tag = ({ children }) => (
  <span className="rounded-md border border-line bg-panel2 px-2 py-0.5 text-[11px] text-zinc-400">{children}</span>
);

function Meta({ p }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-500">
      {p.language && (
        <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full" style={{ background: dot[p.language] || "#8b949e" }} />{p.language}</span>
      )}
      {p.updated && <span>Updated {p.updated}</span>}
    </div>
  );
}

function Links({ p }) {
  return (
    <div className="flex shrink-0 items-center gap-4 whitespace-nowrap text-sm">
      {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="text-accent2 transition hover:text-white">Live ↗</a>}
      <a href={p.github} target="_blank" rel="noreferrer" aria-label={`${p.name} source on GitHub`} className="text-zinc-300 transition hover:text-white">Source ↗</a>
    </div>
  );
}

function Featured({ p, n }) {
  return (
    <article className="group grid gap-5 border-b border-line py-8 transition first:border-t md:grid-cols-[3rem_1fr_auto] md:gap-8">
      <span className="font-mono text-sm text-zinc-600">{String(n).padStart(2, "0")}</span>
      <div>
        <p className="text-xs font-medium uppercase tracking-wider text-accent">{p.category}</p>
        <h3 className="mt-2 text-xl font-semibold text-white transition group-hover:text-accent sm:text-2xl">{p.name}</h3>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-zinc-400">{p.summary}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">{p.stack.map((s) => <Tag key={s}>{s}</Tag>)}</div>
        <div className="mt-4"><Meta p={p} /></div>
      </div>
      <div className="md:pt-1"><Links p={p} /></div>
    </article>
  );
}

function Compact({ p }) {
  return (
    <article className="flex flex-col rounded-xl border border-line bg-panel p-5 transition hover:border-zinc-600">
      <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">{p.category}</p>
      <h3 className="mt-2 font-semibold text-white">{p.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-400">{p.summary}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">{p.stack.slice(0, 4).map((s) => <Tag key={s}>{s}</Tag>)}</div>
      <div className="mt-auto flex flex-wrap items-end justify-between gap-x-3 gap-y-2 pt-5">
        <Meta p={p} /><Links p={p} />
      </div>
    </article>
  );
}

export default function Projects({ projects, source }) {
  const cats = ["All", ...new Set(projects.map((p) => p.category))];
  const [cat, setCat] = useState("All");
  const list = projects.filter((p) => cat === "All" || p.category === cat);
  const featured = list.filter((p) => p.featured);
  const rest = list.filter((p) => !p.featured);
  return (
    <Section id="projects" index="01" title="Selected work"
      lead="Systems I've built around retrieval, agents and evaluation. Every project links to its source and is kept in sync with my GitHub.">
      <div className="mb-8 flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by category">
        {cats.map((c) => (
          <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${cat === c ? "border-white bg-white text-black" : "border-line text-zinc-400 hover:border-zinc-600 hover:text-white"}`}>{c}</button>
        ))}
        <span className="ml-auto flex items-center gap-1.5 text-xs text-zinc-600">
          <i className={`h-1.5 w-1.5 rounded-full ${source === "github" ? "bg-accent2" : "bg-zinc-600"}`} />
          {source === "github" ? "Synced from GitHub" : "Offline snapshot"}
        </span>
      </div>

      {featured.length > 0 && <div>{featured.map((p, i) => <Featured key={p.id} p={p} n={i + 1} />)}</div>}

      {rest.length > 0 && (
        <>
          <h3 className="mb-5 mt-14 text-sm font-medium text-zinc-300">More projects</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{rest.map((p) => <Compact key={p.id} p={p} />)}</div>
        </>
      )}
    </Section>
  );
}
