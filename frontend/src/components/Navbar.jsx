import { useState } from "react";

const links = [
  ["projects", "#projects"],
  ["focus", "#focus"],
  ["skills", "#skills"],
  ["ask", "#ask"],
  ["contact", "#contact"],
];

export default function Navbar({ name, github }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/90 backdrop-blur">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="font-mono text-sm text-white">
          <img src="/profile-sm.jpg" alt="" className="mr-2.5 inline-block h-7 w-7 rounded-full border border-line object-cover object-top align-middle" />
          <span className="text-accent2">$</span> {name.split(" ")[0].toLowerCase()}
          <span className="caret ml-1" />
        </a>
        <ul className="hidden items-center gap-6 font-mono text-xs sm:flex">
          {links.map(([l, h]) => (
            <li key={h}><a href={h} className="text-zinc-400 transition hover:text-white">./{l}</a></li>
          ))}
          <li>
            <a href={github} target="_blank" rel="noreferrer" className="rounded border border-line px-3 py-1.5 text-zinc-300 transition hover:border-accent hover:text-white">GitHub ↗</a>
          </li>
        </ul>
        <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}
          className="grid h-10 w-10 place-items-center rounded-md border border-line text-zinc-300 sm:hidden">
          <span className="font-mono text-lg leading-none">{open ? "×" : "≡"}</span>
        </button>
      </nav>
      {open && (
        <ul className="border-t border-line bg-panel px-6 py-3 font-mono text-sm sm:hidden">
          {links.map(([l, h]) => (
            <li key={h}><a href={h} onClick={() => setOpen(false)} className="block py-3 text-zinc-300">./{l}</a></li>
          ))}
          <li><a href={github} target="_blank" rel="noreferrer" className="block py-3 text-accent">GitHub ↗</a></li>
        </ul>
      )}
    </header>
  );
}
