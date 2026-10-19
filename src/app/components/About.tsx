import {
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { about, profile } from "../../content/portfolio";

export function SocialLinks({
  labels = false,
  name = profile.name,
  email = profile.email,
}: {
  labels?: boolean;
  name?: string;
  email?: string;
}) {
  return (
    <div className={labels ? "social-links with-labels" : "social-links"}>
      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${name} on GitHub`}
      >
        <Github size={23} aria-hidden="true" />
        {labels && "GitHub"}
      </a>
      <a
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${name} on LinkedIn`}
      >
        <Linkedin size={23} aria-hidden="true" />
        {labels && "LinkedIn"}
      </a>
      {!labels && (
        <a href={`mailto:${email}`} aria-label={`Email ${name}`}>
          <Mail size={23} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
function BackgroundColumn({
  title,
  entries,
}: {
  title: string;
  entries: { title: string; detail: string }[];
}) {
  return (
    <div className="about-background-column">
      <h3>{title}</h3>
      <ul>
        {entries.map((entry) => (
          <li key={entry.title}>
            <p className="about-entry-title">{entry.title}</p>
            <p className="about-entry-detail">{entry.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CvActions() {
  return (
    <div className="about-cv">
      <div className="about-cv-actions">
        {profile.cv ? (
          <>
            <a
              className="about-cv-button about-cv-primary"
              href={profile.cv}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FileText size={19} aria-hidden="true" />
              View CV
            </a>
            <a className="about-cv-button" href={profile.cv} download>
              <Download size={19} aria-hidden="true" />
              Download CV
            </a>
          </>
        ) : (
          <>
            <button
              className="about-cv-button about-cv-primary"
              type="button"
              disabled
              aria-describedby="about-cv-status"
            >
              <FileText size={19} aria-hidden="true" />
              View CV
            </button>
            <button
              className="about-cv-button"
              type="button"
              disabled
              aria-describedby="about-cv-status"
            >
              <Download size={19} aria-hidden="true" />
              Download CV
            </button>
          </>
        )}
      </div>
      {!profile.cv && <p id="about-cv-status">{about.cvUnavailable}</p>}
    </div>
  );
}

export function About() {
  return (
    <section
      id="about"
      className="about-section page-width"
      aria-labelledby="about-title"
    >
      <div className="about-composition">
        <div className="about-identity-card">
          <img
            className="about-portrait"
            src={about.portrait.src}
            alt={about.portrait.alt}
            width={about.portrait.width}
            height={about.portrait.height}
            loading="lazy"
            decoding="async"
          />
          <div className="about-identity-panel">
            <h3>{profile.fullName}</h3>
            <p className="about-role">{profile.role}</p>
            <p className="location about-location">
              <MapPin size={17} aria-hidden="true" />
              {profile.location}
            </p>
            <SocialLinks name={profile.fullName} email={about.email} />
          </div>
        </div>
        <div className="about-content">
          <p className="section-overline">{about.label}</p> {/* taste-skill-ignore: the approved reference requires this label. */}
          <h2 id="about-title" className="about-title">
            {about.heading[0]}
            <span>{about.heading[1]}</span>
          </h2>
          <div className="about-biography">
            <p>{about.biography}</p>
            <p className="about-approach">{about.approach}</p>
          </div>
          <CvActions />
          <div className="about-background-columns">
            <BackgroundColumn title="Experience" entries={about.experience} />
            <BackgroundColumn title="Education" entries={about.education} />
          </div>
          <div className="about-languages">
            <h3>Languages</h3>
            <ul>
              {about.languages.map((language) => (
                <li key={language.name}>
                  <span>
                    {language.name}{" "}
                    <span className="about-language-level">— {language.level}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
