import {
  browser,
  links,
  phone,
  profile,
  type BackgroundEntry,
  type EngineeringId,
  type Zone01Id,
  type Language,
  type PathStep,
  type Project,
} from "../portfolio";

// Text for one engineering project's side panel.
type EngineeringText = {
  overview?: string;
  challenges?: string[];
  performance?: string;
  gallery?: Record<string, string>; // alt text per gallery file
  labels?: { overview?: string; architecture?: string; features?: string; challenges?: string; performance?: string }; // section title overrides
  commands?: { title: string; names: string[]; note: string }; // shown as monospace chips
  architecture: string;
  diagram: string[];
  features: string[];
  role?: string;
};

// Every visible English string. Its shape defines `Dictionary`, which the German file must match.
export const en = {
  meta: {
    title: "Mossab Idbenkellal — Digital Product Builder",
    description:
      "Mossab Idbenkellal is a Digital Product Builder in Oujda, Morocco, connecting technology, user experience, and marketing to build useful digital products.",
  },
  profile: {
    headline: "Digital Product Builder | AI-Content Creation & Email Marketing",
    location: "Oujda, Morocco",
  },
  ui: {
    skip: "Skip to content",
    nav: {
      links: ["Home", "Projects", "About", "Contact"],
      home: (name: string) => `${name}, Home`,
      main: "Main navigation",
      open: "Open navigation",
      close: "Close navigation",
      menu: "Menu",
      closeShort: "Close",
      letsTalk: "Let’s talk",
      language: "Language",
    },
    social: {
      github: (name: string) => `${name} on GitHub`,
      linkedin: (name: string) => `${name} on LinkedIn`,
      email: (name: string) => `Email ${name}`,
    },
    hero: {
      headline: ["Good questions.", "Better products."],
      viewWork: "View my work",
      aboutMe: "About me",
      process: "My working process",
      stats: "In numbers",
      steps: "How I work",
    },
    ribbon: {
      alt: "Broad orange and ivory ribbons interwoven around a central opening, representing people, purpose, and product coming together",
      labels: ["People", "Purpose", "Product"],
      reduced: "Motion disabled by reduced-motion preference",
      resume: "Resume sculpture animation",
      pause: "Pause sculpture animation",
    },
    projects: {
      overline: "Selected work",
      count: (n: number) => `${n} projects`,
      heading: ["Built around", "real needs."],
      intro: ["Independent products, practical", "tools, and marketing work."],
      details: "All details and screenshots",
      tabs: "Projects",
      slide: (i: number, n: number, title: string) => `${i} of ${n}: ${title}`,
      show: (i: number, title: string) => `Show project ${i}: ${title}`,
      built: "What I built",
      result: "Result",
      closeDetails: "Close project details",
    },
    visuals: {
      screenshots: (title: string) => `${title} screenshots`,
      slide: (i: number, n: number) => `${i} of ${n}`,
      previous: "Previous screenshot",
      next: "Next screenshot",
      show: (i: number) => `Show screenshot ${i}`,
      play: "Play slideshow",
      pause: "Pause slideshow",
      comingSoon: "Screenshot coming soon.",
      highlights: "Highlights",
      statsLabel: "Views on AI-made content",
      statsValue: "Over 2 million",
      statsUnit: "M+",
      statsFoot: "AI video + audio · YouTube Ads · DistroKid",
      funnel: "Campaign flow: Ad, Message, Order",
      funnelSteps: [
        { name: "Ad", note: "Facebook · Instagram · WhatsApp" },
        { name: "Message", note: "Buyer gets in touch" },
        { name: "Order", note: "Cash on delivery" },
      ],
      gallery: "Actual screenshots from the store listings. Select to enlarge.",
      enlarge: (alt: string) => `Enlarge screenshot: ${alt}`,
      enlarged: "Enlarged product screenshot",
      closeImage: "Close ×",
    },
    about: {
      present: "2017 – present",
      journey: "More about my journey",
      cv: "Download CV",
      cvMenu: "CV language",
      path: "My path",
      journeyTitle: "My journey",
      closeJourney: "Close my journey",
      journeyTabs: "Journey details",
      tabs: ["Experience", "Education", "Languages"],
    },
    contact: {
      overline: "Contact",
      reading: "Open to work",
      title: ["Have something", "in mind?"],
      intro: "Let’s turn a useful idea into a thoughtful digital product.",
      eyebrow: "Start a conversation",
      formTitle: "Let’s talk.",
      legend: "Your message",
      name: "Name (optional)",
      namePlaceholder: "Your name",
      email: "Email",
      emailPlaceholder: "you@example.com",
      message: "Message",
      messagePlaceholder: "Tell me a little about your idea...",
      errorEmailMissing: "Please enter your email address.",
      errorEmailInvalid: "Please enter a valid email address.",
      errorMessage: "Please tell me a little about your idea.",
      sending: "Sending…",
      sent: "Message sent",
      send: "Send message",
      unavailable: "Please use the email link below to get in touch.",
      success: "Thanks — your message has been sent. I’ll be in touch.",
      error: "Your message couldn’t be sent. Your text is saved here — please try again or email me below.",
      copy: "Copy",
      copied: "Copied",
      copyLabel: "Copy email address",
      copiedLabel: "Email copied",
      copiedStatus: "Email address copied.",
      copyManual: "Please select and copy the email address above.",
      socials: "Social links",
      backToTop: "Back to top",
    },
  },
  home: {
    introduction:
      "I’m Mossab. I connect technology and marketing and build digital products from idea to launch.",
    process: ["Diagnose", "Model", "Build", "Measure"],
    steps: [
      { title: "Diagnose", description: "Find the real problem before choosing a solution." },
      {
        title: "Model",
        description: "Plan the simplest version that could work, and decide what to measure.",
      },
      { title: "Build", description: "Ship a working product people can actually use." },
      { title: "Measure", description: "Read the results, keep what works, and fix what doesn’t." },
    ],
    // Real numbers only. Each one is backed by a project or a CV entry.
    stats: [
      { value: 2, unit: "M+", label: "views on AI-made content" },
      { value: 3, unit: "", label: "Chrome extensions" },
      { value: 1, unit: "", label: "Android app on Google Play" },
      { value: 2, unit: "yrs", label: "in email marketing" },
    ],
  },
  // Facts and links only, never invented outcomes. Screenshots are real listing images.
  projects: [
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
            { label: "Get it on Google Play", href: links.play, kind: "play" },
            { label: "Privacy policy", href: links.wortsuchePrivacy },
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
            { label: "Chrome Web Store", href: links.inspectorStore, kind: "store" },
            { label: "GitHub", href: links.inspectorGithub, kind: "github" },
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
            { label: "Chrome Web Store", href: links.radioStore, kind: "store" },
            { label: "GitHub", href: links.radioGithub, kind: "github" },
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
            { label: "Chrome Web Store", href: links.prayerStore, kind: "store" },
            { label: "GitHub", href: links.prayerGithub, kind: "github" },
            { label: "Privacy policy", href: links.prayerPrivacy },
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
          problem: "Regular video and audio for four platforms needs a fast, repeatable production process.",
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
          problem: "Cash-on-delivery products have to reach buyers on the channels they already use.",
          built: ["Cash-on-delivery (COD) campaigns.", "Ads on Facebook and Instagram.", "Ads on WhatsApp."],
          links: [],
          shots: [],
        },
      ],
    },
  ] as Project[],
  zone01: {
    title: "Zone01 projects",
    reading: "Built at Zone01 Oujda",
    region: "Zone01 projects",
    prev: "Previous project",
    next: "Next project",
    dots: "Carousel position",
    dot: (i: number, n: number, title: string) => `${i} of ${n}: ${title}`,
    details: (title: string) => `Details: ${title}`,
    team: "Team project",
    play: "Play",
    more: "More projects on GitHub",
    moreTech: "More technologies",
    github: (title: string) => `${title} on GitHub`,
    // Badge names that are words, not product names.
    tech: { "User research": "User research", "Usability testing": "Usability testing" } as Record<string, string>,
    cards: {
      social: {
        category: "Full stack · Real-time",
        line: "Facebook-like social network with groups, events, real-time chat and live notifications.",
        alt: "Cover of the Social Network project: feed, chat and notifications",
      },
      "01blog": {
        category: "Full stack · Java",
        line: "Blogging platform with JWT auth, media posts, follows, notifications, reports and an admin dashboard.",
        alt: "Cover illustration of the 01Blog feed and admin dashboard",
      },
      seamstress: {
        category: "UX design · Case study",
        line: "Smart order form for a one-person swimwear business: research, persona, user flow, prototype and a usability test with 5 participants.",
      },
      "java-localserver": { category: "Backend · Networking", line: "HTTP/1.1 server written from scratch with java.nio only: one thread, sessions and CGI." },
      "0-shell": { category: "Systems · Rust", line: "Unix-like shell in Rust with its own built-in commands, quote handling and path expansion." },
      "make-your-game": { category: "Front end · Game", line: "Brick Breaker game in plain JavaScript and DOM, without canvas or frameworks." },
      "lem-in": {
        category: "Algorithms · Go",
        line: "Moves a colony of ants through a graph in as few turns as possible, from small maps to 23,200 rooms.",
      },
    } as Record<Zone01Id, { category: string; line: string; alt?: string }>,
  },
  caseStudy: {
    title: "Seamstress",
    close: "Close case study",
    meta: ["Solo project", "4 days", "UX module, Zone01 Oujda"],
    hmw: "How might we help Elsa reduce the time spent on order communication while ensuring that clients can easily customize their swimsuits?",
    alts: {
      interviews: "Interview notes from five customers, A to E",
      persona: "Persona photo: Elsa, 28, seamstress",
      ideation: "Ideation board: worst ideas and the good ideas they were flipped into",
      userFlow: "User flow from start through the form to order confirmed",
      card: "Cover illustration of the Seamstress order form concept",
    },
    sections: {
      context: "Context",
      persona: "Persona",
      insights: "Key insights from the interviews",
      problem: "Problem statement",
      ideation: "Ideation",
      solution: "Solution",
      test: "Usability test",
      learnings: "Key learnings",
      change: "Change",
    },
    context:
      "Elsa sells custom swimsuits on Instagram. Every order means a long DM conversation to collect the shape, size, colors and delivery date, and customers often forget one of them. I interviewed five of her customers to understand where the time goes.",
    persona: {
      about:
        "Elsa is a 28-year-old seamstress who makes custom swimsuits and sells them on Instagram. She loses time in long DM conversations collecting shape, size, color and delivery details, and wants a more organized, faster way to take orders.",
      lists: [
        { title: "Goals", items: ["Save time during the ordering process.", "Have a clear overview of upcoming orders and delivery deadlines."] },
        { title: "Frustrations", items: ["No centralized system to track or summarize orders.", "Loses a lot of time asking every new customer the same questions: shape, size, color, delivery date."] },
        { title: "Behaviors", items: ["Uses Instagram as her main channel for communication and sales.", "Keeps notes in her phone or notebook but often forgets details."] },
        { title: "Needs", items: ["Less back-and-forth communication with customers.", "A structured form that gathers size, shape, colors and delivery expectations.", "A simple way to collect customer details automatically."] },
      ],
    },
    insights: [
      { title: "Communication is slow and repetitive", text: "Elsa explains the same things to every customer." },
      { title: "Customers don't know what to provide", text: "Shape, size, colors, delivery date: most customers forget at least one." },
      { title: "Delivery expectations are unclear", text: "Clients don't know that each piece takes 6 hours to make." },
    ],
    ideation: {
      text: "Two techniques: first the worst possible ideas, each flipped into a good one; then brainwriting 6-3-5. The ideas were clustered into themes and dot-voted.",
      concept: "Chosen concept: Elsa's Smart Order Form",
      features: [
        "Opens from the Instagram bio link, built mobile-first",
        "Visual choice of shape, colors and style",
        "Calendar with Elsa's availability",
        "Delivery date calculated from the number of pieces (6 hours each)",
        "Order summary before confirming, confirmation in Elsa's DMs",
      ],
    },
    solution: {
      flow: ["Welcome", "Swimsuit Details", "Measurements", "Delivery & Contact", "Summary", "Confirmation"],
      text: "A mid-fidelity mobile prototype in black, white and grey, to focus on navigation, content and usability.",
      screens: [
        { n: 2, alt: "Swimsuit details: type, shape and colors" },
        { n: 3, alt: "Measurements: bust, waist, hips, height and an optional photo" },
        { n: 4, alt: "Delivery and contact: production time and a calendar" },
        { n: 5, alt: "Order summary with Edit and Confirm" },
      ],
    },
    test: {
      text: "Test of the mobile prototype with 5 participants. Task: order a custom swimsuit, from the welcome screen to the confirmation.",
      result: "5 of 5 participants completed the order.",
      learnings: [
        { title: "The main action buttons need to be more visible", text: "Some users hesitated before pressing Next or Confirm.", change: "Larger buttons, more spacing, stronger contrast." },
        { title: "Some measurement fields need clarification", text: "Words like Bust, Chest or Torso confused some users.", change: "Tooltips or a \"How to measure\" visual guide." },
        { title: "The calendar is a highly valued feature", text: "Every participant said the delivery calendar made the process feel more reassuring." },
        { title: "The summary screen builds trust", text: "Users liked reviewing their choices before confirming.", change: "Prioritize the important information and group related details." },
        { title: "Microcopy reduces stress", text: "A few users were afraid of entering measurements wrong; reassuring messages made a big difference." },
      ],
    },
    links: { github: "GitHub", figjam: "User flow (FigJam)" },
  },
  engineering: {
    close: "Close project details",
    architecture: "Architecture",
    diagram: "Architecture diagram",
    stack: "Tech stack",
    features: "Key features",
    role: "My role",
    links: "Links",
    overview: "Overview",
    challenges: "Technical challenges",
    performance: "Performance",
    gallery: "Screenshots",
    galleryNote: "Screenshots of the game. Select to enlarge.",
    items: {
      "make-your-game": {
        overview:
          "A Brick Breaker game for the Zone01 brief: plain JavaScript and DOM elements only, with no canvas and no framework, played with the keyboard and aiming for 60 FPS. The ball, the paddle and the 15 bricks are <div> elements that the code moves and removes.",
        architecture:
          "Five scripts, loaded in order. game.js keeps the shared state (score, hearts, time, pause and game-over flags) in global variables, creates the GameManager and listens to the keyboard. GameManager builds the 5 × 3 brick grid, starts, pauses, resumes and restarts the game, and runs the countdown on a 100 ms interval. There is no single game loop: Ball runs its own requestAnimationFrame loop that moves the ball, checks walls, paddle and bricks with getBoundingClientRect() and updates score and hearts, while Paddle runs a second loop only while an arrow key is held. Positions are written to style.left and style.top.",
        diagram: ["Keyboard (Space, ← →)", "GameManager", "Ball loop · Paddle loop (requestAnimationFrame)", "Collisions (getBoundingClientRect)", "DOM (left / top)", "HUD · Pause menu"],
        features: [
          "Ball physics: constant speed, with a bounce angle that depends on where the ball hits the paddle (up to ±45°)",
          "Smooth held-key controls: holding an arrow key moves the paddle every frame until the key is released",
          "Score (100 XP per brick), 3 hearts and a 3-minute countdown",
          "Pause with Space or by opening How to Play; the pause menu offers Resume and Restart",
          "Responsive layout: the game area scales with the viewport, with breakpoints at 768 px and 480 px",
        ],
        challenges: [
          "Two animation loops on requestAnimationFrame: the ball's runs during play, the paddle's only while a key is held, and holding the key does not start a second loop.",
          "Pausing stops everything: it cancels the animation frame and clears the timer interval, and resuming restarts both, so the clock never runs while paused or after a lost heart.",
          "Constant ball speed: after a paddle hit, the new direction comes from sin and cos of the impact angle, and the speed is kept with Pythagoras.",
        ],
        performance:
          "Measured in Chrome (headless, version 149) on a Linux desktop, in two runs of about 30 seconds of play: 59.5 FPS on average, median frame time 16.7 ms, and 1–2 of about 1,700 frames longer than 20 ms. Next step: move elements with transform and cache sizes instead of reading the layout every frame.",
        gallery: {
          "make-your-game/gameplay.webp": "Gameplay: bricks, ball and paddle, with time, XP and hearts above",
          "make-your-game/game-over.webp": "Game over screen with a Restart button",
          "make-your-game/how-to-play.webp": "How to Play window listing the controls",
        },
      },
      "01blog": {
        overview:
          "The frontend uses Angular with Bootstrap 5 and Bootstrap Icons; the backend uses Spring Boot, Spring Security and JPA on PostgreSQL.",
        architecture:
          "An Angular single-page app talks to a Spring Boot REST API. A JWT filter authenticates each request, and Angular route guards protect the user and admin pages. Controllers call services, services use Spring Data JPA repositories on PostgreSQL, and uploaded media is stored on disk.",
        diagram: ["Angular SPA", "JWT filter", "REST controllers", "Services", "JPA · PostgreSQL"],
        features: [
          "Register and log in with JWT; user and admin roles",
          "Posts with up to 5 images or videos, likes and comments",
          "Profile pictures",
          "Follow users, with read/unread notifications",
          "Report posts and users",
          "Admin dashboard to moderate users, posts and reports",
        ],
      },
      "0-shell": {
        labels: { architecture: "How it works", features: "Details worth showing", performance: "Scope" },
        overview:
          "A lightweight Unix-like shell written in Rust. Every command is implemented in Rust inside the shell itself; it does not start external programs.",
        architecture:
          "The shell loop shows a prompt with the current folder and reads a line. The parser splits it into arguments character by character: it handles single and double quotes, backslash escapes and ~, and asks for another line while a quote is still open. The command name is matched to one of the built-in modules, each in its own file under src/commands; an unknown command prints \"Command <name> not found\". Errors go to stderr, in the style of the usual Unix messages.",
        diagram: ["Input loop", "Parser (quotes, \\, ~, multi-line)", "Command dispatch", "Built-in modules", "Output & errors"],
        commands: {
          title: "Commands",
          names: ["cat", "cd", "clear", "cp", "echo", "exit", "ls", "mkdir", "mv", "pwd", "rm", "touch"],
          note: "Options: ls -l, -a and -F; rm -r; cd - and cd ~. cp copies a whole folder when the source is a folder.",
        },
        features: [
          "Single and double quotes, and backslash escaping",
          "Multi-line input: an open quote continues on the next line (quote> / dquote>)",
          "Safe rm: refuses to remove . and ..",
          "Clear error messages, e.g. \"rm: cannot remove 'x': No such file or directory\"",
          "Runs in Docker",
        ],
        performance: "Pipes (|), redirections (>, <) and background job control were not part of this version.",
        role: "Implemented the cat, rm, pwd, clear and touch commands and worked on the shell loop.",
      },
      "java-localserver": {
        labels: { performance: "Limitations" },
        overview:
          "Written from scratch with java.nio only: no frameworks such as Netty or Jetty, and no external libraries. Even the JSON config parser is hand-written, and the config is validated at startup.",
        architecture:
          "Main reads config.json, creates one Router per server and binds every host and port. Server runs non-blocking sockets on a single thread with one Selector event loop. The Router matches the route (longest prefix wins), checks the method and serves static files and directory listings, uploads, deletes, CGI or the configured error page.",
        diagram: ["config.json", "Selector event loop", "Router", "Static · Upload · Session · CGI", "HTTP response"],
        features: [
          "GET, POST and DELETE allowed per route; any other method returns 405",
          "Several ports per server and several servers in one config file",
          "Static files with the MIME type from the file extension, autoindex and default files",
          "Custom error pages for 400, 403, 404, 405, 413 and 500",
          "Multipart upload with a request body size limit (413)",
          "Cookie sessions: login, profile and logout",
          "Python CGI with ProcessBuilder, CGI environment variables including PATH_INFO, and a timeout",
        ],
        performance: "CGI blocks the event loop while a script runs. Large uploads split across several packets and chunked requests are not fully supported yet.",
        role: "Built most of the server: the configuration parser and validation, the server core and router, and the CGI handler.",
      },
      "lem-in": {
        labels: { overview: "The problem", architecture: "How it works", features: "Two search strategies", challenges: "Reliability" },
        overview:
          "All ants start in ##start and must reach ##end through rooms joined by tunnels. Each room holds one ant at a time (start and end excepted), each tunnel can be used once per turn, and each ant moves at most once per turn. The goal is the fewest turns, and with many ants several paths that share no room often beat the single shortest one.",
        architecture:
          "A Go command-line program using only the standard library. It parses and validates the map, searches for paths, groups paths that share no room, counts the turns for every candidate group and keeps the one with the fewest, then splits the ants across those paths and prints the moves turn by turn. A path with k rooms takes k − 1 turns for its first ant, and each further ant arrives one turn later.",
        diagram: ["Parse & validate", "Path search (DFS or BFS)", "Group paths", "Fewest turns", "Send ants"],
        features: [
          "Small maps (links − rooms ≤ 10): a DFS lists every path that never visits a room twice, and paths that share no room are grouped.",
          "Big maps: BFS / Edmonds-Karp on a flow network where each room is split into in and out with capacity 1, so no two paths share a room; reverse edges let a new path reroute an earlier one.",
          "Safety net: the DFS stops after 1,000 paths or 1 second, and the program switches to the BFS.",
          "The BFS stops when no route is left, or when there are as many paths as ants.",
        ],
        challenges: [
          "Invalid input prints \"ERROR: invalid data format\" with a short reason and no moves; the code detects 17 cases, from bad ant counts to duplicate links and a missing path.",
          "Room names, coordinates and links are stored in maps, so every duplicate check is a single lookup, which keeps parsing fast on large files.",
          "A unit test (TestDFSSafetyNetFallsBackToBFS) runs a small map with 2,048 paths and checks that the DFS stops at the 1,000-path limit and the BFS finds the only valid path.",
        ],
        performance:
          "From the README, measured on an Intel Core i5-13420H, three runs per map as a compiled binary: the 600k map (23,200 rooms, 511,305 links, 4,000 ants) takes 1.8 to 2.1 s and finishes in 137 turns; the 1k_400 map (289 rooms, 696 links, 400 ants) takes 7 to 18 ms and 48 turns. Both use the BFS search.",
      },
      social: {
        labels: { challenges: "Security" },
        overview:
          "A Facebook-like social network, built as a team project: a Go backend, SQLite with migrations and a Next.js frontend. Login uses sessions and cookies.",
        architecture:
          "The Go backend follows a hexagonal architecture (ports and adapters). HTTP and WebSocket handlers call the services, which hold the business rules and every access check. The services reach SQLite through repository ports and push chat messages and notifications through a realtime port to a WebSocket hub.",
        diagram: ["Next.js", "HTTP / WebSocket handlers", "Services (access rules)", "Ports", "SQLite repositories · WebSocket hub"],
        features: [
          "Public and private profiles, with follow requests",
          "Posts with three privacy levels and an image or GIF",
          "Comments with text, an image or both",
          "Groups with invitations and join requests",
          "Group events with Going / Not going",
          "Private and group chat with emojis and online status",
          "Live notifications over WebSockets",
        ],
        challenges: [
          "Access checks live in the services, not in the handlers or SQL",
          "Passwords are hashed with bcrypt",
          "Every SQL query uses prepared statements",
          "CORS and the WebSocket only accept the frontend's origin",
          "Uploaded images are checked by their content: JPEG, PNG or GIF only",
        ],
        // TODO: role — what you built on Social Network (shown once filled in).
      },
    } as Record<EngineeringId, EngineeringText>,
  },
  about: {
    label: "A little about me",
    heading: ["I like understanding", "how things work."],
    portraitAlt: `Portrait of ${profile.fullName}`,
    introduction:
      "I’m Mossab — a digital product builder with a background in physics and diagnostics, and a focus on code, marketing and content.",
    disciplines: ["Physics", "Code", "Marketing"],
    // Sequence of the path; one lesson each. Years match the entries below.
    path: [
      { year: "2017", title: "Physics", icon: "atom", lesson: "Form a hypothesis, then trust the measurement." },
      {
        year: "2017",
        title: "Diagnostics",
        icon: "wrench",
        lesson: "Trace a fault step by step until the cause is proven.",
      },
      { year: "2019", title: "Software", icon: "code", lesson: "Turn a fix into something repeatable that ships." },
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
    ] as PathStep[],
    experience: [
      { title: "Content & product work", detail: "Independent", period: "2026 – present" },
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
    ] as BackgroundEntry[],
    education: [
      { title: "Project-based software development", detail: "Zone01 Oujda", period: "2024 – present" },
      { title: "Computer engineering", detail: "ENSA Tangier", period: "2023 – 2024" },
      { title: "Software development technician", detail: "Oujda", period: "2019 – 2021" },
      { title: "Licence (Bachelor) in Physics", detail: "Université Mohammed Premier", period: "2017 – 2021" },
      { title: "Vehicle diagnostics & embedded electronics technician", detail: "Oujda", period: "2017 – 2019" },
    ] as BackgroundEntry[],
    // `bar` only draws the level (Native = full); it is not a separate claim.
    languages: [
      { name: "Arabic", level: "Native", bar: 1 },
      { name: "German", level: "B1", bar: 0.5 },
      { name: "English", level: "Intermediate", bar: 0.5 },
      { name: "French", level: "Basic", bar: 0.25 },
    ] as Language[],
  },
};

export type Dictionary = typeof en;
