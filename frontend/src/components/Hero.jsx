const Arrow = () => <span aria-hidden="true">↗</span>;

export default function Hero({ profile }) {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="hero-glow absolute inset-0" />
      <div className="dotgrid absolute inset-0" />
      <div className="relative mx-auto grid max-w-5xl items-center gap-14 px-6 pb-16 pt-16 sm:pt-24 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-panel/80 px-3 py-1 text-xs text-zinc-400">
            <span className="relative flex h-1.5 w-1.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent2 opacity-60" /><span className="relative h-1.5 w-1.5 rounded-full bg-accent2" /></span>
            Open to AI engineering roles
          </span>
          <h1 className="mt-7 text-[2.6rem] font-semibold leading-[1.05] text-white sm:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-3 text-2xl font-medium text-accent sm:text-3xl">{profile.title}</p>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-zinc-400">{profile.tagline}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="rounded-md bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:bg-zinc-200">View projects</a>
            <a href="#contact" className="rounded-md border border-line bg-panel px-5 py-2.5 text-sm font-medium text-white transition hover:border-zinc-600">Get in touch</a>
            <span className="mx-1 hidden h-5 w-px bg-line sm:block" />
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="text-sm text-zinc-400 transition hover:text-white">GitHub <Arrow /></a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="text-sm text-zinc-400 transition hover:text-white">LinkedIn <Arrow /></a>
          </div>
        </div>

        <figure className="relative mx-auto w-full max-w-[19rem] lg:max-w-none">
          <div className="absolute -inset-2 rounded-[1.6rem] bg-gradient-to-br from-accent/25 to-accent2/15 blur-2xl" />
          <div className="relative overflow-hidden rounded-2xl border border-line bg-panel">
            <img src="/profile.jpg" alt={`Portrait of ${profile.name}`} width="800" height="1000" fetchpriority="high" className="aspect-[4/5] w-full object-cover" />
          </div>
          <figcaption className="absolute -bottom-4 left-4 right-4 flex items-center justify-between rounded-xl border border-line bg-panel/95 px-4 py-3 text-xs backdrop-blur">
            <span className="font-medium text-white">{profile.title}</span>
            <span className="text-zinc-500">{profile.location.split(" · ")[0]}</span>
          </figcaption>
        </figure>
      </div>

      <dl className="relative mx-auto grid max-w-5xl grid-cols-2 border-t border-line px-6 sm:grid-cols-4">
        {profile.stats.map((s, i) => (
          <div key={s.label} className={`py-6 ${i % 2 ? "pl-6" : ""} ${i > 1 ? "border-t border-line sm:border-t-0" : ""} ${i ? "sm:border-l sm:border-line sm:pl-6" : ""}`}>
            <dd className="text-xl font-semibold text-white">{s.value}</dd>
            <dt className="mt-1 text-xs text-zinc-500">{s.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}
