import { useState } from "react";
import { MotionConfig } from "motion/react";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { ProjectDialog } from "./components/ProjectDialog";
import { ScrollGauge } from "./components/ScrollGauge";
import { useSectionMotion } from "./useSectionMotion";
import type { Project } from "../content/portfolio";

export default function App() {
  const [project, setProject] = useState<Project | null>(null);
  useSectionMotion();
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navigation />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Projects onOpen={setProject} />
        <About />
        <Contact />
      </main>
      <ScrollGauge />
      <ProjectDialog project={project} onClose={() => setProject(null)} />
    </MotionConfig>
  );
}
