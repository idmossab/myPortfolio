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
  process: ["Understand", "Prioritize", "Build", "Improve"],
  steps: [
    {
      title: "Understand the need",
      description:
        "I start by listening, exploring context, and real user problems.",
    },
    {
      title: "Choose what matters",
      description:
        "I focus on the biggest opportunities and make clear, pragmatic decisions.",
    },
    {
      title: "Build and improve",
      description:
        "I turn ideas into real products and iterate based on what’s real, not guesswork.",
    },
  ],
};

export type Project = {
  id: string;
  title: string;
  category: string;
  group: "products" | "marketing";
  description: string;
  featured?: boolean;
  media?: { src: string; alt: string; width: number; height: number };
  status: string;
  overview: string;
  contribution: string;
  links: { label: string; href: string }[];
};

// Facts and links only, never invented outcomes. Add real screenshots through media.
export const projects: Project[] = [
  {
    id: "wortsuche",
    title: "Wortsuche",
    category: "Android app · Flutter",
    group: "products",
    featured: true,
    description: "Learning German vocabulary through word search.",
    status: "Released on Google Play",
    // TODO: real phone screenshots (add `media`, files in public/media/).
    overview:
      "An Android app built with Flutter for learning German vocabulary through word search. Its public privacy information describes offline vocabulary and locally stored progress.",
    contribution:
      "Concept, development, and release on Google Play. GEO optimization is ongoing.",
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
    description:
      "Smart Error Inspector, Auto Radio Button, and Prayer Timer.",
    media: {
      src: "/media/inspector-console.png",
      alt: "Smart Error Inspector showing a runtime exception on a local test page",
      width: 1280,
      height: 800,
    },
    status: "Published on the Chrome Web Store",
    overview:
      "Smart Error Inspector makes console messages, runtime exceptions, and network failures easier to inspect, group, and copy. Auto Radio Button detects and selects YES/NO radio options to speed up repetitive form work. Prayer Timer shows prayer times with location detection, manual city selection, and notifications.",
    contribution:
      "Independent product work on all three: concept, AI-assisted development, testing, store release, and iteration.",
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
        label: "Prayer Timer (privacy information)",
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
    category: "Video · audio · social",
    group: "marketing",
    description:
      "AI-made videos and audio for YouTube, TikTok, Instagram, and Facebook.",
    status: "Over 2 million views",
    overview:
      "Videos and audio produced with AI tools and published on YouTube, TikTok, Instagram, and Facebook, with over 2 million views.",
    contribution:
      "Production and publishing, YouTube Ads, and music distribution via DistroKid.",
    // TODO: channel links (YouTube, TikTok, Instagram, Facebook).
    links: [],
  },
  {
    id: "ecommerce",
    title: "E-commerce campaigns",
    category: "Paid social · COD",
    group: "marketing",
    description:
      "Cash-on-delivery campaigns with Facebook, Instagram, and WhatsApp ads.",
    // TODO: start year, e.g. "Since 20XX".
    status: "Independent work",
    overview:
      "Cash-on-delivery (COD) e-commerce campaigns run with ads on Facebook, Instagram, and WhatsApp.",
    contribution: "Planning and running the ad campaigns across the three channels.",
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
