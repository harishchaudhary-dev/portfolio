function Portrait({ profile }) {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-accent/30 via-transparent to-accent2/25 blur-2xl" />
      <div className="relative overflow-hidden rounded-2xl border border-line bg-panel shadow-2xl shadow-black/50">
        <div className="flex items-center gap-1.5 border-b border-line bg-panel2 px-4 py-2.5">
          <i className="h-2.5 w-2.5 rounded-full bg-red-400/70" /><i className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" /><i className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
          <span className="ml-3 font-mono text-xs text-zinc-500">profile.jpg</span>
        </div>
        <img src="/profile.jpg" alt={profile.name} width="800" height="1000" fetchpriority="high" className="aspect-[4/5] w-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/95 via-ink/60 to-transparent p-5 pt-16">
          <p className="font-semibold text-white">{profile.name}</p>
          <p className="mt-0.5 font-mono text-xs text-accent2">{profile.title} · {profile.location.split(" · ")[0]}</p>
        </div>
      </div>
    </div>
  );
}

export default function Hero({ profile }) {
  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      <div className="grid-bg absolute inset-0" />
      <div className="absolute -top-24 left-1/3 h-72 w-[36rem] rounded-full bg-accent/15 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-20 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1 font-mono text-xs text-zinc-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent2" /> Open to AI engineering roles
          </span>
          <h1 className="mt-6 text-5xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl">
            {profile.name}
            <span className="mt-2 block bg-gradient-to-r from-accent to-accent2 bg-clip-text text-transparent">{profile.title}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-400">{profile.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="rounded-md bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:bg-zinc-200">View projects</a>
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="rounded-md border border-line bg-panel px-5 py-2.5 text-sm font-medium text-white transition hover:border-accent">GitHub ↗</a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="rounded-md px-5 py-2.5 text-sm text-zinc-400 transition hover:text-white">LinkedIn ↗</a>
          </div>
        </div>
        <Portrait profile={profile} />
      </div>
      <dl className="relative mx-auto grid max-w-6xl grid-cols-2 gap-px border-x border-t border-line bg-line md:grid-cols-4">
        {profile.stats.map((s) => (
          <div key={s.label} className="bg-panel p-5">
            <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">{s.label}</dt>
            <dd className="mt-1.5 font-mono text-xl text-white">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
