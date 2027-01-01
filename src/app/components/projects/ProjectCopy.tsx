import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import type { Project } from "../../../content/portfolio";
import { useI18n } from "../../i18n";
import { easeOut } from "../../motion";
import { EntryFacts, ProjectLinks } from "../ProjectParts";
import { ViewsResult } from "./ViewsResult";
import { entryNumber, type OpenProject } from "./projectOrder";

// Each line slides up into place, one after another.
const line = {
  hidden: { opacity: 0, y: 16 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.35, ease: easeOut } },
};

// The text side of a project: number, title, facts, links and the "details" button.
export function ProjectCopy({
  project,
  entry,
  onOpen,
  animate,
}: {
  project: Project;
  entry: number;
  onOpen: OpenProject;
  animate: boolean;
}) {
  const current = project.entries[entry];
  const { t } = useI18n();
  const ui = t.ui.projects;
  return (
    <motion.div
      className="project-copy"
      initial={animate ? "hidden" : false}
      animate="shown"
      exit={animate ? "exit" : undefined}
      variants={{
        hidden: {},
        shown: { transition: { staggerChildren: 0.06 } },
        exit: { opacity: 0, y: -16, transition: { duration: 0.2, ease: easeOut } },
      }}
    >
      <motion.p className="case-label" variants={line}>
        <span>{entryNumber(project)}</span>
        {project.category}
      </motion.p>
      <motion.h3 variants={line}>{project.title}</motion.h3>
      {project.entries.length > 1 && (
        <motion.p className="case-entry-name" variants={line}>
          {current.name}
        </motion.p>
      )}
      <motion.div variants={line}>
        {project.visual === "channels" ? (
          <>
            <p className="entry-problem">{t.aiContent.intro}</p>
            <ViewsResult />
          </>
        ) : (
          <EntryFacts entry={current} />
        )}
      </motion.div>
      <motion.div variants={line}>
        <ProjectLinks links={current.links} />
      </motion.div>
      {/* No details button for a placeholder with nothing more to show (Websites, for now). */}
      {project.entries.some((e) => e.built.length || e.shots.length) && (
        <motion.button className="case-details" variants={line} onClick={() => onOpen(project)}>
          {ui.details}
          <ArrowRight size={18} aria-hidden="true" />
        </motion.button>
      )}
    </motion.div>
  );
}
