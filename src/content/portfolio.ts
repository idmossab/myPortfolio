export const profile = {
  name: "Mossab Idbenkellal",
  fullName: "Mossab Idbenkellal",
  role: "Digital Product Builder",
  email: "idmossab@gmail.com",
  github: "https://github.com/idmossab",
  linkedin: "https://www.linkedin.com/in/mossab-idbenkellal/",
  cv: [
    { href: "/media/cvEnglish.pdf", lang: "en" },
    { href: "/media/cvDeutsch.pdf", lang: "de" },
  ],
};

export type Media = { src: string; alt: string; width: number; height: number };
export type ProjectLink = {
  label: string;
  href: string;
  kind?: "play" | "store" | "github";
};
// One product inside a project. Featured projects show one entry at a time.
export type ProjectEntry = {
  name: string;
  problem: string;
  built: string[];
  result?: string;
  links: ProjectLink[];
  shots: Media[];
};
// Icon keys map to lucide icons in the Projects component.
export type Chip = { icon: string; label: string };
export type Project = {
  id: string;
  title: string;
  tab: string;
  icon: string;
  category: string;
  group: "products" | "marketing";
  visual: "phone" | "browser" | "stats" | "funnel";
  summary: string;
  metric?: string;
  chips: Chip[];
  entries: ProjectEntry[];
};

export const phone = (n: number, alt: string): Media => ({
  src: `/media/wortsuche/screen-${n}.webp`,
  alt,
  width: 600,
  height: 1334,
});
export const browser = (file: string, alt: string, width = 1280, height = 800): Media => ({
  src: `/media/${file}`,
  alt,
  width,
  height,
});

export type BackgroundEntry = {
  title: string;
  detail: string;
  period: string;
  note?: string;
};

export type PathStep = { year: string; title: string; icon: string; lesson: string; overline?: string };
export type Language = { name: string; level: string; bar: number };

// Language-neutral facts shared by both translations (see i18n.ts).
export const links = {
  play: "https://play.google.com/store/apps/details?id=com.idmossab.wortsuche",
  wortsuchePrivacy: "https://github.com/idmossab/wortsuche-privacy",
  inspectorStore: "https://chromewebstore.google.com/detail/smart-error-inspector/moogpbllhkfjegcnhnjidbijgjgahaod",
  inspectorGithub: "https://github.com/idmossab/Smart-Error-Inspector",
  radioStore: "https://chromewebstore.google.com/detail/auto-radio-button/mgcpdmfbjnfhaglmghdehpdlndcihkjo",
  radioGithub: "https://github.com/idmossab/Auto-Radio-Button",
  prayerStore: "https://chromewebstore.google.com/detail/prayer-timer/dhmckhpkidimmjfhpplhpfapedefgmne",
  prayerGithub: "https://github.com/idmossab/Prayer-Location",
  prayerPrivacy: "https://github.com/idmossab/prayer-timer-privacy",
};
export const portrait = { src: "/media/profile.png", width: 1254, height: 1254 };

// Zone01 Oujda projects, in carousel order. Texts per language live in i18n.ts (zone01, engineering, caseStudy).
export type Zone01Id = "social" | "01blog" | "seamstress" | "java-localserver" | "0-shell" | "make-your-game" | "lem-in";
export type EngineeringId = Exclude<Zone01Id, "seamstress">;
export type Zone01Project = {
  id: Zone01Id;
  title: string;
  initials: string;
  repo?: string; // left out while a repo is private
  play?: string; // live demo; the Play button shows only when set
  stack: string[]; // tags in the side panel
  logos: string[]; // card logo row: simple-icons names; anything else shows as a text badge
  team: boolean;
  draft?: boolean; // shown in `pnpm dev` only, hidden in the production build
  cover?: string; // card image in public/media/engineering/ (default: <id>.webp)
  gallery?: { file: string; width: number; height: number }[]; // panel screenshots; alt texts in i18n.ts
};
const allZone01: Zone01Project[] = [
  {
    id: "social",
    title: "Social Network",
    initials: "SN",
    // Repo is private: no GitHub link until it is public.
    // TODO: add the frontend framework (Next.js / Vue / Svelte…) to the stack.
    stack: ["Go", "SQLite", "WebSockets", "Docker"],
    logos: ["Go", "SQLite", "Docker"], // TODO: add the JS framework logo once known
    // TODO: team size (number of people) — not stated yet.
    // TODO: your role on Social Network — add it as `role` in i18n.ts (engineering.items.social, EN + DE).
    cover: "social/cover.webp", // branded preview: has its own window frame
    team: true,
  },
  {
    id: "01blog",
    title: "01Blog",
    initials: "01",
    repo: "https://github.com/idmossab/01blog",
    stack: ["Spring Boot", "Angular", "PostgreSQL", "JWT"],
    logos: ["Spring Boot", "Angular", "PostgreSQL", "Java"],
    cover: "01blog/cover.webp", // branded preview: has its own window frame
    team: false,
  },
  {
    id: "seamstress",
    title: "Seamstress",
    initials: "SE",
    repo: "https://github.com/idmossab/seamstress",
    stack: ["Figma", "Miro", "User research", "Usability testing"],
    logos: ["Figma", "Miro"],
    team: false,
  },
  {
    id: "java-localserver",
    title: "LocalServer",
    initials: "LS",
    repo: "https://github.com/idmossab/java-localserver",
    stack: ["Java", "NIO", "HTTP/1.1", "CGI"],
    cover: "java-localserver/cover.webp", // branded preview: has its own window frame
    logos: ["Java", "NIO", "HTTP"],
    team: true,
  },
  {
    id: "0-shell",
    title: "0-shell",
    initials: "0$",
    repo: "https://github.com/idmossab/0-shell",
    stack: ["Rust", "Unix", "Docker"],
    logos: ["Rust"],
    cover: "0-shell/cover.webp", // branded preview: has its own window frame
    team: true,
  },
  {
    id: "make-your-game",
    title: "Make Your Game",
    initials: "MG",
    repo: "https://github.com/idmossab/make-your-game",
    // TODO: hosted URL of the game once it is on GitHub Pages — enables the Play button.
    cover: "make-your-game/home.webp", // branded preview: has its own window frame
    gallery: [
      { file: "make-your-game/gameplay.webp", width: 726, height: 706 },
      { file: "make-your-game/game-over.webp", width: 792, height: 801 },
      { file: "make-your-game/how-to-play.webp", width: 780, height: 788 },
    ],
    stack: ["JavaScript", "DOM", "CSS"],
    logos: ["JavaScript", "HTML5", "CSS3"],
    team: false,
  },
  {
    id: "lem-in",
    title: "lem-in",
    initials: "LI",
    repo: "https://github.com/idmossab/lem-in",
    stack: ["Go"],
    logos: ["Go"], // standard library only
    team: false,
    cover: "lem-in/cover.webp", // branded preview: has its own window frame
  },
];
export const zone01 = allZone01.filter((project) => !project.draft || import.meta.env.DEV);
// Files in public/media/engineering/, listed at build time (vite.config.ts).
declare const __ENGINEERING_IMAGES__: string[];
// An explicit cover is always used; the default <id>.webp only if it existed when the dev server/build started.
export const engineeringImage = (project: { id: string; cover?: string }) => {
  if (project.cover) return `/media/engineering/${project.cover}`;
  const file = `${project.id}.webp`;
  return __ENGINEERING_IMAGES__.includes(file) ? `/media/engineering/${file}` : null;
};

export const seamstress = {
  repo: "https://github.com/idmossab/seamstress",
  figjam: "https://www.figma.com/board/59LKDF1IrCMnfB3WnQnCkQ/Untitled?node-id=1-2&t=A2wa5m72gJfTVxXJ-1",
  image: (name: string) => `/media/ux/seamstress/${name}.webp`,
  sizes: {
    interviews: [1400, 766],
    persona: [900, 1013],
    ideation: [1000, 1453],
    "user-flow": [1200, 962],
    screen: [600, 1300],
    cover: [1600, 900],
  } as Record<string, [number, number]>,
};
