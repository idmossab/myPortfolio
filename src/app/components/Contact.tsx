import { ArrowRight, MapPin } from "lucide-react";
import { profile } from "../../content/portfolio";
import { SocialLinks } from "./About";
import { BrandMark } from "./BrandMark";

export function Contact() {
  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-title"
    >
      <div className="page-width contact-inner">
        <h2 id="contact-title" className="contact-title">
          Let’s build
          <br />
          <span className="accent-text">something useful.</span>
        </h2>
        <p className="contact-introduction">
          Products, ideas, and collaborations — let’s talk.
        </p>
        <a className="email-action" href={`mailto:${profile.email}`}>
          <span>{profile.email}</span>
          <span className="arrow-circle">
            <ArrowRight size={30} aria-hidden="true" />
          </span>
        </a>
        <SocialLinks labels />
        <p className="location contact-location">
          <MapPin size={20} aria-hidden="true" />
          {profile.location}
        </p>
        <footer className="contact-footer">
          <a href="#home">{profile.name}</a>
          <p>{profile.role}</p>
        </footer>
        <div className="contact-motif" aria-hidden="true">
          <BrandMark tonal />
          <svg className="corner-accent" viewBox="0 0 200 200">
            <path d="M200 0v200L0 100 200 0Z" fill="var(--accent)" />
          </svg>
        </div>
      </div>
    </section>
  );
}
