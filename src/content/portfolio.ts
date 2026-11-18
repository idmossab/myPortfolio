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
