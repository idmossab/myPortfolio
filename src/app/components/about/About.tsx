import { useState } from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { portrait, profile } from "../../../content/portfolio";
import { useI18n } from "../../i18n";
import { easeOut } from "../../motion";
import { useMediaQuery } from "../../useMediaQuery";
import { CvMenu } from "./CvMenu";
import { JourneyPanel } from "./JourneyPanel";
import { PathRuler } from "./PathRuler";
import { SocialLinks } from "./SocialLinks";

// Each line of the text column fades up, one after another.
const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.45, ease: easeOut } },
};

export function About() {
  const { t } = useI18n();
  const about = t.about;
  const [journeyOpen, setJourneyOpen] = useState(false);
  // Phones: the card sits under the intro instead of in its own column.
  const phone = useMediaQuery("(max-width: 767px)");
  const card = (
        <div className="about-identity-card">
          <img
            className="about-portrait"
            src={portrait.src}
            srcSet={portrait.srcSet}
            sizes="(max-width: 767px) 110px, 40vw"
            alt={about.portraitAlt}
            width={portrait.width}
            height={portrait.height}
            loading="lazy"
            decoding="async"
          />
          <div className="about-identity-panel">
            <h3>{profile.fullName}</h3>
            <p className="about-role">{profile.role}</p>
            <p className="location about-location">
              <MapPin size={17} aria-hidden="true" />
              {t.profile.location}
            </p>
            <SocialLinks name={profile.fullName} email={profile.email} />
          </div>
        </div>
  );
  return (
    <section id="about" className="about-section page-width" aria-labelledby="about-title">
      <div className="about-composition">
        {!phone && card}
        <motion.div
          className="about-content"
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.25 }}
          variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.07 } } }}
        >
          <motion.p className="section-overline about-overline" variants={fadeUp}>
            <span className="section-number">03</span>
            {about.label}
            <span className="section-rule" aria-hidden="true" />
            <span className="section-reading">{t.ui.about.present}</span>
          </motion.p>
          <motion.h2 id="about-title" className="about-title" variants={fadeUp}>
            {about.heading[0]}
            <span>{about.heading[1]}</span>
          </motion.h2>
          <motion.p className="about-intro" variants={fadeUp}>
            {about.introduction}
          </motion.p>
          {phone && card}
          <motion.p className="about-disciplines" variants={fadeUp}>
            {about.disciplines.join(" / ")}
          </motion.p>
          <motion.div className="about-actions" variants={fadeUp}>
            <button className="about-journey-button" onClick={() => setJourneyOpen(true)}>
              {t.ui.about.journey}
              <ArrowRight size={18} aria-hidden="true" />
            </button>
            <CvMenu />
          </motion.div>
          <motion.div variants={fadeUp}>
            <PathRuler />
          </motion.div>
        </motion.div>
      </div>
      <JourneyPanel open={journeyOpen} onClose={() => setJourneyOpen(false)} />
    </section>
  );
}
