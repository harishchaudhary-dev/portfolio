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
    setErr(r?.status === 429 ? d.detail : r?.status === 422 ? "Please enter a valid email and a message of at least 5 characters." : "Couldn't send right now. Please email me directly instead.");
    setStatus("error");
  }

  const input = "w-full rounded-md border border-line bg-panel px-3.5 py-2.5 text-sm text-white outline-none focus:border-accent";
  return (
    <Section id="contact" eyebrow="05 / contact" title="Let's build something">
      <div className="grid gap-10 md:grid-cols-2">
        <div className="space-y-3 text-sm text-zinc-400">
          <p>Open to AI engineering roles and projects involving RAG, agents and LLM evaluation.</p>
          <p><a className="text-white hover:text-accent" href={`mailto:${profile.email}`}>{profile.email}</a></p>
          <p className="space-x-4">
            <a className="hover:text-white" href={profile.links.github}>GitHub ↗</a>
            <a className="hover:text-white" href={profile.links.linkedin}>LinkedIn ↗</a>
          </p>
        </div>
        <form onSubmit={submit} className="space-y-3">
          <input required className={input} placeholder="Name" value={f.name} onChange={set("name")} />
          <input required type="email" className={input} placeholder="Email" value={f.email} onChange={set("email")} />
          <textarea required minLength={5} rows={4} className={input} placeholder="Message" value={f.message} onChange={set("message")} />
          <button disabled={status === "sending"} className="rounded-md bg-white px-5 py-2.5 text-sm font-medium text-black hover:bg-zinc-200 disabled:opacity-50">
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
          {status === "sent" && <p className="text-sm text-accent2">Thanks! Your message was sent — I’ll reply to your email soon.</p>}
          {status === "error" && <p className="text-sm text-red-400">{err} <a className="underline" href={`mailto:${profile.email}`}>{profile.email}</a></p>}
        </form>
      </div>
    </Section>
  );
}
