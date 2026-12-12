import { useEffect, useState } from "react";

const api = (path, opts) => fetch(`/api/admin${path}`, { cache: "no-store", ...opts });
const field = "w-full rounded-lg border border-line bg-panel px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-accent";

function Login({ onDone }) {
  const [f, setF] = useState({ email: "", password: "" });
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setErr("");
    const r = await api("/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) }).catch(() => null);
    setBusy(false);
    if (r?.ok) return onDone();
    const d = r ? await r.json().catch(() => ({})) : {};
    setErr(d.detail || "Couldn't reach the server.");
  }

  return (
    <div className="grid min-h-screen place-items-center px-6">
      <form onSubmit={submit} className="w-full max-w-sm space-y-4">
        <div className="mb-6 text-center">
          <img src="/profile-sm.jpg" alt="" className="mx-auto h-14 w-14 rounded-full object-cover object-top ring-1 ring-line" />
          <h1 className="mt-4 text-2xl font-semibold text-white">Admin sign in</h1>
          <p className="mt-1 text-sm text-zinc-500">Private area for portfolio messages.</p>
        </div>
        <input required type="email" autoComplete="username" aria-label="Email" className={field} placeholder="Email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
        <input required type="password" autoComplete="current-password" aria-label="Password" className={field} placeholder="Password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
        <button disabled={busy} className="w-full rounded-lg bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-zinc-200 disabled:opacity-50">
          {busy ? "Signing in…" : "Sign in"}
        </button>
        <p className="min-h-5 text-center text-sm text-red-400" aria-live="polite">{err}</p>
        <p className="text-center text-xs"><a href="/" className="text-zinc-500 transition hover:text-white">← Back to portfolio</a></p>
      </form>
    </div>
  );
}

function Inbox({ onLogout }) {
  const [msgs, setMsgs] = useState(null);

  async function load() {
    const r = await api("/messages").catch(() => null);
    if (r?.status === 401) return onLogout(false);
    const d = r?.ok ? await r.json().catch(() => []) : [];
    setMsgs(Array.isArray(d) ? d : []);
  }
  useEffect(() => { load(); }, []);

  async function del(id) {
    if (!confirm("Delete this message?")) return;
    await api(`/messages/${id}`, { method: "DELETE" });
    setMsgs((m) => m.filter((x) => x.id !== id));
  }
  async function out() { await api("/logout", { method: "POST" }); onLogout(true); }

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <header className="flex items-center justify-between border-b border-line pb-6">
        <div>
          <h1 className="text-2xl font-semibold text-white">Messages</h1>
          <p className="mt-1 text-sm text-zinc-500">{msgs ? `${msgs.length} total` : "Loading…"}</p>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <button onClick={load} className="rounded-md border border-line px-3.5 py-2 text-zinc-300 transition hover:border-zinc-600 hover:text-white">Refresh</button>
          <button onClick={out} className="rounded-md bg-white px-3.5 py-2 font-medium text-black transition hover:bg-zinc-200">Sign out</button>
        </div>
      </header>
      {msgs && msgs.length === 0 && <p className="py-16 text-center text-sm text-zinc-500">No messages yet.</p>}
      <ul className="divide-y divide-line">
        {msgs?.map((m) => (
          <li key={m.id} className="py-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-medium text-white">{m.name} <a className="ml-2 text-sm font-normal text-accent hover:text-white" href={`mailto:${m.email}?subject=Re: your message`}>{m.email}</a></p>
              <span className="text-xs text-zinc-600">{m.at ? new Date(m.at).toLocaleString() : "—"}</span>
            </div>
            <p className="mt-3 whitespace-pre-wrap text-[15px] leading-relaxed text-zinc-300">{m.message}</p>
            <div className="mt-4 flex gap-4 text-xs">
              <a className="text-zinc-400 transition hover:text-white" href={`mailto:${m.email}?subject=Re: your message`}>Reply</a>
              <button onClick={() => del(m.id)} className="text-zinc-600 transition hover:text-red-400">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Admin() {
  const [state, setState] = useState("checking"); // checking | out | in
  useEffect(() => { api("/me").then((r) => (r.ok ? r.json() : null)).then((d) => setState(d?.ok === true ? "in" : "out")).catch(() => setState("out")); }, []);
  if (state === "checking") return <div className="grid min-h-screen place-items-center text-sm text-zinc-500">Loading…</div>;
  return state === "in" ? <Inbox onLogout={() => setState("out")} /> : <Login onDone={() => setState("in")} />;
}
