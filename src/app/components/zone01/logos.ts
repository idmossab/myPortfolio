import { siGo, siMiro, siNextdotjs, siRust, siSpringboot, type SimpleIcon } from "simple-icons";
import angularLogo from "devicon/icons/angular/angular-original.svg";
import css3Logo from "devicon/icons/css3/css3-original.svg";
import dockerLogo from "devicon/icons/docker/docker-original.svg";
import figmaLogo from "devicon/icons/figma/figma-original.svg";
import html5Logo from "devicon/icons/html5/html5-original.svg";
import javaLogo from "devicon/icons/java/java-original.svg";
import javascriptLogo from "devicon/icons/javascript/javascript-original.svg";
import postgresqlLogo from "devicon/icons/postgresql/postgresql-original.svg";
import sqliteLogo from "devicon/icons/sqlite/sqlite-original.svg";
import typescriptLogo from "devicon/icons/typescript/typescript-original.svg";

// `wordmark`: viewBox of a logo that is the brand name itself, cropped so it can be shown wide.
// A logo is either a full-color Devicon image (`src`) or a simple-icons shape (`icon`) tinted with `color`.
export type Logo = { color: string; wordmark?: string } & ({ src: string } | { icon: SimpleIcon });

// Rust's and Next.js's official black marks and Miro's near-black navy use warm white so they stay visible on the dark card.
const WARM = "#f4f1eb";

// Technology name (as written in the content files) → its logo.
export const logos: Record<string, Logo> = {
  Go: { icon: siGo, color: "#00ADD8" },
  SQLite: { src: sqliteLogo, color: "#0F80CC" },
  Docker: { src: dockerLogo, color: "#2496ED" },
  "Spring Boot": { icon: siSpringboot, color: "#6DB33F" },
  Angular: { src: angularLogo, color: "#F20755" },
  PostgreSQL: { src: postgresqlLogo, color: "#4169E1" },
  Java: { src: javaLogo, color: "#E76F00" },
  Figma: { src: figmaLogo, color: "#F24E1E" },
  Miro: { icon: siMiro, color: WARM },
  Rust: { icon: siRust, color: WARM },
  JavaScript: { src: javascriptLogo, color: "#F7DF1E" },
  HTML5: { src: html5Logo, color: "#E34F26" },
  CSS3: { src: css3Logo, color: "#1572B6" },
  "Next.js": { icon: siNextdotjs, color: WARM },
  TypeScript: { src: typescriptLogo, color: "#3178C6" },
};
