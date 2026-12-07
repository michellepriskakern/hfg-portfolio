import type { Project } from "../types";

const project: Project = {
  slug: "cura",
  published: true,
  order: 2026.2,
  title: "cura",
  subtitle: {
    de: "Intelligenter Assistent im Medikamenten-Befüllungsprozess",
    en: "An intelligent assistant for filling medication dispensers",
  },
  year: "2026",
  duration: { de: "März – Juli 2026", en: "March – July 2026" },
  youtubeId: "rgoUpLyHYfg",
  heroVideo: true,
  videoPoster: "/img/cura/video-cover.webp",
  color: "#025165",
  context: {
    de: "Lean Design Project · 6. Semester · HfG Schwäbisch Gmünd, interdisziplinär mit der Hochschule Aalen",
    en: "Lean Design Project · 6th semester · HfG Schwäbisch Gmünd, interdisciplinary with Aalen University",
  },
  team: [
    { name: "Vanessa Hiller", url: "https://vanessahiller.de" },
    { name: "Hannes Uhl" },
  ],
  tools: ["Figma", "Miro", "ChatGPT", "Paper Prototyping"],
  focus: [
    { de: "User Research", en: "User research" },
    { de: "Konzept", en: "Concept" },
    { de: "Interface Design", en: "Interface design" },
    { de: "Usability Testing", en: "Usability testing" },
  ],
  disciplines: { de: "Interface · Hardware · UX", en: "Interface · Hardware · UX" },
  cover: {
    src: "/img/cura/result-home.webp",
    w: 2000,
    h: 1125,
    alt: {
      de: "cura: Startbildschirm auf dem Tablet, darunter der Dispenser mit farbigen Fächern, daneben Medikamentenpackungen",
      en: "cura: home screen on the tablet above the dispenser with coloured compartments, medication packs next to it",
    },
  },
  hero: {
    src: "/img/cura/result-done.webp",
    w: 2000,
    h: 1125,
    alt: {
      de: "cura: Tablet auf weißem Ständer über dem Wochen-Dispenser, daneben Medikamentenpackungen",
      en: "cura: a tablet on a white stand above the weekly dispenser, medication packs next to it",
    },
  },
  summary: {
    de: "Pflegekräfte setzen täglich komplexe Medikationspläne um – unter Zeitdruck und mit ständigen Unterbrechungen. cura begleitet das Befüllen der Wochen-Dispenser: Das Gerät erkennt den Dispenser, zeigt den aktuellen Medikationsplan und prüft per Kamera, ob die richtigen Tabletten im richtigen Fach liegen.",
    en: "Nurses work through complex medication plans every day – under time pressure and with constant interruptions. cura supports the filling of weekly dispensers: the device recognises the dispenser, shows the current medication plan and uses a camera to check that the right tablets are in the right compartment.",
  },
  challenge: {
    de: "Wie kann die Kontrollsicherheit beim Stellen von Medikamenten im Altenheim gewährleistet werden, wenn das Vier-Augen-Prinzip wegen Personalmangel und Zeitdruck regelmäßig ausfällt?",
    en: "How can medication be checked reliably in care homes when the four-eyes principle regularly fails because of staff shortages and time pressure?",
  },
  problem: {
    text: [
      {
        de: "Pflegekräfte in Altenheimen stellen täglich Medikamente für viele Bewohner:innen – unter Zeitdruck und ständig unterbrochen. Beim Befüllen der Dispenser entstehen so Fehler, die schwere Folgen haben können. Das Vier-Augen-Prinzip soll sie abfangen, fällt im Alltag aber wegen Personalmangel oft aus.",
        en: "Nurses in care homes prepare medication for many residents every day – under time pressure and constantly interrupted. This leads to errors when filling dispensers, which can have serious consequences. The four-eyes principle is meant to catch them, but often falls through because of staff shortages.",
      },
    ],
  },
  questionZero: {
    de: "Wie können wir Pflegekräfte beim Stellen von Medikamenten, das derzeit anhand ausgedruckter Medikationspläne erfolgt, durch eine KI-basierte Echtzeiterkennung mit automatischem Abgleich zum Medikationsplan unterstützen, um Zeitdruck zu reduzieren und eine zusätzliche Qualitätskontrolle mit sofortiger Fehlererkennung zu ermöglichen?",
    en: "How might we support nurses in preparing medication – currently done from printed medication plans – with AI-based real-time recognition that automatically checks against the medication plan, in order to reduce time pressure and add a quality check that spots errors instantly?",
  },
  chapters: [
    {
      id: "cura",
      nav: { de: "cura", en: "cura" },
      title: { de: "Ein zweites Paar Augen am Arbeitsplatz", en: "A second pair of eyes at the workstation" },
      text: [
        {
          de: "cura steht dort, wo Medikamente gestellt werden, und begleitet die Pflegekraft, statt sie zu ersetzen. Das System besteht aus einer Sensorfläche, die den Dispenser per NFC erkennt, einer Kamera mit KI-gestützter Tablettenerkennung und einem Interface, das mit der elektronischen Bewohnerakte verbunden ist.",
          en: "cura sits where medication is prepared and supports the nurse instead of replacing her. The system consists of a sensor surface that recognises the dispenser via NFC, a camera with AI-based tablet recognition and an interface connected to the electronic resident record.",
        },
        {
          de: "Der Startbildschirm zeigt den Fortschritt der Schicht und neue Änderungen vom Arzt. In der Bewohnerübersicht ist sofort markiert, bei wem sich der Plan geändert hat.",
          en: "The home screen shows the shift's progress and new changes from the doctor. The resident overview marks straight away whose plan has changed.",
        },
      ],
      images: [
        {
          src: "/img/cura/result-home.webp",
          w: 2000,
          h: 1125,
          alt: {
            de: "Startbildschirm mit Fortschritt der befüllten Dispenser und letzten Änderungen",
            en: "Home screen with progress of filled dispensers and recent changes",
          },
        },
        {
          src: "/img/cura/result-residents.webp",
          w: 2000,
          h: 1125,
          alt: {
            de: "Bewohnerübersicht mit Markierungen für Änderungen",
            en: "Resident overview with badges for changes",
          },
        },
      ],
    },
    {
      id: "befuellen",
      nav: { de: "Befüllen", en: "Filling" },
      title: { de: "Geführt befüllen, Fehler sofort sehen", en: "Guided filling, errors spotted instantly" },
      text: [
        {
          de: "Wird ein Dispenser auf die Sensorfläche gestellt, öffnet cura den aktuellen Plan. Ein Medikament nach dem anderen steht im Fokus, ein digitales Abbild des Dispensers zeigt die richtigen Fächer.",
          en: "When a dispenser is placed on the sensor surface, cura opens the current plan. One medication at a time is in focus, and a digital twin of the dispenser shows the right compartments.",
        },
        {
          de: "Die Kamera prüft jedes Fach. Liegt eine Tablette falsch, fehlt eine oder ist eine zu viel, zeigt cura sofort das betroffene Fach und den nächsten Schritt. Zum Schluss wird alles automatisch in der Pflegedokumentation gespeichert.",
          en: "The camera checks every compartment. If a tablet is in the wrong place, missing or one too many, cura immediately shows the affected compartment and the next step. At the end, everything is saved to the care documentation automatically.",
        },
      ],
      images: [
        {
          src: "/img/cura/result-plan.webp",
          w: 2000,
          h: 1125,
          alt: {
            de: "Screen „Wochen-Dispenser befüllen“ mit Medikamentenstapel und digitalem Dispenser",
            en: "“Fill weekly dispenser” screen with a stack of medications and a digital dispenser",
          },
        },
        {
          src: "/img/cura/result-error.webp",
          w: 2000,
          h: 1125,
          alt: {
            de: "Fehlermeldung „Falsches Medikament erkannt“ mit Korrekturschritten",
            en: "Error message “Wrong medication detected” with correction steps",
          },
        },
      ],
    },
    {
      id: "prozess",
      nav: { de: "Prozess", en: "Process" },
      title: { de: "Vom Zuhause ins Pflegeheim", en: "From home to the care home" },
      text: [
        {
          de: "Im einwöchigen Design Sprint ging es zuerst um ältere Menschen, die ihre Medikamente zu Hause selbst in Dispenser sortieren. Die Interviews zeigten: Das Befüllen ist fehleranfällig, ähnliche Tabletten werden verwechselt, und Änderungen im Plan verunsichern. Hier haben wir das Potenzial des Themas entdeckt.",
          en: "Our one-week design sprint first looked at older people who sort their own medication into dispensers at home. The interviews showed that filling is error-prone, similar tablets get mixed up and changes to the plan cause uncertainty. This is where we saw the potential of the topic.",
        },
        {
          de: "Im anschließenden GenAI Sprint verglichen wir den privaten Haushalt mit der professionellen Pflege. Dort sind Verantwortung, Menge und Zeitdruck deutlich größer – also haben wir uns den Medikamentenprozess im Pflegeheim angeschaut. Im St. Ludwig Haus in Schwäbisch Gmünd und im Haus Elim in Leutenbach haben wir hospitiert und Pflegefachkräfte interviewt. Den Prototyp testeten wir schließlich im Dienstzimmer eines Altenheims in Schwäbisch Gmünd.",
          en: "In the following GenAI sprint we compared private households with professional care, where responsibility, volume and time pressure are much greater – so we looked at the medication process in care homes. At St. Ludwig Haus in Schwäbisch Gmünd and Haus Elim in Leutenbach we shadowed and interviewed nurses. Finally, we tested the prototype in the staff room of a care home in Schwäbisch Gmünd.",
        },
      ],
      methods: [
        { de: "Design Sprint", en: "Design sprint" },
        { de: "Interviews", en: "Interviews" },
        { de: "GenAI Sprint", en: "GenAI sprint" },
        { de: "Hospitation", en: "Shadowing" },
        { de: "Experteninterviews", en: "Expert interviews" },
        { de: "Usability Test", en: "Usability test" },
      ],
      insights: [
        {
          title: { de: "Das Befüllen ist die Fehlerquelle", en: "Filling is where errors happen" },
          text: {
            de: "Zu Hause wie im Heim: Jede Tablette dem richtigen Fach zuzuordnen braucht volle Konzentration.",
            en: "At home and in the care home alike, matching every tablet to the right compartment takes full concentration.",
          },
        },
        {
          title: { de: "Unterbrechungen gehören zum Alltag", en: "Interruptions are part of the job" },
          text: {
            de: "Im Pflegeheim wurde die Kontrolle immer wieder durch Telefonate unterbrochen. Personalmangel verstärkt das Risiko.",
            en: "In the care home, checking was interrupted again and again by phone calls. Staff shortages increase the risk.",
          },
        },
        {
          title: { de: "Fehler brauchen einen nächsten Schritt", en: "Errors need a next step" },
          text: {
            de: "Im Test suchte die Pflegekraft nach einem Weg, die Fehlermeldung zu schließen, statt das Fach zu korrigieren.",
            en: "In the test, the nurse looked for a way to close the error message instead of correcting the compartment.",
          },
        },
      ],
    },
    {
      id: "design",
      nav: { de: "Design", en: "Design" },
      title: { de: "Vom Entwurf zum Gerät", en: "From draft to device" },
      text: [
        {
          de: "Das Interface entwickelte sich von einer Tabelle zum digitalen Dispenser, der so ausgerichtet ist wie der echte. Das Gehäuse entstand erst aus Pappe und Holz, dann als geschwungener Bügel, der die Hände zum Befüllen frei lässt.",
          en: "The interface evolved from a table to a digital dispenser oriented like the real one. The housing started in cardboard and wood, then became a curved arm that leaves the hands free for filling.",
        },
      ],
      images: [
        {
          src: "/img/cura/process-interface.webp",
          w: 2000,
          h: 1334,
          alt: {
            de: "Entwicklungsstufen des Befüll-Screens von der Tabelle bis zum finalen Design",
            en: "Stages of the filling screen from table to final design",
          },
        },
        {
          src: "/img/cura/process-housing.webp",
          w: 2000,
          h: 1125,
          alt: {
            de: "Finales Gehäuse neben dem ersten Modell aus Pappe und Holz",
            en: "Final housing next to the first cardboard and wood model",
          },
        },
      ],
    },
  ],
  learnings: [
    {
      de: "Erst die Zielgruppe schärfen, dann Fragen formulieren.",
      en: "Sharpen the target group first, then write the questions.",
    },
    {
      de: "Ein System muss sich in bestehende Routinen einfügen, nicht umgekehrt.",
      en: "A system has to fit into existing routines, not the other way round.",
    },
  ],
  seoDescription: {
    de: "cura unterstützt Pflegekräfte beim Befüllen von Wochen-Dispensern und erkennt Fehler in Echtzeit. Research, Konzept, Interface und Usability-Test.",
    en: "cura supports nurses in filling weekly dispensers and detects errors in real time. Research, concept, interface and usability test.",
  },
};

export default project;
