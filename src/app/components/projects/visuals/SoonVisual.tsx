import { Globe } from "lucide-react";
import type { Project } from "../../../../content/portfolio";

// Placeholder for a project with nothing to show yet: its name and "Coming soon", no fake screenshots.
export function SoonVisual({ project }: { project: Project }) {
  return (
    <div className="stats-visual">
      <p className="stats-visual-label">
        <Globe size={16} aria-hidden="true" />
        {project.title}
      </p>
      <p className="soon-visual-text">{project.category}</p>
    </div>
  );
}
