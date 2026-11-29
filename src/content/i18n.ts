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
} from "./portfolio";

export type Lang = "en" | "de";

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

// Every visible string, per language. `de` is typed as `Dictionary`,
// so a missing or extra key in either language fails the TypeScript build.
const en = {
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
      social: { category: "Full stack · Real-time", line: "Social network with groups, events, real-time chat and notifications." },
      "01blog": { category: "Full stack · Java", line: "Blogging platform with JWT auth, roles and an admin moderation panel." },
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
    } as Record<Zone01Id, { category: string; line: string }>,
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
        architecture:
          "An Angular single-page app talks to a Spring Boot REST API. A JWT filter authenticates each request, and Angular route guards protect the user and admin pages. Controllers call services, services use Spring Data JPA repositories on PostgreSQL, and uploaded media is stored on disk.",
        diagram: ["Angular SPA", "JWT filter", "REST controllers", "Services", "JPA · PostgreSQL"],
        features: [
          "Register and log in with JWT; user and admin roles",
          "Posts with image and video uploads, likes and comments",
          "Follow users, with notifications for likes, comments, follows and new posts",
          "Report posts and users",
          "Admin dashboard: ban users, hide posts, change roles, review reports",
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
        architecture:
          "A Go backend on SQLite, with schema migrations through golang-migrate, and a separate frontend. Each runs in its own Docker image. Login uses sessions and cookies; private and group chat run over Gorilla WebSocket.",
        diagram: ["Frontend (Docker)", "Go backend (Docker)", "Gorilla WebSocket", "SQLite · golang-migrate"],
        features: [
          "Register and log in with sessions and cookies",
          "Followers with follow requests; public and private profiles",
          "Posts with images and three privacy levels",
          "Groups with invitations, and events (going / not going)",
          "Private and group chat over WebSockets, and notifications",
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

const de: Dictionary = {
  meta: {
    title: "Mossab Idbenkellal — Digital Product Builder",
    description:
      "Mossab Idbenkellal ist Digital Product Builder in Oujda, Marokko, und verbindet Technologie, User Experience und Marketing zu nützlichen digitalen Produkten.",
  },
  profile: {
    headline: "Digital Product Builder | KI-Content-Erstellung & E-Mail-Marketing",
    location: "Oujda, Marokko",
  },
  ui: {
    skip: "Zum Inhalt springen",
    nav: {
      links: ["Start", "Projekte", "Über mich", "Kontakt"],
      home: (name) => `${name}, Startseite`,
      main: "Hauptnavigation",
      open: "Navigation öffnen",
      close: "Navigation schließen",
      menu: "Menü",
      closeShort: "Schließen",
      letsTalk: "Kontakt aufnehmen",
      language: "Sprache",
    },
    social: {
      github: (name) => `${name} auf GitHub`,
      linkedin: (name) => `${name} auf LinkedIn`,
      email: (name) => `E-Mail an ${name}`,
    },
    hero: {
      headline: ["Gute Fragen.", "Bessere Produkte."],
      viewWork: "Projekte ansehen",
      aboutMe: "Über mich",
      process: "Mein Arbeitsprozess",
      stats: "In Zahlen",
      steps: "So arbeite ich",
    },
    ribbon: {
      alt: "Breite orange und elfenbeinfarbene Bänder, die sich um eine zentrale Öffnung verflechten – ein Bild für Menschen, Ziel und Produkt, die zusammenkommen",
      labels: ["Menschen", "Ziel", "Produkt"],
      reduced: "Animation wegen der Einstellung „Bewegung reduzieren“ deaktiviert",
      resume: "Animation der Skulptur fortsetzen",
      pause: "Animation der Skulptur pausieren",
    },
    projects: {
      overline: "Ausgewählte Arbeiten",
      count: (n) => `${n} Projekte`,
      heading: ["Entwickelt für", "echte Bedürfnisse."],
      intro: ["Eigene Produkte, praktische", "Tools und Marketingarbeit."],
      details: "Alle Details und Screenshots",
      tabs: "Projekte",
      slide: (i, n, title) => `${i} von ${n}: ${title}`,
      show: (i, title) => `Projekt ${i} anzeigen: ${title}`,
      built: "Was ich gebaut habe",
      result: "Ergebnis",
      closeDetails: "Projektdetails schließen",
    },
    visuals: {
      screenshots: (title) => `Screenshots von ${title}`,
      slide: (i, n) => `${i} von ${n}`,
      previous: "Vorheriger Screenshot",
      next: "Nächster Screenshot",
      show: (i) => `Screenshot ${i} anzeigen`,
      play: "Diashow abspielen",
      pause: "Diashow anhalten",
      comingSoon: "Screenshot folgt in Kürze.",
      highlights: "Highlights",
      statsLabel: "Aufrufe von KI-generierten Inhalten",
      statsValue: "Über 2 Millionen",
      statsUnit: "Mio.+",
      statsFoot: "KI-Video + Audio · YouTube Ads · DistroKid",
      funnel: "Kampagnenablauf: Anzeige, Nachricht, Bestellung",
      funnelSteps: [
        { name: "Anzeige", note: "Facebook · Instagram · WhatsApp" },
        { name: "Nachricht", note: "Kunde meldet sich" },
        { name: "Bestellung", note: "Zahlung bei Lieferung" },
      ],
      gallery: "Originale Screenshots aus den Store-Einträgen. Zum Vergrößern auswählen.",
      enlarge: (alt) => `Screenshot vergrößern: ${alt}`,
      enlarged: "Vergrößerter Produkt-Screenshot",
      closeImage: "Schließen ×",
    },
    about: {
      present: "2017 – heute",
      journey: "Mehr über meinen Werdegang",
      cv: "Lebenslauf herunterladen",
      cvMenu: "Sprache des Lebenslaufs",
      path: "Mein Weg",
      journeyTitle: "Mein Werdegang",
      closeJourney: "Werdegang schließen",
      journeyTabs: "Details zum Werdegang",
      tabs: ["Berufserfahrung", "Ausbildung", "Sprachen"],
    },
    contact: {
      overline: "Kontakt",
      reading: "Verfügbar",
      title: ["Eine Idee", "im Kopf?"],
      intro: "Machen wir aus einer nützlichen Idee ein durchdachtes digitales Produkt.",
      eyebrow: "Gespräch beginnen",
      formTitle: "Sprechen wir.",
      legend: "Ihre Nachricht",
      name: "Name (optional)",
      namePlaceholder: "Ihr Name",
      email: "E-Mail",
      emailPlaceholder: "name@beispiel.de",
      message: "Nachricht",
      messagePlaceholder: "Erzählen Sie kurz von Ihrer Idee …",
      errorEmailMissing: "Bitte geben Sie Ihre E-Mail-Adresse ein.",
      errorEmailInvalid: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
      errorMessage: "Bitte beschreiben Sie Ihre Idee kurz.",
      sending: "Wird gesendet …",
      sent: "Nachricht gesendet",
      send: "Nachricht senden",
      unavailable: "Bitte nutzen Sie den E-Mail-Link unten, um Kontakt aufzunehmen.",
      success: "Danke – Ihre Nachricht wurde gesendet. Ich melde mich bei Ihnen.",
      error:
        "Ihre Nachricht konnte nicht gesendet werden. Ihr Text bleibt hier erhalten – bitte versuchen Sie es erneut oder schreiben Sie mir per E-Mail.",
      copy: "Kopieren",
      copied: "Kopiert",
      copyLabel: "E-Mail-Adresse kopieren",
      copiedLabel: "E-Mail-Adresse kopiert",
      copiedStatus: "E-Mail-Adresse kopiert.",
      copyManual: "Bitte markieren und kopieren Sie die E-Mail-Adresse oben.",
      socials: "Soziale Netzwerke",
      backToTop: "Nach oben",
    },
  },
  home: {
    introduction:
      "Ich bin Mossab. Ich verbinde Technologie und Marketing und entwickle digitale Produkte von der Idee bis zum Launch.",
    process: ["Analysieren", "Modellieren", "Bauen", "Messen"],
    steps: [
      { title: "Analysieren", description: "Erst das eigentliche Problem finden, dann die Lösung wählen." },
      {
        title: "Modellieren",
        description: "Die einfachste Version planen, die funktionieren kann – und festlegen, was gemessen wird.",
      },
      { title: "Bauen", description: "Ein funktionierendes Produkt ausliefern, das Menschen wirklich nutzen können." },
      { title: "Messen", description: "Ergebnisse auswerten, Bewährtes behalten, Schwachstellen beheben." },
    ],
    stats: [
      { value: 2, unit: "Mio.+", label: "Aufrufe von KI-generierten Inhalten" },
      { value: 3, unit: "", label: "Chrome-Erweiterungen" },
      { value: 1, unit: "", label: "Android-App bei Google Play" },
      { value: 2, unit: "Jahre", label: "im E-Mail-Marketing" },
    ],
  },
  projects: [
    {
      id: "wortsuche",
      title: "Wortsuche",
      tab: "Wortsuche",
      icon: "smartphone",
      category: "Android-App, Flutter",
      group: "products",
      visual: "phone",
      chips: [
        { icon: "levels", label: "A1 → B2" },
        { icon: "offline", label: "Offline" },
        { icon: "languages", label: "Bedeutungen auf EN / AR" },
        { icon: "store", label: "Google Play" },
      ],
      summary: "Deutschen Wortschatz mit Wortsuchrätseln lernen.",
      entries: [
        {
          name: "Wortsuche",
          problem: "Vokabellisten sind eine trockene Art, deutsche Wörter zu lernen.",
          built: [
            "Wortsuchrätsel in vier Niveaustufen von A1 bis B2, mit thematischen Etappen.",
            "Jedes gefundene Wort zeigt seine Bedeutung und Beispielsätze – auf Englisch oder Arabisch.",
            "Funktioniert offline und speichert den Fortschritt auf dem Gerät.",
          ],
          result: "Veröffentlicht bei Google Play. GEO-Optimierung läuft.",
          links: [
            // The badge image itself is Google's English badge, so its alt text stays English.
            { label: "Get it on Google Play", href: links.play, kind: "play" },
            { label: "Datenschutzerklärung", href: links.wortsuchePrivacy },
          ],
          shots: [
            phone(2, "Startbildschirm von Wortsuche mit der Niveauauswahl A1 bis B2"),
            phone(1, "Etappenliste für Niveau A1, beginnend mit der Etappe „Obst“"),
            phone(3, "Wortsuchgitter mit den gefundenen Wörtern Banane und Mango und der Bedeutung von „die Banane“ auf Englisch"),
            phone(4, "Dasselbe Rätsel mit der Bedeutung von „die Banane“ auf Arabisch"),
          ],
        },
      ],
    },
    {
      id: "extensions",
      title: "Chrome-Erweiterungen",
      tab: "Chrome-Erweiterungen",
      icon: "puzzle",
      category: "Browser-Tools",
      group: "products",
      visual: "browser",
      chips: [
        { icon: "terminal", label: "Konsole + Netzwerk" },
        { icon: "layers", label: "Gruppierte Fehler" },
        { icon: "copy", label: "Kopieren mit einem Klick" },
        { icon: "puzzle", label: "3 veröffentlichte Erweiterungen" },
      ],
      summary: "Smart Error Inspector, Auto Radio Button und Prayer Timer.",
      entries: [
        {
          name: "Smart Error Inspector",
          problem: "Fehler in der Browserkonsole sind unübersichtlich und schwer zu teilen.",
          built: [
            "Erfasst Konsolenmeldungen, Laufzeitfehler und fehlgeschlagene Netzwerkanfragen.",
            "Gruppiert wiederholte Fehler mit Angabe der Häufigkeit.",
            "Kopiert einen Fehlerbericht mit einem Klick.",
          ],
          result: "Verfügbar im Chrome Web Store.",
          links: [
            { label: "Chrome Web Store", href: links.inspectorStore, kind: "store" },
            { label: "GitHub", href: links.inspectorGithub, kind: "github" },
          ],
          shots: [
            browser("inspector-console.png", "Smart Error Inspector zeigt einen Laufzeitfehler auf einer lokalen Testseite"),
            browser("inspector-details.png", "Smart Error Inspector zeigt eine 401-Antwort auf eine Login-Anfrage"),
            browser("inspector-panel.png", "Smart Error Inspector ist außerhalb lokaler Entwicklungs-URLs inaktiv"),
          ],
        },
        {
          name: "Auto Radio Button",
          problem: "Lange Formulare voller JA/NEIN-Fragen bedeuten immer wieder denselben Klick.",
          built: [
            "Erkennt JA/NEIN-Optionsfelder auf der aktuellen Seite.",
            "Wählt automatisch JA, wenn ein Formular JA/NEIN-Optionen enthält.",
            "Zeigt direkt im Pop-up, ob die Erweiterung aktiv ist.",
          ],
          result: "Verfügbar im Chrome Web Store.",
          links: [
            { label: "Chrome Web Store", href: links.radioStore, kind: "store" },
            { label: "GitHub", href: links.radioGithub, kind: "github" },
          ],
          shots: [
            browser("auto-radio.png", "Auto Radio Button wählt in einem Beispielformular die Optionen „YES“ aus", 640, 400),
          ],
        },
        {
          name: "Prayer Timer",
          problem: "Wer Gebetszeiten nachsehen will, muss dafür den Browser verlassen und eine andere App öffnen.",
          built: [
            "Zeigt die heutigen Gebetszeiten direkt im Browser.",
            "Erkennt den Standort automatisch oder lässt eine Stadt auswählen.",
            "Benachrichtigt, wenn das nächste Gebet bevorsteht.",
          ],
          result: "Verfügbar im Chrome Web Store.",
          links: [
            { label: "Chrome Web Store", href: links.prayerStore, kind: "store" },
            { label: "GitHub", href: links.prayerGithub, kind: "github" },
            { label: "Datenschutzerklärung", href: links.prayerPrivacy },
          ],
          shots: [
            browser("prayer-timer/screen-1.webp", "Pop-up von Prayer Timer mit den heutigen Gebetszeiten auf Arabisch für Oujda, Marokko"),
            browser("prayer-timer/screen-2.webp", "Pop-up von Prayer Timer mit den Gebetszeiten auf Englisch"),
            browser("prayer-timer/screen-3.webp", "Standortformular von Prayer Timer mit Feldern für Stadt und Land"),
            browser("prayer-timer/screen-4.webp", "Chrome-Benachrichtigung von Prayer Timer: Es ist fast Zeit für Fajr"),
          ],
        },
      ],
    },
    {
      id: "content",
      title: "Content-Produktion mit KI",
      tab: "KI-Content-Produktion",
      icon: "clapperboard",
      category: "Video und Audio",
      group: "marketing",
      visual: "stats",
      chips: [
        { icon: "views", label: "2 Mio.+ Aufrufe" },
        { icon: "share", label: "YouTube · TikTok · Instagram · Facebook" },
        { icon: "sparkles", label: "KI-Video + Audio" },
      ],
      summary: "KI-generierte Videos und Audios für YouTube, TikTok, Instagram und Facebook.",
      metric: "2 Mio.+ Aufrufe",
      entries: [
        {
          name: "Content-Produktion mit KI",
          problem:
            "Regelmäßige Videos und Audios für vier Plattformen erfordern einen schnellen, wiederholbaren Produktionsprozess.",
          built: [
            "Videos und Audios, produziert mit KI-Tools.",
            "Veröffentlicht auf YouTube, TikTok, Instagram und Facebook.",
            "Beworben mit YouTube Ads; Musik vertrieben über DistroKid.",
          ],
          result: "Über 2 Millionen Aufrufe.",
          links: [],
          shots: [],
        },
      ],
    },
    {
      id: "ecommerce",
      title: "E-Commerce-Kampagnen",
      tab: "E-Commerce",
      icon: "bag",
      category: "Paid Social",
      group: "marketing",
      visual: "funnel",
      chips: [
        { icon: "cash", label: "COD-Kampagnen" },
        { icon: "megaphone", label: "Anzeigen auf Facebook · Instagram · WhatsApp" },
      ],
      summary: "Kampagnen mit Zahlung bei Lieferung (COD) über Anzeigen auf Facebook, Instagram und WhatsApp.",
      entries: [
        {
          name: "E-Commerce-Kampagnen",
          problem: "Produkte mit Zahlung bei Lieferung müssen Kunden auf den Kanälen erreichen, die sie ohnehin nutzen.",
          built: [
            "Kampagnen mit Zahlung bei Lieferung (COD).",
            "Anzeigen auf Facebook und Instagram.",
            "Anzeigen auf WhatsApp.",
          ],
          links: [],
          shots: [],
        },
      ],
    },
  ],
  zone01: {
    title: "Zone01-Projekte",
    reading: "Entwickelt bei Zone01 Oujda",
    region: "Zone01-Projekte",
    prev: "Vorheriges Projekt",
    next: "Nächstes Projekt",
    dots: "Position im Karussell",
    dot: (i, n, title) => `${i} von ${n}: ${title}`,
    details: (title) => `Details: ${title}`,
    team: "Teamprojekt",
    play: "Spielen",
    more: "Weitere Projekte auf GitHub",
    moreTech: "Weitere Technologien",
    github: (title) => `${title} auf GitHub`,
    tech: { "User research": "Nutzerforschung", "Usability testing": "Usability-Tests" },
    cards: {
      social: { category: "Full Stack · Echtzeit", line: "Soziales Netzwerk mit Gruppen, Events, Echtzeit-Chat und Benachrichtigungen." },
      "01blog": { category: "Full Stack · Java", line: "Blogplattform mit JWT-Login, Rollen und einem Admin-Bereich zur Moderation." },
      seamstress: {
        category: "UX-Design · Fallstudie",
        line: "Smartes Bestellformular für ein Ein-Personen-Bademodenlabel: Recherche, Persona, User Flow, Prototyp und ein Usability-Test mit 5 Teilnehmerinnen.",
      },
      "java-localserver": { category: "Backend · Netzwerk", line: "HTTP/1.1-Server von Grund auf, nur mit java.nio: ein Thread, Sessions und CGI." },
      "0-shell": { category: "Systeme · Rust", line: "Unix-ähnliche Shell in Rust mit eigenen eingebauten Befehlen, Behandlung von Anführungszeichen und Pfaderweiterung." },
      "make-your-game": { category: "Frontend · Spiel", line: "Brick-Breaker-Spiel in reinem JavaScript und DOM, ohne Canvas oder Frameworks." },
      "lem-in": {
        category: "Algorithmen · Go",
        line: "Bringt eine Ameisenkolonie in möglichst wenigen Zügen durch einen Graphen, von kleinen Karten bis zu 23.200 Räumen.",
      },
    },
  },
  caseStudy: {
    title: "Seamstress",
    close: "Fallstudie schließen",
    meta: ["Soloprojekt", "4 Tage", "UX-Modul, Zone01 Oujda"],
    hmw: "Wie könnten wir Elsa helfen, weniger Zeit mit Bestellkommunikation zu verbringen, und dabei sicherstellen, dass Kundinnen ihre Badeanzüge leicht anpassen können?",
    alts: {
      interviews: "Interviewnotizen von fünf Kundinnen, A bis E",
      persona: "Persona-Foto: Elsa, 28, Schneiderin",
      ideation: "Ideation-Board: schlechteste Ideen und die guten Ideen daraus (Englisch)",
      userFlow: "User Flow vom Start über das Formular bis zur bestätigten Bestellung (Englisch)",
      card: "Titelillustration zum Konzept des Seamstress-Bestellformulars",
    },
    sections: {
      context: "Kontext",
      persona: "Persona",
      insights: "Wichtigste Erkenntnisse aus den Interviews",
      problem: "Problemstellung",
      ideation: "Ideenfindung",
      solution: "Lösung",
      test: "Usability-Test",
      learnings: "Wichtigste Erkenntnisse",
      change: "Änderung",
    },
    context:
      "Elsa verkauft maßgeschneiderte Badeanzüge auf Instagram. Jede Bestellung bedeutet ein langes DM-Gespräch, um Schnitt, Größe, Farben und Liefertermin zu klären, und oft fehlt eine dieser Angaben. Ich habe fünf ihrer Kundinnen interviewt, um zu verstehen, wo die Zeit verloren geht.",
    persona: {
      about:
        "Elsa ist eine 28-jährige Schneiderin, die maßgeschneiderte Badeanzüge herstellt und auf Instagram verkauft. Sie verliert Zeit in langen DM-Gesprächen, um Schnitt, Größe, Farbe und Lieferdetails zu sammeln, und wünscht sich einen geordneteren, schnelleren Weg, Bestellungen anzunehmen.",
      lists: [
        { title: "Ziele", items: ["Beim Bestellprozess Zeit sparen.", "Einen klaren Überblick über anstehende Bestellungen und Liefertermine haben."] },
        { title: "Frustrationen", items: ["Kein zentrales System, um Bestellungen zu verfolgen oder zusammenzufassen.", "Verliert viel Zeit, weil sie jeder neuen Kundin dieselben Fragen stellt: Schnitt, Größe, Farbe, Liefertermin."] },
        { title: "Verhalten", items: ["Nutzt Instagram als wichtigsten Kanal für Kommunikation und Verkauf.", "Macht Notizen im Handy oder Notizbuch, vergisst aber oft Details."] },
        { title: "Bedürfnisse", items: ["Weniger Hin und Her mit Kundinnen.", "Ein strukturiertes Formular, das Größe, Schnitt, Farben und Liefererwartungen abfragt.", "Ein einfacher Weg, Kundendaten automatisch zu sammeln."] },
      ],
    },
    insights: [
      { title: "Die Kommunikation ist langsam und wiederholt sich", text: "Elsa erklärt jeder Kundin dieselben Dinge." },
      { title: "Kundinnen wissen nicht, welche Angaben nötig sind", text: "Schnitt, Größe, Farben, Liefertermin: Die meisten vergessen mindestens eine Angabe." },
      { title: "Die Lieferzeit ist unklar", text: "Kundinnen wissen nicht, dass jedes Stück 6 Stunden Arbeit braucht." },
    ],
    ideation: {
      text: "Zwei Techniken: zuerst die schlechtesten Ideen, jede ins Gute gedreht; dann Brainwriting 6-3-5. Die Ideen wurden zu Themen geclustert und per Punktabstimmung bewertet.",
      concept: "Gewähltes Konzept: Elsas smartes Bestellformular",
      features: [
        "Erreichbar über den Link in der Instagram-Bio, mobile first",
        "Visuelle Auswahl von Schnitt, Farben und Stil",
        "Kalender mit Elsas Verfügbarkeit",
        "Liefertermin aus der Anzahl der Teile berechnet (je 6 Stunden)",
        "Zusammenfassung vor dem Bestätigen, Bestätigung in Elsas DMs",
      ],
    },
    solution: {
      flow: ["Willkommen", "Badeanzug-Details", "Maße", "Lieferung & Kontakt", "Zusammenfassung", "Bestätigung"],
      text: "Ein mobiler Mid-Fidelity-Prototyp in Schwarz, Weiß und Grau, damit der Fokus auf Navigation, Inhalt und Usability liegt.",
      screens: [
        { n: 2, alt: "Badeanzug-Details: Modell, Schnitt und Farben (Englisch)" },
        { n: 3, alt: "Maße: Brust, Taille, Hüfte, Größe und optional ein Foto (Englisch)" },
        { n: 4, alt: "Lieferung und Kontakt: Produktionszeit und Kalender (Englisch)" },
        { n: 5, alt: "Bestellübersicht mit Bearbeiten und Bestätigen (Englisch)" },
      ],
    },
    test: {
      text: "Test des mobilen Prototyps mit 5 Teilnehmerinnen. Aufgabe: einen maßgeschneiderten Badeanzug bestellen, vom Willkommens-Screen bis zur Bestätigung.",
      result: "5 von 5 Teilnehmerinnen haben die Bestellung abgeschlossen.",
      learnings: [
        { title: "Die Haupt-Buttons müssen sichtbarer sein", text: "Einige zögerten, bevor sie auf Weiter oder Bestätigen tippten.", change: "Größere Buttons, mehr Abstand, stärkerer Kontrast." },
        { title: "Einige Maßfelder brauchen Erklärungen", text: "Begriffe wie Brust, Oberweite oder Torso verwirrten manche.", change: "Tooltips oder eine bebilderte Anleitung zum Messen." },
        { title: "Der Kalender ist besonders wertvoll", text: "Alle sagten, der Lieferkalender habe den Ablauf beruhigender gemacht." },
        { title: "Die Zusammenfassung schafft Vertrauen", text: "Die Teilnehmerinnen prüften ihre Auswahl gern vor dem Bestätigen.", change: "Wichtige Informationen zuerst zeigen und Zusammengehöriges gruppieren." },
        { title: "Microcopy nimmt Stress", text: "Einige hatten Angst, Maße falsch einzugeben; beruhigende Hinweise machten einen großen Unterschied." },
      ],
    },
    links: { github: "GitHub", figjam: "User Flow (FigJam)" },
  },
  engineering: {
    close: "Projektdetails schließen",
    architecture: "Architektur",
    diagram: "Architekturdiagramm",
    stack: "Tech-Stack",
    features: "Wichtigste Funktionen",
    role: "Meine Rolle",
    links: "Links",
    overview: "Überblick",
    challenges: "Technische Herausforderungen",
    performance: "Performance",
    gallery: "Screenshots",
    galleryNote: "Screenshots des Spiels. Zum Vergrößern auswählen.",
    items: {
      "make-your-game": {
        overview:
          "Ein Brick-Breaker-Spiel für die Zone01-Aufgabe: nur reines JavaScript und DOM-Elemente, ohne Canvas und ohne Framework, mit der Tastatur gespielt und mit dem Ziel von 60 FPS. Ball, Schläger und die 15 Steine sind <div>-Elemente, die der Code bewegt und entfernt.",
        architecture:
          "Fünf Skripte, der Reihe nach geladen. game.js hält den gemeinsamen Zustand (Punkte, Herzen, Zeit, Pause- und Game-over-Flags) in globalen Variablen, erzeugt den GameManager und hört auf die Tastatur. GameManager baut das 5 × 3 Steine große Raster, startet, pausiert, setzt fort und startet neu und lässt den Countdown in einem 100-ms-Intervall laufen. Es gibt keine einzelne Spielschleife: Ball hat eine eigene requestAnimationFrame-Schleife, die den Ball bewegt, Wände, Schläger und Steine mit getBoundingClientRect() prüft und Punkte und Herzen aktualisiert; Paddle hat eine zweite Schleife, die nur läuft, solange eine Pfeiltaste gedrückt ist. Positionen werden in style.left und style.top geschrieben.",
        diagram: ["Tastatur (Leertaste, ← →)", "GameManager", "Ball- und Schläger-Schleife (requestAnimationFrame)", "Kollisionen (getBoundingClientRect)", "DOM (left / top)", "Anzeige · Pausenmenü"],
        features: [
          "Ballphysik: konstante Geschwindigkeit, der Abprallwinkel hängt davon ab, wo der Ball den Schläger trifft (bis ±45°)",
          "Flüssige Steuerung bei gehaltener Taste: der Schläger bewegt sich jeden Frame, bis die Taste losgelassen wird",
          "Punkte (100 XP pro Stein), 3 Herzen und ein 3-Minuten-Countdown",
          "Pause mit der Leertaste oder beim Öffnen von „How to Play“; das Pausenmenü bietet Fortsetzen und Neustart",
          "Responsives Layout: das Spielfeld skaliert mit dem Viewport, mit Breakpoints bei 768 px und 480 px",
        ],
        challenges: [
          "Zwei Animationsschleifen mit requestAnimationFrame: die des Balls läuft während des Spiels, die des Schlägers nur bei gedrückter Taste, und eine gehaltene Taste startet keine zweite Schleife.",
          "Pause hält alles an: der Animation-Frame wird abgebrochen und das Timer-Intervall gelöscht, beim Fortsetzen startet beides neu – die Uhr läuft also weder in der Pause noch nach einem verlorenen Herz.",
          "Konstante Ballgeschwindigkeit: nach einem Schlägertreffer ergibt sich die neue Richtung aus Sinus und Kosinus des Aufprallwinkels, die Geschwindigkeit bleibt per Pythagoras gleich.",
        ],
        performance:
          "Gemessen in Chrome (headless, Version 149) auf einem Linux-Desktop, in zwei Durchläufen mit je etwa 30 Sekunden Spielzeit: durchschnittlich 59,5 FPS, Median der Frame-Zeit 16,7 ms, und 1–2 von etwa 1.700 Frames dauerten länger als 20 ms. Nächster Schritt: Elemente mit transform bewegen und Größen zwischenspeichern, statt das Layout in jedem Frame zu lesen.",
        gallery: {
          "make-your-game/gameplay.webp": "Spielszene: Steine, Ball und Schläger, darüber Zeit, XP und Herzen (Englisch)",
          "make-your-game/game-over.webp": "Game-over-Bildschirm mit Restart-Button (Englisch)",
          "make-your-game/how-to-play.webp": "„How to Play“-Fenster mit der Steuerung (Englisch)",
        },
      },
      "01blog": {
        architecture:
          "Eine Angular-Single-Page-App spricht mit einer Spring-Boot-REST-API. Ein JWT-Filter authentifiziert jede Anfrage, Angular-Route-Guards schützen Nutzer- und Admin-Seiten. Controller rufen Services auf, Services nutzen Spring-Data-JPA-Repositories auf PostgreSQL, hochgeladene Medien liegen auf der Festplatte.",
        diagram: ["Angular-SPA", "JWT-Filter", "REST-Controller", "Services", "JPA · PostgreSQL"],
        features: [
          "Registrierung und Login mit JWT; Nutzer- und Admin-Rolle",
          "Beiträge mit Bild- und Video-Uploads, Likes und Kommentaren",
          "Nutzern folgen, mit Benachrichtigungen zu Likes, Kommentaren, Followern und neuen Beiträgen",
          "Beiträge und Nutzer melden",
          "Admin-Dashboard: Nutzer sperren, Beiträge ausblenden, Rollen ändern, Meldungen prüfen",
        ],
      },
      "0-shell": {
        labels: { architecture: "So funktioniert es", features: "Details", performance: "Umfang" },
        overview:
          "Eine schlanke, Unix-ähnliche Shell in Rust. Jeder Befehl ist in Rust direkt in der Shell umgesetzt; sie startet keine externen Programme.",
        architecture:
          "Die Shell-Schleife zeigt einen Prompt mit dem aktuellen Ordner und liest eine Zeile. Der Parser zerlegt sie Zeichen für Zeichen in Argumente: er verarbeitet einfache und doppelte Anführungszeichen, Backslash-Escapes und ~ und fragt nach einer weiteren Zeile, solange ein Anführungszeichen offen ist. Der Befehlsname wird einem der eingebauten Module zugeordnet, jedes in einer eigenen Datei unter src/commands; ein unbekannter Befehl gibt „Command <name> not found“ aus. Fehler gehen nach stderr, im Stil der üblichen Unix-Meldungen.",
        diagram: ["Eingabeschleife", "Parser (Quotes, \\, ~, mehrzeilig)", "Befehlsauswahl", "Eingebaute Module", "Ausgabe & Fehler"],
        commands: {
          title: "Befehle",
          names: ["cat", "cd", "clear", "cp", "echo", "exit", "ls", "mkdir", "mv", "pwd", "rm", "touch"],
          note: "Optionen: ls -l, -a und -F; rm -r; cd - und cd ~. cp kopiert einen ganzen Ordner, wenn die Quelle ein Ordner ist.",
        },
        features: [
          "Einfache und doppelte Anführungszeichen sowie Backslash-Escapes",
          "Mehrzeilige Eingabe: ein offenes Anführungszeichen geht in der nächsten Zeile weiter (quote> / dquote>)",
          "Sicheres rm: verweigert das Löschen von . und ..",
          "Klare Fehlermeldungen, z. B. „rm: cannot remove 'x': No such file or directory“",
          "Läuft in Docker",
        ],
        performance: "Pipes (|), Umleitungen (>, <) und Hintergrund-Jobs waren nicht Teil dieser Version.",
        role: "Habe die Befehle cat, rm, pwd, clear und touch umgesetzt und an der Shell-Schleife mitgearbeitet.",
      },
      "java-localserver": {
        labels: { performance: "Einschränkungen" },
        overview:
          "Von Grund auf nur mit java.nio geschrieben: keine Frameworks wie Netty oder Jetty und keine externen Bibliotheken. Sogar der JSON-Konfigurationsparser ist selbst geschrieben, und die Konfiguration wird beim Start geprüft.",
        architecture:
          "Main liest config.json, erzeugt pro Server einen Router und bindet jeden Host und Port. Server betreibt nicht blockierende Sockets in einem einzigen Thread mit einer Selector-Event-Loop. Der Router wählt die Route (das längste passende Präfix gewinnt), prüft die Methode und liefert statische Dateien und Verzeichnislisten, Uploads, Löschungen, CGI oder die konfigurierte Fehlerseite.",
        diagram: ["config.json", "Selector-Event-Loop", "Router", "Statisch · Upload · Session · CGI", "HTTP-Antwort"],
        features: [
          "GET, POST und DELETE pro Route erlaubt; jede andere Methode gibt 405 zurück",
          "Mehrere Ports pro Server und mehrere Server in einer Konfigurationsdatei",
          "Statische Dateien mit MIME-Typ nach Dateiendung, Autoindex und Standarddateien",
          "Eigene Fehlerseiten für 400, 403, 404, 405, 413 und 500",
          "Multipart-Upload mit Größenlimit für den Request-Body (413)",
          "Cookie-Sessions: Login, Profil und Logout",
          "Python-CGI mit ProcessBuilder, CGI-Umgebungsvariablen inklusive PATH_INFO und einem Timeout",
        ],
        performance: "CGI blockiert die Event-Loop, solange ein Skript läuft. Große Uploads, die auf mehrere Pakete verteilt ankommen, und Chunked-Requests werden noch nicht vollständig unterstützt.",
        role: "Habe den Großteil des Servers gebaut: Konfigurationsparser und -prüfung, Serverkern und Router sowie den CGI-Handler.",
      },
      "lem-in": {
        labels: { overview: "Das Problem", architecture: "So funktioniert es", features: "Zwei Suchstrategien", challenges: "Zuverlässigkeit" },
        overview:
          "Alle Ameisen starten in ##start und müssen über Räume, die durch Tunnel verbunden sind, nach ##end. Jeder Raum fasst eine Ameise gleichzeitig (außer Start und Ziel), jeder Tunnel darf pro Zug einmal benutzt werden, und jede Ameise bewegt sich höchstens einmal pro Zug. Ziel sind möglichst wenige Züge – bei vielen Ameisen schlagen mehrere Wege ohne gemeinsame Räume oft den einen kürzesten Weg.",
        architecture:
          "Ein Go-Kommandozeilenprogramm, das nur die Standardbibliothek nutzt. Es liest und prüft die Karte, sucht Wege, gruppiert Wege ohne gemeinsame Räume, zählt für jede Kandidatengruppe die Züge und behält die mit den wenigsten, verteilt dann die Ameisen auf diese Wege und gibt die Züge Runde für Runde aus. Ein Weg mit k Räumen braucht für die erste Ameise k − 1 Züge, jede weitere kommt einen Zug später an.",
        diagram: ["Parsen & prüfen", "Wegsuche (DFS oder BFS)", "Wege gruppieren", "Wenigste Züge", "Ameisen senden"],
        features: [
          "Kleine Karten (Links − Räume ≤ 10): eine Tiefensuche listet jeden Weg, der keinen Raum doppelt besucht, und Wege ohne gemeinsame Räume werden gruppiert.",
          "Große Karten: BFS / Edmonds-Karp auf einem Flussnetz, in dem jeder Raum in Ein- und Ausgang mit Kapazität 1 geteilt ist, sodass sich keine zwei Wege einen Raum teilen; Rückkanten erlauben es, einen früheren Weg umzuleiten.",
          "Sicherheitsnetz: die Tiefensuche stoppt nach 1.000 Wegen oder 1 Sekunde, und das Programm wechselt zur BFS.",
          "Die BFS endet, wenn keine Route mehr frei ist oder es so viele Wege wie Ameisen gibt.",
        ],
        challenges: [
          "Ungültige Eingaben geben „ERROR: invalid data format“ mit einem kurzen Grund aus und keine Züge; der Code erkennt 17 Fälle, von falschen Ameisenzahlen bis zu doppelten Links und fehlendem Weg.",
          "Raumnamen, Koordinaten und Links liegen in Maps, sodass jede Duplikatprüfung ein einziger Zugriff ist – das hält das Parsen großer Dateien schnell.",
          "Ein Unit-Test (TestDFSSafetyNetFallsBackToBFS) nutzt eine kleine Karte mit 2.048 Wegen und prüft, dass die Tiefensuche an der 1.000-Wege-Grenze stoppt und die BFS den einzigen gültigen Weg findet.",
        ],
        performance:
          "Laut README, gemessen auf einem Intel Core i5-13420H, drei Läufe pro Karte als kompiliertes Programm: die 600k-Karte (23.200 Räume, 511.305 Links, 4.000 Ameisen) braucht 1,8 bis 2,1 s und endet nach 137 Zügen; die 1k_400-Karte (289 Räume, 696 Links, 400 Ameisen) braucht 7 bis 18 ms und 48 Züge. Beide nutzen die BFS-Suche.",
      },
      social: {
        architecture:
          "Ein Go-Backend auf SQLite mit Schema-Migrationen über golang-migrate und ein separates Frontend, jeweils in einem eigenen Docker-Image. Der Login läuft über Sessions und Cookies; Privat- und Gruppenchat laufen über Gorilla WebSocket.",
        diagram: ["Frontend (Docker)", "Go-Backend (Docker)", "Gorilla WebSocket", "SQLite · golang-migrate"],
        features: [
          "Registrierung und Login mit Sessions und Cookies",
          "Follower mit Folgeanfragen; öffentliche und private Profile",
          "Beiträge mit Bildern und drei Sichtbarkeitsstufen",
          "Gruppen mit Einladungen und Events (dabei / nicht dabei)",
          "Privat- und Gruppenchat über WebSockets sowie Benachrichtigungen",
        ],
        // TODO: Rolle – was du bei Social Network gebaut hast (wird angezeigt, sobald ausgefüllt).
      },
    },
  },
  about: {
    label: "Ein wenig über mich",
    heading: ["Ich will verstehen,", "wie Dinge funktionieren."],
    portraitAlt: `Porträt von ${profile.fullName}`,
    introduction:
      "Ich bin Mossab – Digital Product Builder mit einem Hintergrund in Physik und Diagnostik und einem Schwerpunkt auf Code, Marketing und Content.",
    disciplines: ["Physik", "Code", "Marketing"],
    path: [
      { year: "2017", title: "Physik", icon: "atom", lesson: "Eine Hypothese aufstellen – und dann der Messung vertrauen." },
      {
        year: "2017",
        title: "Diagnostik",
        icon: "wrench",
        lesson: "Einen Fehler Schritt für Schritt verfolgen, bis die Ursache feststeht.",
      },
      {
        year: "2019",
        title: "Software",
        icon: "code",
        lesson: "Aus einer Lösung etwas Wiederholbares machen, das ausgeliefert wird.",
      },
      {
        year: "2022",
        title: "Marketing",
        icon: "megaphone",
        lesson: "Messen, was Menschen tatsächlich tun – und es dann verbessern.",
      },
      {
        year: "Heute",
        title: "Digitale Produkte",
        icon: "box",
        overline: "Woran ich heute arbeite",
        lesson: "Ich verbinde diese Fähigkeiten, um nützliche digitale Produkte zu entwickeln.",
      },
    ],
    experience: [
      { title: "Content- & Produktarbeit", detail: "Selbstständig", period: "2026 – heute" },
      {
        title: "E-Mail-Marketing",
        detail: "WEB MEDIA NETWORK · Tanger",
        period: "Mai 2022 – Mai 2024",
        note: "Zustellbarkeit, Posteingangsplatzierung, Server- und Domain-Warm-up, Absenderreputation, Kampagnen-Assets auf AWS/Azure.",
      },
      {
        title: "Praktikum Webentwicklung",
        detail: "NANO ERA SYSTEMS · Oujda",
        period: "Juli 2021 – Nov. 2021",
        note: "WordPress, PHP/Laravel, Bootstrap.",
      },
    ],
    education: [
      { title: "Projektbasierte Softwareentwicklung", detail: "Zone01 Oujda", period: "2024 – heute" },
      { title: "Technische Informatik", detail: "ENSA Tanger", period: "2023 – 2024" },
      { title: "Techniker für Softwareentwicklung", detail: "Oujda", period: "2019 – 2021" },
      { title: "Licence (Bachelor) in Physik", detail: "Université Mohammed Premier", period: "2017 – 2021" },
      { title: "Techniker für Fahrzeugdiagnose & eingebettete Elektronik", detail: "Oujda", period: "2017 – 2019" },
    ],
    languages: [
      { name: "Arabisch", level: "Muttersprache", bar: 1 },
      { name: "Deutsch", level: "B1", bar: 0.5 },
      { name: "Englisch", level: "Gute Kenntnisse", bar: 0.5 },
      { name: "Französisch", level: "Grundkenntnisse", bar: 0.25 },
    ],
  },
};

export const dictionaries: Record<Lang, Dictionary> = { en, de };
