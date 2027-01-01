import { browser, links, phone, profile } from "../portfolio";
import type { Dictionary } from "./en";

// Every visible German string. Typed as `Dictionary`, so a missing or extra key
// compared with the English file fails the TypeScript build.
export const de: Dictionary = {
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
      hints: ["Zum Anfang", "Produkte und Zone01-Projekte", "Mein Weg", "Verfügbar"],
      home: (name) => `${name}, Startseite`,
      main: "Hauptnavigation",
      open: "Navigation öffnen",
      close: "Navigation schließen",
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
      statsValue: "Über 2 Millionen",
      statsUnit: "Mio.+",
      gallery: "Originale Screenshots aus den Store-Einträgen. Zum Vergrößern auswählen.",
      channels: "Kanäle",
      enlarge: (alt) => `Screenshot vergrößern: ${alt}`,
      enlarged: "Vergrößerter Produkt-Screenshot",
      closeImage: "Schließen ×",
    },
    about: {
      present: "2017 – heute",
      journey: "Mehr über meinen Werdegang",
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
      title: "Mobile Apps",
      tab: "Mobile Apps",
      short: "Apps",
      icon: "smartphone",
      category: "Wortsuche · Flutter, Android",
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
      short: "Erweiterungen",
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
            // TODO: add the GitHub link once idmossab/Prayer-Location is public (404 today).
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
      short: "KI-Content",
      icon: "clapperboard",
      category: "Video und Audio",
      group: "marketing",
      visual: "channels",
      chips: [],
      summary: "Ich produziere KI-Musikvideos und kurze Lernvideos zu Programmieren und Naturwissenschaften, von der ersten Idee bis zum fertigen Video.",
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
      id: "websites",
      title: "Websites",
      tab: "Websites",
      short: "Websites",
      icon: "globe",
      category: "Demnächst",
      group: "products",
      visual: "soon",
      chips: [],
      summary: "Websites, die ich für Kunden und für meine eigenen Produkte baue.",
      entries: [
        {
          name: "Websites",
          problem: "Websites, die ich für Kunden und für meine eigenen Produkte baue. Die ersten Projekte folgen bald.",
          built: [],
          links: [],
          shots: [],
        },
      ],
    },
  ],
  aiContent: {
    intro: "Ich produziere KI-Musikvideos und kurze Lernvideos zu Programmieren und Naturwissenschaften, von der ersten Idee bis zum fertigen Video, auf fünf Kanälen.",
    views: ["Aufrufe von", "KI-generierten Inhalten"],
    kinds: "Art der Inhalte",
    onPlatform: (channel, platform) => `${channel} auf ${platform}`,
    topics: {
      mixora: "Instrumentale Fusion",
      djnovair: "KI-Musik",
      devbashoo: "Linux und Programmieren",
      voltoolab: "Physik und Elektronik",
      fizzoolab: "Chemie im Alltag",
    },
    music: {
      tab: "Musik",
      line: "Vom Prompt zum beworbenen Song",
      steps: [
        { title: "Komponieren", text: "Ich schreibe den Prompt, Suno macht den Track." },
        { title: "Video bauen", text: "FFmpeg verbindet Artwork und Ton." },
        { title: "Veröffentlichen", text: "DistroKid liefert an Musikplattformen." },
        { title: "Bewerben", text: "Auf YouTube, dann mit YouTube Ads." },
      ],
    },
    lessons: {
      tab: "Kurzlektionen",
      line: "Von einer Idee auf vier Plattformen",
      steps: [
        { title: "Idee wählen", text: "Ein Alltagsthema, geplant mit Claude." },
        { title: "Animieren", text: "Python-Skripte, gebaut mit Claude Code." },
        { title: "Rendern", text: "FFmpeg ergänzt Musik und exportiert." },
        { title: "Posten", text: "Buffer plant es für alle vier Plattformen." },
      ],
    },
  },
  logoBar: {
    aiTools: "Meine Tools für KI-Inhalte",
    codingTools: "Meine Tools zum Programmieren",
    pause: "Logoleiste anhalten",
    play: "Logoleiste abspielen",
  },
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
      social: {
        category: "Full Stack · Echtzeit",
        line: "Soziales Netzwerk im Stil von Facebook mit Gruppen, Events, Echtzeit-Chat und Live-Benachrichtigungen.",
        alt: "Titelbild des Social-Network-Projekts: Feed, Chat und Benachrichtigungen",
      },
      "01blog": {
        category: "Full Stack · Java",
        line: "Blogplattform mit JWT-Login, Medien-Beiträgen, Folgen, Benachrichtigungen, Meldungen und Admin-Dashboard.",
        alt: "Titelillustration des 01Blog-Feeds und des Admin-Dashboards",
      },
      seamstress: {
        category: "UX-Design · Fallstudie",
        line: "Smartes Bestellformular für ein Ein-Personen-Bademodenlabel: Recherche, Persona, User Flow, Prototyp und ein Usability-Test mit 5 Teilnehmerinnen.",
      },
      "java-localserver": { category: "Backend · Netzwerk", line: "HTTP/1.1-Server von Grund auf, nur mit java.nio: ein Thread, Sessions und CGI.", alt: "Titelbild des Projekts LocalServer: eine curl-Anfrage, beantwortet von einem Python-CGI-Skript, daneben die Event-Loop mit einem Thread" },
      "0-shell": { category: "Systeme · Rust", line: "Unix-ähnliche Shell in Rust mit eigenen eingebauten Befehlen, Behandlung von Anführungszeichen und Pfaderweiterung." },
      "make-your-game": { category: "Frontend · Spiel", line: "Brick-Breaker-Spiel in reinem JavaScript und DOM, ohne Canvas oder Frameworks." },
      "mini-framework": {
        category: "Frontend · JavaScript",
        line: "Mein eigenes JavaScript-Framework mit virtuellem DOM, Routing, State und Events, dazu eine damit gebaute TodoMVC.",
        alt: "Cover des Projekts Mini Framework mit seiner TodoMVC",
      },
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
    alts: {
      card: "Titelillustration zum Konzept des Seamstress-Bestellformulars",
    },
    sections: { overview: "Überblick", flow: "User Flow", features: "Wichtigste Funktionen", test: "Usability-Test" },
    overview:
      "Elsa verkauft maßgeschneiderte Badeanzüge auf Instagram, und jede Bestellung bedeutet ein langes DM-Gespräch, um Schnitt, Größe, Farben und Liefertermin zu klären. Ich habe fünf ihrer Kundinnen interviewt und dann ein mobiles Bestellformular entworfen, das alles auf einmal abfragt.",
    flow: ["Willkommen", "Badeanzug-Details", "Maße", "Lieferung & Kontakt", "Zusammenfassung", "Bestätigung"],
    features: [
      "Erreichbar über den Link in der Instagram-Bio, mobile first",
      "Visuelle Auswahl von Schnitt, Farben und Stil",
      "Kalender mit Elsas Verfügbarkeit",
      "Liefertermin aus der Anzahl der Teile berechnet (je 6 Stunden)",
      "Zusammenfassung vor dem Bestätigen, Bestätigung in Elsas DMs",
    ],
    test: "Mobiler Mid-Fidelity-Prototyp, getestet mit 5 Teilnehmerinnen: einen maßgeschneiderten Badeanzug bestellen, vom Willkommens-Screen bis zur Bestätigung.",
    result: "5 von 5 Teilnehmerinnen haben die Bestellung abgeschlossen.",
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
      "mini-framework": {
        overview:
          "Ein kleines Framework, von Grund auf in reinem JavaScript geschrieben, ohne Bibliotheken. Die App beschreibt die Seite als Objekte, und das Framework aktualisiert das echte DOM.",
        architecture:
          "Vier Teile, jeder in einer eigenen Datei. VNode beschreibt ein Element als Objekt: Tag, Attribute und Kinder. VDOMManager hält den einen App-State; jedes setState rendert die App neu, und ein Diff ändert im echten DOM nur, was sich geändert hat. Router führt für jede Hash-Route (#/, #/active, ...) eine Funktion aus. EventRegistry ruft Funktionen über eine ID auf: ein Element trägt data-on<event>=\"<id>\", und ein Handler pro Event-Typ auf document findet es.",
        diagram: ["App(state)", "VNode-Baum", "Diff", "Echtes DOM"],
        features: [
          "Elemente, Attribute und Verschachtelung als Objekte beschrieben",
          "Diff, der nur ändert, was sich geändert hat, sodass ein Eingabefeld beim Tippen den Fokus behält",
          "Ein globaler State; setState rendert die App neu",
          "Hash-Routing mit Zurück/Vor und einer 404-Seite",
          "Events über IDs (Klick, Doppelklick, Tasten, Eingabe, Blur, Scroll), ohne addEventListener in der App",
          "TodoMVC mit demselben Verhalten und denselben Klassen wie die offizielle, gespeichert in localStorage",
        ],
      },
      "make-your-game": {
        overview:
          "Ein Brick-Breaker-Spiel aus reinem JavaScript und DOM-Elementen: ohne Canvas, ohne Framework, mit der Tastatur gespielt und mit dem Ziel von 60 FPS.",
        architecture:
          "Fünf Skripte, der Reihe nach geladen. Ein GameManager baut das 5 × 3 Steine große Raster, lässt den Countdown laufen und steuert Pause und Neustart. Ball und Schläger haben je eine eigene requestAnimationFrame-Schleife; Kollisionen nutzen getBoundingClientRect(), und Positionen werden in style.left und style.top geschrieben.",
        diagram: ["Tastatur (Leertaste, ← →)", "GameManager", "Ball- · Schläger-Schleife", "Kollisionen", "DOM"],
        features: [
          "Der Abprallwinkel hängt davon ab, wo der Ball den Schläger trifft (bis ±45°), bei konstanter Geschwindigkeit",
          "Flüssige Schlägerbewegung, solange eine Pfeiltaste gedrückt ist",
          "Punkte (100 XP pro Stein), 3 Herzen und ein 3-Minuten-Countdown",
          "Pausenmenü mit Fortsetzen und Neustart; die Pause hält auch die Uhr an",
        ],
        performance:
          "Gemessen in Chrome (headless) auf einem Linux-Desktop, etwa 30 Sekunden Spielzeit: durchschnittlich 59,5 FPS, Median der Frame-Zeit 16,7 ms.",
      },
      "01blog": {
        overview:
          "Das Frontend nutzt Angular mit Bootstrap 5 und Bootstrap Icons; das Backend nutzt Spring Boot, Spring Security und JPA auf PostgreSQL.",
        architecture:
          "Eine Angular-Single-Page-App spricht mit einer Spring-Boot-REST-API. Ein JWT-Filter authentifiziert jede Anfrage, Angular-Route-Guards schützen Nutzer- und Admin-Seiten. Controller rufen Services auf, Services nutzen Spring-Data-JPA-Repositories auf PostgreSQL, hochgeladene Medien liegen auf der Festplatte.",
        diagram: ["Angular-SPA", "JWT-Filter", "REST-Controller", "Services", "JPA · PostgreSQL"],
        features: [
          "Registrierung und Login mit JWT; Nutzer- und Admin-Rolle",
          "Beiträge mit bis zu 5 Bildern oder Videos, Likes und Kommentaren",
          "Profilbilder",
          "Nutzern folgen, mit Benachrichtigungen (gelesen/ungelesen)",
          "Beiträge und Nutzer melden",
          "Admin-Dashboard zur Moderation von Nutzern, Beiträgen und Meldungen",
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
        labels: { challenges: "Sicherheit" },
        overview:
          "Ein soziales Netzwerk im Stil von Facebook, als Teamprojekt gebaut: ein Go-Backend, SQLite mit Migrationen und ein Next.js-Frontend. Der Login läuft über Sessions und Cookies.",
        architecture:
          "Das Go-Backend folgt einer hexagonalen Architektur (Ports und Adapter). HTTP- und WebSocket-Handler rufen die Services auf, die die Geschäftsregeln und jede Zugriffsprüfung enthalten. Die Services erreichen SQLite über Repository-Ports und senden Chatnachrichten und Benachrichtigungen über einen Realtime-Port an einen WebSocket-Hub.",
        diagram: ["Next.js", "HTTP-/WebSocket-Handler", "Services (Zugriffsregeln)", "Ports", "SQLite-Repositories · WebSocket-Hub"],
        features: [
          "Öffentliche und private Profile mit Folgeanfragen",
          "Beiträge mit drei Sichtbarkeitsstufen und einem Bild oder GIF",
          "Kommentare mit Text, Bild oder beidem",
          "Gruppen mit Einladungen und Beitrittsanfragen",
          "Gruppen-Events mit Zusage oder Absage (Going / Not going)",
          "Privat- und Gruppenchat mit Emojis und Online-Status",
          "Live-Benachrichtigungen über WebSockets",
        ],
        challenges: [
          "Zugriffsprüfungen liegen in den Services, nicht in den Handlern oder im SQL",
          "Passwörter werden mit bcrypt gehasht",
          "Jede SQL-Abfrage nutzt Prepared Statements",
          "CORS und der WebSocket akzeptieren nur die Origin des Frontends",
          "Hochgeladene Bilder werden am Inhalt geprüft: nur JPEG, PNG oder GIF",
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
