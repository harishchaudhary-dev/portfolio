import { useEffect, useRef, useState } from "react";
import Section from "./Section.jsx";

const suggestions = ["What RAG projects have you built?", "Which project uses MCP?", "How do you evaluate agents?"];

export default function AskAI() {
  const [q, setQ] = useState("");
  const [log, setLog] = useState([]);
  const [busy, setBusy] = useState(false);
  const end = useRef(null);
  useEffect(() => { log.length && end.current?.scrollIntoView({ block: "nearest" }); }, [log, busy]);

  async function ask(question) {
    if (!question.trim() || busy) return;
    setBusy(true);
    setLog((l) => [...l, { role: "user", text: question }]);
    setQ("");
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question }) });
      const d = await r.json();
      setLog((l) => [...l, { role: "ai", text: d.answer || d.detail || "No answer.", sources: d.sources, mode: d.mode }]);
    } catch {
      setLog((l) => [...l, { role: "ai", text: "Request failed. Please try again." }]);
    }
    setBusy(false);
  }

  return (
    <Section id="ask" index="04" title="Ask my portfolio"
      lead="A small retrieval endpoint over this site's own content. Ask about projects, tools or approach and it answers with sources.">
      <div className="overflow-hidden rounded-2xl border border-line bg-panel">
        <div className="flex items-center justify-between border-b border-line px-5 py-3 text-xs text-zinc-500">
          <span className="font-mono">POST /api/chat</span>
          <span className="flex items-center gap-1.5"><i className="h-1.5 w-1.5 rounded-full bg-accent2" />Online</span>
        </div>
        <div className="max-h-[26rem] min-h-44 space-y-4 overflow-y-auto p-5 text-sm" aria-live="polite">
          {log.length === 0 && (
            <div>
              <p className="mb-3 text-zinc-500">Try a question:</p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button key={s} onClick={() => ask(s)} className="rounded-full border border-line px-3.5 py-1.5 text-xs text-zinc-300 transition hover:border-accent hover:text-white">{s}</button>
                ))}
              </div>
            </div>
          )}
          {log.map((m, i) => (
            <div key={i} className={m.role === "user" ? "text-right" : ""}>
              <div className={`inline-block max-w-[92%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-left leading-relaxed ${m.role === "user" ? "bg-white text-black" : "border border-line bg-ink text-zinc-300"}`}>{m.text}</div>
              {m.sources?.length > 0 && <div className="mt-1.5 text-[11px] text-zinc-600">Sources: {m.sources.join(" · ")}</div>}
            </div>
          ))}
          {busy && <div className="text-xs text-zinc-500">Thinking…</div>}
          <div ref={end} />
        </div>
        <form onSubmit={(e) => { e.preventDefault(); ask(q); }} className="flex border-t border-line">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ask about projects, skills, tools…" maxLength={500} aria-label="Your question"
            className="flex-1 bg-transparent px-5 py-4 text-sm text-white outline-none placeholder:text-zinc-600" />
          <button disabled={busy} className="px-6 text-sm font-medium text-accent transition hover:text-white disabled:opacity-40">Send</button>
        </form>
      </div>
    </Section>
  );
}
