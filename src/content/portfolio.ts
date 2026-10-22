export const profile = {
  name: "Mossab Idbenkellal",
  fullName: "Mossab Idbenkellal",
  role: "Digital Product Builder",
  location: "Oujda, Morocco",
  email: "idmossab@gmail.com",
  github: "https://github.com/idmossab",
  linkedin: "https://www.linkedin.com/in/mossab-idbenkellal/",
  // Set to null to show the unavailable state when no PDF is provided.
  cv: "/media/cvEnglish.pdf" as string | null,
};

export const home = {
  label: "Product thinking. Practical making.",
  introduction:
    "I’m Mossab. I connect technology, user experience, and marketing to build useful digital products.",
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
  group: "products" | "content";
  description: string;
  featured?: boolean;
  media?: { src: string; alt: string; width: number; height: number };
  status: string;
  overview: string;
  contribution: string;
  limitation?: string;
  links: { label: string; href: string }[];
};

// Facts and links, not invented outcomes. Add current screenshots through media.
export const projects: Project[] = [
  {
    id: "inspector",
    title: "Smart Error Inspector",
    category: "Chrome extension",
    group: "products",
    description: "Inspect browser errors with more context.",
    featured: true,
    media: {
      src: "/media/inspector-console.png",
      alt: "Smart Error Inspector showing a runtime exception on a local test page",
      width: 1280,
      height: 800,
    },
    status: "Published extension",
    overview:
      "A practical browser tool for inspecting console messages, runtime exceptions, and observable network failures. The public description also documents repeated-error grouping, occurrence counts, and copying.",
    contribution:
      "Independent product development with AI-assisted implementation, interface decisions, testing, and iteration. My focus is making noisy browser information easier to inspect and share.",
    limitation:
      "The published screenshots show local development URLs. Browser restrictions limit which network failures the extension can observe.",
    links: [
      {
        label: "Chrome Web Store",
        href: "https://chromewebstore.google.com/detail/smart-error-inspector/moogpbllhkfjegcnhnjidbijgjgahaod",
      },
      {
        label: "GitHub",
        href: "https://github.com/idmossab/Smart-Error-Inspector",
      },
    ],
  },
  {
    id: "wortsuche",
    title: "Wortsuche",
    category: "Flutter app",
    group: "products",
    featured: true,
    description: "German vocabulary practice through word search.",
    status: "Flutter app project",
    overview:
      "An Android Flutter project exploring German vocabulary through word search. Its public privacy information describes offline vocabulary and locally stored progress.",
    contribution:
      "Product exploration, interface and learning-flow decisions, and AI-assisted development. The intended connection is between finding a German word and understanding its meaning.",
    limitation:
      "The cover is project artwork. Current app screenshots and a public release link are not available in this portfolio.",
    links: [
      {
        label: "Public project information",
        href: "https://github.com/idmossab/wortsuche-privacy",
      },
    ],
  },
  {
    id: "prayer",
    title: "Prayer Timer",
    category: "Chrome extension",
    group: "products",
    description: "Prayer times, city selection, and notifications.",
    status: "Independent extension project",
    overview:
      "An extension project involving prayer times, automatic location detection, manual city selection, and notifications.",
    contribution:
      "Independent product thinking and AI-assisted development around an everyday information need.",
    limitation:
      "This overview describes the project’s scope. A current release is not linked.",
    links: [
      {
        label: "Public project information",
        href: "https://github.com/idmossab/prayer-timer-privacy",
      },
    ],
  },
  {
    id: "radio",
    title: "Auto Radio Button",
    category: "Chrome extension",
    group: "products",
    description: "Less repetitive YES/NO form selection.",
    status: "Published extension",
    media: {
      src: "/media/auto-radio.png",
      alt: "Auto Radio Button store screenshot with YES and NO controls beside a sample form",
      width: 640,
      height: 400,
    },
    overview:
      "A browser utility for detecting and selecting YES/NO radio options on the current page, designed around repetitive form work.",
    contribution:
      "A focused independent tool with AI-assisted implementation and iteration around a repetitive browser task.",
    limitation:
      "Selection depends on the page structure and detectable labels. The published listing screenshot uses the interface name AutoConfirm.",
    links: [
      {
        label: "Chrome Web Store",
        href: "https://chromewebstore.google.com/detail/auto-radio-button/mgcpdmfbjnfhaglmghdehpdlndcihkjo",
      },
      {
        label: "GitHub",
        href: "https://github.com/idmossab/Auto-Radio-Button",
      },
    ],
  },
  {
    id: "language",
    title: "Language practice platform",
    category: "NestJS / React",
    group: "products",
    description: "An independent language-learning platform.",
    status: "In development",
    overview:
      "An independent NestJS and React project exploring language learning and exam preparation.",
    contribution:
      "Product exploration, user-journey decisions, and AI-assisted development across the frontend and backend.",
    limitation:
      "An independent project in development, with no Goethe-Institut affiliation.",
    links: [],
  },
  {
    id: "content",
    title: "Content experiments",
    category: "Video / music / social",
    group: "content",
    description: "AI-assisted video, music, and social content.",
    status: "Independent creative work",
    overview:
      "My content work includes ideas, scripts, visuals, editing, titles, thumbnails, and publishing. I also examine performance to decide what to explore next.",
    contribution:
      "Connecting the creative work with questions about topics, formats, click-through, audience attention, and traffic sources.",
    links: [],
  },
];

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
  cvUnavailable: "CV not available yet.",
  experience: [
    {
      title: "Content Creation & Analytics",
      detail: "YouTube · TikTok · Facebook",
      note: "Independent work",
    },
    {
      title: "Email marketing",
      detail: "WEB MEDIA NETWORK · Tangier",
    },
    {
      title: "IT development trainer",
      detail: "IRIC · Oujda",
    },
  ],
  education: [
    {
      title: "Computer engineering studies",
      detail: "ENSA Tangier",
    },
    {
      title: "Software development qualification",
      detail: "Oujda",
    },
    {
      title: "Physics studies",
      detail: "Université Mohammed Premier",
    },
  ],
  languages: [
    { name: "Arabic", level: "Native" },
    { name: "English", level: "Intermediate" },
    { name: "German", level: "B1" },
  ],
};
