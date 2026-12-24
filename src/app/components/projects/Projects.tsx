import { useReducedMotion } from "motion/react";
import { useI18n } from "../../i18n";
import { useMediaQuery } from "../../useMediaQuery";
import { Zone01 } from "../zone01/Zone01";
import { MobileProducts } from "./MobileProducts";
import { SwipeCards } from "./SwipeCards";
import { Switcher } from "./Switcher";
import { projectCount, type OpenProject } from "./projectOrder";

// Section 02: heading, then the project switcher (900px+), swipe cards (768–899px) or phone tabs, then Zone01.
export function Projects({ onOpen }: { onOpen: OpenProject }) {
  const ui = useI18n().t.ui.projects;
  const wide = useMediaQuery("(min-width: 900px)");
  const phone = useMediaQuery("(max-width: 767px)");
  const reduce = useReducedMotion();
  return (
    <section id="projects" className="projects-section page-width" aria-labelledby="projects-title">
      <p className="section-overline">
        <span className="section-number">02</span>
        {ui.overline}
        <span className="section-rule" aria-hidden="true" />
        <span className="section-reading">{ui.count(projectCount)}</span>
      </p>
      <div className="projects-heading">
        <h2 id="projects-title">
          {ui.heading[0]}
          <br />
          {ui.heading[1]}
        </h2>
        <p>
          {ui.intro[0]}
          <br className="desktop-break" /> {ui.intro[1]}
        </p>
      </div>
      {wide ? (
        <Switcher pinned={!reduce} onOpen={onOpen} />
      ) : phone ? (
        <MobileProducts onOpen={onOpen} />
      ) : (
        <SwipeCards onOpen={onOpen} />
      )}
      <Zone01 number={`02.${projectCount + 1}`} />
    </section>
  );
}
