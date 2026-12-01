import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../../../content/portfolio";
import { useI18n } from "../../i18n";

const networks = [
  { href: profile.github, Icon: Github, ariaLabel: "github" },
  { href: profile.linkedin, Icon: Linkedin, ariaLabel: "linkedin" },
] as const;

// GitHub, LinkedIn and email icon links.
export function SocialLinks({ name = profile.name, email = profile.email }: { name?: string; email?: string }) {
  const social = useI18n().t.ui.social;
  return (
    <div className="social-links">
      {networks.map(({ href, Icon, ariaLabel }) => (
        <a key={ariaLabel} href={href} target="_blank" rel="noopener noreferrer" aria-label={social[ariaLabel](name)}>
          <Icon size={23} aria-hidden="true" />
        </a>
      ))}
      <a href={`mailto:${email}`} aria-label={social.email(name)}>
        <Mail size={23} aria-hidden="true" />
      </a>
    </div>
  );
}
