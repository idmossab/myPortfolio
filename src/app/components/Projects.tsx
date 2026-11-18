import { ArrowRight, Clapperboard, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import { projects, type Project } from "../../content/portfolio";
import { CaseStudy, easeOut } from "./CaseStudy";
import { ProjectLinks } from "./ProjectParts";

// Entry numbers within section 02.
const entryNumber = (project: Project) => `2.${projects.indexOf(project) + 1}`;
const icons: Record<string, typeof Clapperboard> = {
  content: Clapperboard,
  ecommerce: ShoppingBag,
};

export function Projects({ onOpen }: { onOpen: (project: Project) => void }) {
  const featured = projects.filter((project) => project.frame);
  const compact = projects.filter((project) => !project.frame);
  return (
    <section
      id="projects"
      className="projects-section page-width"
      aria-labelledby="projects-title"
    >
      <p className="section-overline">
        <span className="section-number">02</span>
        Selected work
        <span className="section-rule" aria-hidden="true" />
        <span className="section-reading">{projects.length} projects</span>
      </p>
      <div className="projects-heading">
        <h2 id="projects-title">
          Built around
          <br />
          real needs.
        </h2>
        <p>
          Independent products, practical
          <br className="desktop-break" /> tools, and marketing work.
        </p>
      </div>
      {featured.map((project) => (
        <CaseStudy
          key={project.id}
          project={project}
          number={entryNumber(project)}
          onOpen={onOpen}
        />
      ))}
      <div className="compact-work">
        <p className="compact-label">Marketing work</p>
        <div className="compact-grid">
          {compact.map((project, i) => {
            const Icon = icons[project.id] ?? Clapperboard;
            return (
              <motion.article
                key={project.id}
                className="compact-card"
                aria-labelledby={`${project.id}-title`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, ease: easeOut, delay: i * 0.08 }}
              >
                <div className="compact-top">
                  <span className="compact-icon" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <span className="case-label">
                    <span>{entryNumber(project)}</span>
                    {project.category}
                  </span>
                </div>
                <h3 id={`${project.id}-title`}>{project.title}</h3>
                <p className="compact-summary">{project.summary}</p>
                {project.metric && (
                  <p className="compact-metric">{project.metric}</p>
                )}
                <ProjectLinks links={project.entries[0].links} />
                <button className="compact-open" onClick={() => onOpen(project)}>
                  Details
                  <span className="contact-sr-only">: {project.title}</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
