import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import Focus from "./components/Focus.jsx";
import AskAI from "./components/AskAI.jsx";
import Contact from "./components/Contact.jsx";

export default function App() {
  const [data, setData] = useState(null);
  const [projects, setProjects] = useState({ projects: [], source: "" });
  const [error, setError] = useState(false);

  useEffect(() => {
    Promise.all([fetch("/api/profile").then((r) => r.json()), fetch("/api/projects").then((r) => r.json())])
      .then(([p, pr]) => { setData(p); setProjects(pr); })
      .catch(() => setError(true));
  }, []);

  if (error)
    return <div className="grid min-h-screen place-items-center font-mono text-sm">API unreachable — start the FastAPI server on :8000.</div>;
  if (!data) return <div className="grid min-h-screen place-items-center font-mono text-sm text-zinc-500">loading…</div>;

  const { profile, skills, focus } = data;
  return (
    <>
      <Navbar name={profile.name} github={profile.links.github} />
      <main>
        <Hero profile={profile} />
        <Projects projects={projects.projects} source={projects.source} />
        <Focus focus={focus} />
        <Skills skills={skills} />
        <AskAI />
        <Contact profile={profile} />
      </main>
      <footer className="border-t border-line py-8 text-center font-mono text-xs text-zinc-500">
        © {new Date().getFullYear()} {profile.name} · Projects synced from GitHub
      </footer>
    </>
  );
}
