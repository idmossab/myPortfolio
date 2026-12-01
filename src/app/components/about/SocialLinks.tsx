import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../../../content/portfolio";
import { useI18n } from "../../i18n";

const networks = [
  { label: "GitHub", href: profile.github, Icon: Github, ariaLabel: "github" },
  { label: "LinkedIn", href: profile.linkedin, Icon: Linkedin, ariaLabel: "linkedin" },
] as const;

// GitHub and LinkedIn icons; without `labels`, an email icon is added.
export function SocialLinks({
  labels = false,
  name = profile.name,
  email = profile.email,
}: {
  labels?: boolean;
  name?: string;
  email?: string;
}) {
  const social = useI18n().t.ui.social;
  return (
    <div className={labels ? "social-links with-labels" : "social-links"}>
      {networks.map(({ label, href, Icon, ariaLabel }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social[ariaLabel](name)}
        >
          <Icon size={23} aria-hidden="true" />
          {labels && label}
        </a>
      ))}
      {!labels && (
        <a href={`mailto:${email}`} aria-label={social.email(name)}>
          <Mail size={23} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
