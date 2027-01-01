export const profile = {
  name: "Mossab Idbenkellal",
  fullName: "Mossab Idbenkellal",
  role: "Digital Product Builder",
  email: "idmossab@gmail.com",
  github: "https://github.com/idmossab",
  linkedin: "https://www.linkedin.com/in/mossab-idbenkellal/",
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
  short: string; // tab label on phones
  icon: string;
  category: string;
  group: "products" | "marketing";
  visual: "phone" | "browser" | "channels" | "soon";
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
  inspectorStore: "https://chromewebstore.google.com/detail/smart-error-inspector/moogpbllhkfjegcnhnjidbijgjgahaod",
  inspectorGithub: "https://github.com/idmossab/Smart-Error-Inspector",
  radioStore: "https://chromewebstore.google.com/detail/auto-radio-button/mgcpdmfbjnfhaglmghdehpdlndcihkjo",
  radioGithub: "https://github.com/idmossab/Auto-Radio-Button",
  prayerStore: "https://chromewebstore.google.com/detail/prayer-timer/dhmckhpkidimmjfhpplhpfapedefgmne",
};

// AI content channels, in display order. Topics and step texts per language live in the locale files (aiContent).
export type ChannelKind = "music" | "lessons";
export type ChannelId = "mixora" | "djnovair" | "devbashoo" | "voltoolab" | "fizzoolab";
export type Platform = "youtube" | "tiktok" | "instagram" | "facebook";
export type Channel = {
  id: ChannelId;
  name: string;
  kind: ChannelKind;
  image: string;
  links: Partial<Record<Platform, string>>; // one icon per platform; "" = not clickable yet
};
// TODO: paste the channel URLs here. An icon becomes a link as soon as its URL is set.
export const channels: Channel[] = [
  { id: "mixora", name: "Mixora Music", kind: "music", image: "/media/channel/mixora-music.webp", links: { youtube: "" } },
  { id: "djnovair", name: "DJ Novair", kind: "music", image: "/media/channel/dj-novair.webp", links: { youtube: "" } },
  {
    id: "devbashoo",
    name: "devbashoo",
    kind: "lessons",
    image: "/media/channel/devbashoo.webp",
    links: { youtube: "", tiktok: "", instagram: "", facebook: "" },
  },
  {
    id: "voltoolab",
    name: "voltoolab",
    kind: "lessons",
    image: "/media/channel/voltoolab.webp",
    links: { youtube: "", tiktok: "", instagram: "", facebook: "" },
  },
  {
    id: "fizzoolab",
    name: "fizzoolab",
    kind: "lessons",
    image: "/media/channel/fizzoolab.webp",
    links: { youtube: "", tiktok: "", instagram: "", facebook: "" },
  },
];

export const portrait = {
  src: "/media/profile.webp",
  srcSet: "/media/profile-330.webp 330w, /media/profile.webp 1100w",
  width: 1100,
  height: 1100,
};

// Zone01 Oujda projects, in carousel order. Texts per language live in i18n.ts (zone01, engineering, caseStudy).
export type Zone01Id = "social" | "01blog" | "seamstress" | "java-localserver" | "0-shell" | "make-your-game" | "mini-framework" | "lem-in";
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
    // TODO: https://github.com/idmossab/social is not public (404) — add it as `repo` once it is.
    stack: ["Go", "SQLite", "Next.js", "TypeScript", "WebSockets"],
    logos: ["Go", "SQLite", "Next.js", "TypeScript"],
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
    stack: ["JavaScript", "DOM", "CSS"],
    logos: ["JavaScript", "HTML5", "CSS3"],
    team: false,
  },
  {
    id: "mini-framework",
    title: "Mini Framework",
    initials: "MF",
    repo: "https://github.com/idmossab/-mini-framework",
    stack: ["JavaScript", "Virtual DOM", "Router", "State"],
    logos: ["JavaScript", "HTML5", "CSS3"],
    cover: "mini-framework/cover.webp", // branded preview: has its own window frame
    team: true,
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
