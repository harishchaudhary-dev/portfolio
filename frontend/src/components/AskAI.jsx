import { useState } from "react";
import Section from "./Section.jsx";

const suggestions = ["What RAG projects have you built?", "Which project uses MCP?", "How do you evaluate agents?"];

export default function AskAI() {
  const [q, setQ] = useState("");
  const [log, setLog] = useState([]);
  const [busy, setBusy] = useState(false);

  async function ask(question) {
    if (!question.trim() || busy) return;
    setBusy(true);
    setLog((l) => [...l, { role: "user", text: question }]);
    setQ("");
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question }) });
      const d = await r.json();
      setLog((l) => [...l, { role: "ai", text: d.answer || d.detail, sources: d.sources, mode: d.mode }]);
    } catch {
      setLog((l) => [...l, { role: "ai", text: "Request failed." }]);
    }
    setBusy(false);
  }

  return (
    <Section id="ask" eyebrow="04 / ask" title="Ask my portfolio">
      <p className="-mt-6 mb-6 max-w-xl text-sm text-zinc-400">
        A small RAG endpoint over this site's own content: retrieval first, then Claude generates a grounded answer with sources.
      </p>
      <div className="overflow-hidden rounded-xl border border-line bg-panel">
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
          <i className="h-2.5 w-2.5 rounded-full bg-zinc-700" /><i className="h-2.5 w-2.5 rounded-full bg-zinc-700" /><i className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="ml-3 font-mono text-xs text-zinc-500">POST /api/chat</span>
        </div>
        <div className="max-h-96 min-h-40 space-y-4 overflow-y-auto p-5 text-sm">
          {log.length === 0 && (
            <div className="flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button key={s} onClick={() => ask(s)} className="rounded-full border border-line px-3 py-1 text-xs text-zinc-400 hover:border-accent hover:text-white">{s}</button>
              ))}
            </div>
          )}
          {log.map((m, i) => (
            <div key={i} className={m.role === "user" ? "text-right" : ""}>
              <div className={`inline-block max-w-[90%] whitespace-pre-wrap rounded-lg px-3.5 py-2 text-left ${m.role === "user" ? "bg-accent/20 text-white" : "bg-ink"}`}>{m.text}</div>
              {m.sources?.length > 0 && (
                <div className="mt-1 font-mono text-[11px] text-zinc-500">sources: {m.sources.join(" · ")} · {m.mode}</div>
              )}
            </div>
          ))}
          {busy && <div className="font-mono text-xs text-zinc-500">thinking…</div>}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); ask(q); }} className="flex border-t border-line">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ask about projects, skills, tools…" maxLength={500}
            className="flex-1 bg-transparent px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-600" />
          <button disabled={busy} className="px-5 text-sm text-accent hover:text-white disabled:opacity-40">Send</button>
        </form>
      </div>
    </Section>
  );
}
