import { useEffect, useRef } from "react";

export function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) { el?.classList.add("in"); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }, { threshold: 0.08 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

export default function Section({ id, index, title, lead, children }) {
  const ref = useReveal();
  return (
    <section id={id} className="scroll-mt-16 border-t border-line">
      <div ref={ref} className="reveal mx-auto max-w-5xl px-6 py-24">
        <div className="mb-12 grid gap-4 md:grid-cols-[1fr_1.2fr] md:items-end">
          <div>
            <p className="font-mono text-xs text-zinc-500">{index}</p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
          </div>
          {lead && <p className="max-w-md text-[15px] leading-relaxed text-zinc-400 md:justify-self-end">{lead}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
