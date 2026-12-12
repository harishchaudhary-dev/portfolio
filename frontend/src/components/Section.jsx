export default function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-16 px-6 py-20">
      <p className="font-mono text-xs text-accent2">
        <span className="text-zinc-600">// </span>{eyebrow}
      </p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white">{title}</h2>
      <div className="mt-9">{children}</div>
    </section>
  );
}
