export const profile = {
  name: "Mossab Idbenkellal",
  fullName: "Mossab Idbenkellal",
  role: "Digital Product Builder",
  headline: "Digital Product Builder | Email Marketing & Automation",
  location: "Oujda, Morocco",
  email: "idmossab@gmail.com",
  github: "https://github.com/idmossab",
  linkedin: "https://www.linkedin.com/in/mossab-idbenkellal/",
  cv: [
    { label: "CV (English)", href: "/media/cvEnglish.pdf", lang: "en" },
    { label: "CV (Deutsch)", href: "/media/cvDeutsch.pdf", lang: "de" },
  ],
};

export const home = {
  introduction:
    "I’m Mossab. I connect technology and marketing and build digital products from idea to launch.",
  process: ["Diagnose", "Model", "Build", "Measure"],
  steps: [
    {
      title: "Diagnose",
      description: "Find the real problem before choosing a solution.",
    },
    {
      title: "Model",
      description:
        "Plan the simplest version that could work, and decide what to measure.",
    },
    {
      title: "Build",
      description: "Ship a working product people can actually use.",
    },
    {
      title: "Measure",
      description: "Read the results, keep what works, and fix what doesn’t.",
    },
  ],
  // Real numbers only. Each one is backed by a project or a CV entry below.
  stats: [
    { value: 2, unit: "M+", label: "views on AI-made content" },
    { value: 3, unit: "", label: "Chrome extensions" },
    { value: 1, unit: "", label: "Android app on Google Play" },
    { value: 2, unit: "yrs", label: "in email marketing" },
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

const phone = (n: number, alt: string): Media => ({
  src: `/media/wortsuche/screen-${n}.webp`,
  alt,
  width: 600,
  height: 1334,
});
const browser = (file: string, alt: string, width = 1280, height = 800): Media => ({
  src: `/media/${file}`,
  alt,
  width,
  height,
});

// Facts and links only, never invented outcomes. Screenshots are real listing images.
export const projects: Project[] = [
  {
    id: "wortsuche",
    title: "Wortsuche",
    tab: "Wortsuche",
    icon: "smartphone",
    category: "Android app, Flutter",
    group: "products",
    visual: "phone",
    chips: [
      { icon: "levels", label: "A1 → B2" },
      { icon: "offline", label: "Offline" },
      { icon: "languages", label: "EN / AR meanings" },
      { icon: "store", label: "Google Play" },
    ],
    summary: "Learning German vocabulary through word search.",
    entries: [
      {
        name: "Wortsuche",
        problem: "Vocabulary lists are a dull way to learn German words.",
        built: [
          "Word-search puzzles across four levels, A1 to B2, with themed stages.",
          "Every found word opens its meaning and example sentences, in English or Arabic.",
          "Works offline and keeps progress on the device.",
        ],
        result: "Released on Google Play. GEO optimization ongoing.",
        links: [
          {
            label: "Get it on Google Play",
            href: "https://play.google.com/store/apps/details?id=com.idmossab.wortsuche",
            kind: "play",
          },
          {
            label: "Privacy policy",
            href: "https://github.com/idmossab/wortsuche-privacy",
          },
        ],
        shots: [
          phone(2, "Wortsuche home screen with the level choice, A1 to B2"),
          phone(1, "Stage list for level A1, starting with the Obst stage"),
          phone(3, "Word-search grid with Banane and Mango found, and the meaning of die Banane in English"),
          phone(4, "The same puzzle with the meaning of die Banane in Arabic"),
        ],
      },
    ],
  },
  {
    id: "extensions",
    title: "Chrome extensions",
    tab: "Chrome extensions",
    icon: "puzzle",
    category: "Browser tools",
    group: "products",
    visual: "browser",
    chips: [
      { icon: "terminal", label: "Console + Network" },
      { icon: "layers", label: "Grouped errors" },
      { icon: "copy", label: "1-click copy" },
      { icon: "puzzle", label: "3 live extensions" },
    ],
    summary: "Smart Error Inspector, Auto Radio Button, and Prayer Timer.",
    entries: [
      {
        name: "Smart Error Inspector",
        problem: "Browser console errors are noisy and hard to share.",
        built: [
          "Captures console messages, runtime exceptions, and failed network requests.",
          "Groups repeated errors with occurrence counts.",
          "Copies an error report in one click.",
        ],
        result: "Live on the Chrome Web Store.",
        links: [
          {
            label: "Chrome Web Store",
            href: "https://chromewebstore.google.com/detail/smart-error-inspector/moogpbllhkfjegcnhnjidbijgjgahaod",
            kind: "store",
          },
          {
            label: "GitHub",
            href: "https://github.com/idmossab/Smart-Error-Inspector",
            kind: "github",
          },
        ],
        shots: [
          browser("inspector-console.png", "Smart Error Inspector showing a runtime error on a local test page"),
          browser("inspector-details.png", "Smart Error Inspector showing a 401 response from a login request"),
          browser("inspector-panel.png", "Smart Error Inspector inactive outside local development URLs"),
        ],
      },
      {
        name: "Auto Radio Button",
        problem: "Long forms full of YES/NO questions mean the same click again and again.",
        built: [
          "Detects YES/NO radio options on the current page.",
          "Selects YES automatically when a form contains YES/NO options.",
          "Shows whether it is active right in the popup.",
        ],
        result: "Live on the Chrome Web Store.",
        links: [
          {
            label: "Chrome Web Store",
            href: "https://chromewebstore.google.com/detail/auto-radio-button/mgcpdmfbjnfhaglmghdehpdlndcihkjo",
            kind: "store",
          },
          {
            label: "GitHub",
            href: "https://github.com/idmossab/Auto-Radio-Button",
            kind: "github",
          },
        ],
        shots: [
          browser("auto-radio.png", "Auto Radio Button selecting YES options on a sample form", 640, 400),
        ],
      },
      {
        name: "Prayer Timer",
        problem: "Checking prayer times means leaving the browser for another app.",
        built: [
          "Shows today's prayer times in the browser.",
          "Detects the location automatically, or lets you pick a city.",
          "Notifies you when the next prayer is near.",
        ],
        result: "Live on the Chrome Web Store.",
        links: [
          {
            label: "Chrome Web Store",
            href: "https://chromewebstore.google.com/detail/prayer-timer/dhmckhpkidimmjfhpplhpfapedefgmne",
            kind: "store",
          },
          {
            label: "GitHub",
            href: "https://github.com/idmossab/Prayer-Location",
            kind: "github",
          },
          {
            label: "Privacy policy",
            href: "https://github.com/idmossab/prayer-timer-privacy",
          },
        ],
        shots: [
          browser("prayer-timer/screen-1.webp", "Prayer Timer popup with today's prayer times in Arabic for Oujda, Morocco"),
          browser("prayer-timer/screen-2.webp", "Prayer Timer popup with the prayer times in English"),
          browser("prayer-timer/screen-3.webp", "Prayer Timer location form with city and country fields"),
          browser("prayer-timer/screen-4.webp", "Chrome notification from Prayer Timer that it is almost time for Fajr"),
        ],
      },
    ],
  },
  {
    id: "content",
    title: "Content production with AI",
    tab: "AI content production",
    icon: "clapperboard",
    category: "Video and audio",
    group: "marketing",
    visual: "stats",
    chips: [
      { icon: "views", label: "2M+ views" },
      { icon: "share", label: "YouTube · TikTok · Instagram · Facebook" },
      { icon: "sparkles", label: "AI video + audio" },
    ],
    summary: "AI-made videos and audio for YouTube, TikTok, Instagram, and Facebook.",
    metric: "2M+ views",
    entries: [
      {
        name: "Content production with AI",
        problem:
          "Regular video and audio for four platforms needs a fast, repeatable production process.",
        built: [
          "Videos and audio produced with AI tools.",
          "Published on YouTube, TikTok, Instagram, and Facebook.",
          "Promoted with YouTube Ads; music distributed via DistroKid.",
        ],
        result: "Over 2 million views.",
        // TODO: channel links (YouTube, TikTok, Instagram, Facebook).
        links: [],
        shots: [],
      },
    ],
  },
  {
    id: "ecommerce",
    title: "E-commerce campaigns",
    tab: "E-commerce",
    icon: "bag",
    category: "Paid social",
    group: "marketing",
    visual: "funnel",
    chips: [
      { icon: "cash", label: "COD campaigns" },
      { icon: "megaphone", label: "Facebook · Instagram · WhatsApp ads" },
    ],
    summary: "Cash-on-delivery campaigns with Facebook, Instagram, and WhatsApp ads.",
    // TODO: start year, e.g. "Since 20XX", and a metric only if you have a real number.
    entries: [
      {
        name: "E-commerce campaigns",
        problem:
          "Cash-on-delivery products have to reach buyers on the channels they already use.",
        built: [
          "Cash-on-delivery (COD) campaigns.",
          "Ads on Facebook and Instagram.",
          "Ads on WhatsApp.",
        ],
        links: [],
        shots: [],
      },
    ],
  },
];

export type BackgroundEntry = {
  title: string;
  detail: string;
  period: string;
  note?: string;
};

export const about = {
  label: "A little about me",
  heading: ["I like understanding", "how things work."],
  portrait: {
    src: "/media/profile.png",
    alt: `Portrait of ${profile.fullName}`,
    width: 1254,
    height: 1254,
  },
  email: profile.email,
  introduction:
    "I’m Mossab — a digital product builder with a background in physics and diagnostics, and a focus on code, marketing and content.",
  disciplines: ["Physics", "Code", "Marketing"],
  // Sequence of the path; one lesson each. Years match the entries below.
  path: [
    {
      year: "2017",
      title: "Physics",
      icon: "atom",
      lesson: "Form a hypothesis, then trust the measurement.",
    },
    {
      year: "2017",
      title: "Diagnostics",
      icon: "wrench",
      lesson: "Trace a fault step by step until the cause is proven.",
    },
    {
      year: "2019",
      title: "Software",
      icon: "code",
      lesson: "Turn a fix into something repeatable that ships.",
    },
    {
      year: "2022",
      title: "Marketing",
      icon: "megaphone",
      lesson: "Measure what people actually do, then improve it.",
    },
    {
      year: "Now",
      title: "Digital Products",
      icon: "box",
      overline: "Building today",
      lesson: "I bring these skills together to build useful digital products.",
    },
  ] as { year: string; title: string; icon: string; lesson: string; overline?: string }[],
  experience: [
    {
      title: "Content & product work",
      detail: "Independent",
      period: "2026 – present",
    },
    {
      title: "Email Marketing",
      detail: "WEB MEDIA NETWORK · Tangier",
      period: "May 2022 – May 2024",
      note: "Deliverability, inbox placement, server and domain warm-up, sender reputation, campaign assets on AWS/Azure.",
    },
    {
      title: "Web development intern",
      detail: "NANO ERA SYSTEMS · Oujda",
      period: "Jul 2021 – Nov 2021",
      note: "WordPress, PHP/Laravel, Bootstrap.",
    },
  ] satisfies BackgroundEntry[],
  education: [
    {
      title: "Project-based software development",
      detail: "Zone01 Oujda",
      period: "2024 – present",
    },
    {
      title: "Computer engineering",
      detail: "ENSA Tangier",
      period: "2023 – 2024",
    },
    {
      title: "Software development technician",
      detail: "Oujda",
      period: "2019 – 2021",
    },
    {
      title: "Licence (Bachelor) in Physics",
      detail: "Université Mohammed Premier",
      period: "2017 – 2021",
    },
    {
      title: "Vehicle diagnostics & embedded electronics technician",
      detail: "Oujda",
      period: "2017 – 2019",
    },
  ] satisfies BackgroundEntry[],
  languages: [
    // `bar` only draws the level (Native = full); it is not a separate claim.
    { name: "Arabic", level: "Native", bar: 1 },
    { name: "German", level: "B1", bar: 0.5 },
    { name: "English", level: "Intermediate", bar: 0.5 },
    { name: "French", level: "Basic", bar: 0.25 },
  ],
};
