import { useState } from "react";
import Section from "./Section.jsx";

export default function Contact({ profile }) {
  const [f, setF] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");
  const [err, setErr] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setStatus("sending");
    const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) }).catch(() => null);
    if (r?.ok) { setStatus("sent"); setF({ name: "", email: "", message: "" }); return; }
    const d = r ? await r.json().catch(() => ({})) : {};
    setErr(r?.status === 429 ? d.detail : r?.status === 422 ? "Please enter a valid email and a message of at least 5 characters." : "Couldn't send right now. Please email me directly:");
    setStatus("error");
  }

  const field = "w-full rounded-lg border border-line bg-panel px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-accent";
  const Row = ({ k, v, href }) => (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="flex items-center justify-between border-b border-line py-4 text-sm transition hover:text-white">
      <span className="text-zinc-500">{k}</span><span className="text-zinc-200">{v} ↗</span>
    </a>
  );
  return (
    <Section id="contact" index="05" title="Let's work together"
      lead="Open to AI engineering roles and projects involving RAG, agents and LLM evaluation. I usually reply within a day.">
      <div className="grid gap-12 md:grid-cols-2">
        <div className="border-t border-line">
          <Row k="Email" v={profile.email} href={`mailto:${profile.email}`} />
          <Row k="GitHub" v="harishchaudhary-dev" href={profile.links.github} />
          <Row k="LinkedIn" v="harishchaudhary-dev" href={profile.links.linkedin} />
          <p className="mt-6 text-sm text-zinc-500">{profile.location}</p>
        </div>
        <form onSubmit={submit} className="space-y-3" aria-label="Contact form">
          <input required aria-label="Name" className={field} placeholder="Name" value={f.name} onChange={set("name")} />
          <input required aria-label="Email" type="email" className={field} placeholder="Email" value={f.email} onChange={set("email")} />
          <textarea required minLength={5} aria-label="Message" rows={5} className={field} placeholder="How can I help?" value={f.message} onChange={set("message")} />
          <button disabled={status === "sending"} className="rounded-lg bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-zinc-200 disabled:opacity-50">
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
          <div aria-live="polite">
            {status === "sent" && <p className="text-sm text-accent2">Thanks! Your message was sent — I’ll reply to your email soon.</p>}
            {status === "error" && <p className="text-sm text-red-400">{err} <a className="underline" href={`mailto:${profile.email}`}>{profile.email}</a></p>}
          </div>
        </form>
      </div>
    </Section>
  );
}
