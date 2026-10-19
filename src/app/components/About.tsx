import {
  ChartNoAxesColumnIncreasing,
  Github,
  Laptop,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { about, profile } from "../../content/portfolio";
import { BrandMark } from "./BrandMark";

export function SocialLinks({ labels = false }: { labels?: boolean }) {
  return (
    <div className={labels ? "social-links with-labels" : "social-links"}>
      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Mossab Id on GitHub"
      >
        <Github size={23} aria-hidden="true" />
        {labels && "GitHub"}
      </a>
      <a
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Mossab Id on LinkedIn"
      >
        <Linkedin size={23} aria-hidden="true" />
        {labels && "LinkedIn"}
      </a>
      {!labels && (
        <a href={`mailto:${profile.email}`} aria-label="Email Mossab">
          <Mail size={23} aria-hidden="true" />
        </a>
      )}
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
      <p className="section-overline">About me</p>
      <h2 id="about-title" className="section-title">
        A curious mind.
        <br />
        <span className="accent-text">A practical approach.</span>
      </h2>
      <div className="about-composition">
        <div className="identity-card">
          <BrandMark className="identity-mark" />
          <div>
            <h3>{profile.name}</h3>
            <p>{profile.role}</p>
            <p className="location">
              <MapPin size={18} aria-hidden="true" />
              {profile.location}
            </p>
          </div>
          <SocialLinks />
        </div>
        <div className="about-background">
          <div className="biography-block">
            <p>{about.biography}</p>
          </div>
          <div className="background-blocks">
            {about.background.map((item, index) => (
              <div className="background-block" key={item.title}>
                {index === 0 ? (
                  <Laptop size={29} aria-hidden="true" />
                ) : (
                  <ChartNoAxesColumnIncreasing size={29} aria-hidden="true" />
                )}
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <ol className="about-process">
        {about.process.map((item, index) => (
          <li key={item.title}>
            <div className="process-connector">
              <span>{String(index + 1).padStart(2, "0")}</span>
            </div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
