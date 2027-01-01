import { useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { Projects } from "./components/projects/Projects";
import { About } from "./components/about/About";
import { Contact } from "./components/Contact";
import { LogoBar } from "./components/LogoBar";
import { ProjectDialog } from "./components/ProjectDialog";
import { useSectionMotion } from "./useSectionMotion";
import { useI18n } from "./i18n";

export default function App() {
  const { t } = useI18n();
  // Keep the id, so an open panel follows a language switch.
  const [projectId, setProjectId] = useState<string | null>(null);
  const project = t.projects.find((p) => p.id === projectId) ?? null;
  useSectionMotion();
  // The browser looks for #contact before React has rendered it, so a shared section link needs a second try.
  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        {t.ui.skip}
      </a>
      <Navigation />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Projects onOpen={(p) => setProjectId(p.id)} />
        <About />
        <Contact />
      </main>
      <LogoBar />
      <ProjectDialog project={project} onClose={() => setProjectId(null)} />
    </MotionConfig>
  );
}
