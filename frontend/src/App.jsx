import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import Focus from "./components/Focus.jsx";
import AskAI from "./components/AskAI.jsx";
import Contact from "./components/Contact.jsx";
import Admin from "./components/Admin.jsx";

export default function App() {
  if (window.location.pathname.replace(/\/+$/, "") === "/admin") return <Admin />;
  return <Portfolio />;
}

function Portfolio() {
  const [data, setData] = useState(null);
  const [projects, setProjects] = useState({ projects: [], source: "" });
  const [error, setError] = useState(false);

  useEffect(() => {
    Promise.all([fetch("/api/profile").then((r) => r.json()), fetch("/api/projects").then((r) => r.json())])
      .then(([p, pr]) => { setData(p); setProjects(pr); })
      .catch(() => setError(true));
  }, []);

  if (error)
    return <div className="grid min-h-screen place-items-center text-sm">API unreachable — start the FastAPI server on :8000.</div>;
  if (!data) return <div className="grid min-h-screen place-items-center text-sm text-zinc-500">Loading…</div>;

  const { profile, skills, focus } = data;
  return (
    <>
      <Navbar name={profile.name} />
      <main>
        <Hero profile={profile} />
        <Projects projects={projects.projects} source={projects.source} />
        <Focus focus={focus} />
        <Skills skills={skills} />
        <AskAI />
        <Contact profile={profile} />
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-6 py-8 text-xs text-zinc-500 sm:flex-row">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span className="flex gap-5">
            <a className="transition hover:text-white" href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="transition hover:text-white" href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="transition hover:text-white" href={`mailto:${profile.email}`}>Email</a>
          </span>
        </div>
      </footer>
    </>
  );
}
