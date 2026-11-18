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

export type Project = {
  id: string;
  title: string;
  category: string;
  group: "products" | "marketing";
  featured?: boolean;
  media?: { src: string; alt: string; width: number; height: number };
  problem: string;
  built: string;
  result?: string;
  links: { label: string; href: string }[];
};

// Facts and links only, never invented outcomes. Add real screenshots through media.
export const projects: Project[] = [
  {
    id: "wortsuche",
    title: "Wortsuche",
    category: "Android app, Flutter",
    group: "products",
    featured: true,
    // TODO: real phone screenshots (add `media`, files in public/media/).
    problem: "Vocabulary lists are a dull way to learn German words.",
    built:
      "A Flutter app for Android that turns German vocabulary into word-search puzzles, with offline words and locally stored progress. Concept, development, and release.",
    result: "Released on Google Play. GEO optimization ongoing.",
    links: [
      // TODO: Google Play link, e.g. { label: "Google Play", href: "https://play.google.com/store/apps/details?id=..." }
      {
        label: "Privacy information",
        href: "https://github.com/idmossab/wortsuche-privacy",
      },
    ],
  },
  {
    id: "extensions",
    title: "Chrome extensions",
    category: "Browser tools",
    group: "products",
    featured: true,
    media: {
      src: "/media/inspector-console.png",
      alt: "Smart Error Inspector showing a runtime exception on a local test page",
      width: 1280,
      height: 800,
    },
    problem:
      "Small browser chores cost time every day: noisy console errors, repeated form clicks, checking prayer times.",
    built:
      "Smart Error Inspector groups and copies console and network errors. Auto Radio Button fills YES/NO forms. Prayer Timer shows prayer times with notifications.",
    result:
      "3 extensions. Smart Error Inspector and Auto Radio Button are live on the Chrome Web Store.",
    links: [
      {
        label: "Smart Error Inspector",
        href: "https://chromewebstore.google.com/detail/smart-error-inspector/moogpbllhkfjegcnhnjidbijgjgahaod",
      },
      {
        label: "Auto Radio Button",
        href: "https://chromewebstore.google.com/detail/auto-radio-button/mgcpdmfbjnfhaglmghdehpdlndcihkjo",
      },
      // TODO: Prayer Timer Chrome Web Store link; replace the privacy link below.
      {
        label: "Prayer Timer (privacy)",
        href: "https://github.com/idmossab/prayer-timer-privacy",
      },
      {
        label: "GitHub",
        href: "https://github.com/idmossab",
      },
    ],
  },
  {
    id: "content",
    title: "Content production with AI",
    category: "Video and audio",
    group: "marketing",
    problem:
      "Regular video and audio for four platforms needs a fast, repeatable production process.",
    built:
      "AI-made videos and audio for YouTube, TikTok, Instagram, and Facebook, promoted with YouTube Ads and distributed via DistroKid.",
    result: "Over 2 million views.",
    // TODO: channel links (YouTube, TikTok, Instagram, Facebook).
    links: [],
  },
  {
    id: "ecommerce",
    title: "E-commerce campaigns",
    category: "Paid social",
    group: "marketing",
    // TODO: start year, e.g. "Since 20XX", and a result only if you have a real number.
    problem:
      "Cash-on-delivery products have to reach buyers on the channels they already use.",
    built:
      "Cash-on-delivery (COD) campaigns with Facebook, Instagram, and WhatsApp ads.",
    links: [],
  },
];

export type BackgroundEntry = {
  title: string;
  detail: string;
  period: string;
  note?: string;
};

export const about = {
  label: "About me",
  heading: ["A curious mind.", "A practical approach."],
  portrait: {
    src: "/media/profile.png",
    alt: `Portrait of ${profile.fullName}`,
    width: 1254,
    height: 1254,
  },
  email: profile.email,
  biography:
    "I turn practical problems into useful digital experiences, combining technology, user experience, and marketing. My work spans apps, websites, browser extensions, and content creation, alongside automation that simplifies repetitive tasks.",
  approach:
    "I use AI-assisted development, with a focus on the decisions, testing, and improvements behind each product.",
  // Sequence of the path; one lesson each. Years match the entries below.
  path: [
    {
      year: "2017",
      title: "Physics",
      lesson: "Form a hypothesis, then trust the measurement.",
    },
    {
      year: "2017",
      title: "Diagnostics",
      lesson: "Trace a fault step by step until the cause is proven.",
    },
    {
      year: "2019",
      title: "Software",
      lesson: "Turn a fix into something repeatable that ships.",
    },
    {
      year: "2022",
      title: "Marketing",
      lesson: "Measure what people actually do, then improve it.",
    },
  ],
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
      note: "Completed in parallel with the two technical trainings.",
    },
    {
      title: "Vehicle diagnostics & embedded electronics technician",
      detail: "Oujda",
      period: "2017 – 2019",
      note: "Including a 9-month workshop internship.",
    },
  ] satisfies BackgroundEntry[],
  languages: [
    { name: "Arabic", level: "Native" },
    { name: "German", level: "B1 (Goethe: Speaking & Writing passed)" },
    { name: "English", level: "Intermediate" },
    { name: "French", level: "Basic" },
  ],
};
