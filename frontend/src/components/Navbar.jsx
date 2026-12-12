import { useEffect, useState } from "react";

const links = [
  ["Projects", "projects"],
  ["Focus", "focus"],
  ["Skills", "skills"],
  ["Ask", "ask"],
];

export default function Navbar({ name }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const ids = [...links.map((l) => l[1]), "contact"];
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => { const el = document.getElementById(id); el && io.observe(el); });
    return () => io.disconnect();
  }, []);

  const cls = (id) => `text-sm transition ${active === id ? "text-white" : "text-zinc-400 hover:text-white"}`;
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6" aria-label="Primary">
        <a href="#top" className="flex items-center gap-3 text-sm font-medium text-white">
          <img src="/profile-sm.jpg" alt="" className="h-8 w-8 rounded-full object-cover object-top ring-1 ring-line" />
          {name}
        </a>
        <ul className="hidden items-center gap-8 sm:flex">
          {links.map(([l, id]) => <li key={id}><a href={`#${id}`} className={cls(id)}>{l}</a></li>)}
          <li>
            <a href="#contact" className="rounded-md bg-white px-3.5 py-1.5 text-sm font-medium text-black transition hover:bg-zinc-200">Contact</a>
          </li>
        </ul>
        <button aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}
          className="grid h-10 w-10 place-items-center rounded-md border border-line text-zinc-300 sm:hidden">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>
      {open && (
        <ul className="border-t border-line bg-panel px-6 py-2 sm:hidden">
          {[...links, ["Contact", "contact"]].map(([l, id]) => (
            <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)} className="block border-b border-line/60 py-3.5 text-sm text-zinc-200 last:border-0">{l}</a></li>
          ))}
        </ul>
      )}
    </header>
  );
}
