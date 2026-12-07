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
  duration: { de: "März bis Juli 2026", en: "March to July 2026" },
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
    de: "Pflegekräfte setzen täglich komplexe Medikationspläne um, unter Zeitdruck und mit ständigen Unterbrechungen. cura begleitet das Befüllen der Wochen-Dispenser: Das Gerät erkennt den Dispenser, zeigt den aktuellen Medikationsplan und prüft per Kamera, ob die richtigen Tabletten im richtigen Fach liegen.",
    en: "Nurses work through complex medication plans every day, under time pressure and with constant interruptions. cura supports the filling of weekly dispensers: the device recognises the dispenser, shows the current medication plan and uses a camera to check that the right tablets are in the right compartment.",
  },
  challenge: {
    de: "Wie kann die Kontrollsicherheit beim Stellen von Medikamenten im Altenheim gewährleistet werden, wenn das Vier-Augen-Prinzip wegen Personalmangel und Zeitdruck regelmäßig ausfällt?",
    en: "How can medication be checked reliably in care homes when the four-eyes principle regularly fails because of staff shortages and time pressure?",
  },
  problem: {
    text: [
      {
        de: "Pflegekräfte in Altenheimen stellen täglich Medikamente für viele Bewohner:innen, unter Zeitdruck und ständig unterbrochen. Beim Befüllen der Dispenser entstehen so Fehler, die schwere Folgen haben können. Das Vier-Augen-Prinzip soll sie abfangen, fällt im Alltag aber wegen Personalmangel oft aus.",
        en: "Nurses in care homes prepare medication for many residents every day, under time pressure and constantly interrupted. This leads to errors when filling dispensers, which can have serious consequences. The four-eyes principle is meant to catch them, but often falls through because of staff shortages.",
      },
    ],
  },
  questionZero: {
    de: "Wie können wir Pflegekräfte beim Stellen von Medikamenten, das derzeit anhand ausgedruckter Medikationspläne erfolgt, durch eine KI-basierte Echtzeiterkennung mit automatischem Abgleich zum Medikationsplan unterstützen, um Zeitdruck zu reduzieren und eine zusätzliche Qualitätskontrolle mit sofortiger Fehlererkennung zu ermöglichen?",
    en: "How might we support nurses in preparing medication, which is currently done from printed medication plans, with AI-based real-time recognition that automatically checks against the medication plan, in order to reduce time pressure and add a quality check that spots errors instantly?",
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
          de: "Im anschließenden GenAI Sprint verglichen wir den privaten Haushalt mit der professionellen Pflege. Dort sind Verantwortung, Menge und Zeitdruck deutlich größer. Also haben wir uns den Medikamentenprozess im Pflegeheim angeschaut. In zwei Pflegeeinrichtungen haben wir hospitiert und Pflegefachkräfte interviewt.",
          en: "In the following GenAI sprint we compared private households with professional care, where responsibility, volume and time pressure are much greater, so we looked at the medication process in care homes. In two care facilities we shadowed and interviewed nurses.",
        },
      ],
      methods: [
        { de: "Design Sprint", en: "Design sprint" },
        { de: "Interviews", en: "Interviews" },
        { de: "GenAI Sprint", en: "GenAI sprint" },
        { de: "Hospitation", en: "Shadowing" },
        { de: "Experteninterviews", en: "Expert interviews" },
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
          title: { de: "Die zweite Kontrolle fehlt oft", en: "The second check is often missing" },
          text: {
            de: "Das Vier-Augen-Prinzip ist vorgesehen, fällt wegen Personalmangel aber regelmäßig aus.",
            en: "The four-eyes principle is intended, but regularly drops out because of staff shortages.",
          },
        },
      ],
    },
    {
      id: "design",
      nav: { de: "Design", en: "Design" },
      title: { de: "Von der Idee zum Gerät", en: "From idea to device" },
      text: [
        {
          de: "Wir sammelten Konzeptideen auf Post-its: von einem Redesign der Pflegesoftware über eine AR-Brille bis zum autonomen Medikamentenwagen. Vollautomatische Lösungen hätten das Problem nur verlagert, also setzten wir auf einen Assistenten, der beim Befüllen mitschaut. Erste Skizzen klärten, wo Kamera, Bildschirm und Dispenser sitzen.",
          en: "We collected concept ideas on sticky notes: from a redesign of the care software and AR glasses to an autonomous medication cart. Fully automated solutions would only have moved the problem, so we chose an assistant that watches while the nurse fills. First sketches worked out where camera, screen and dispenser sit.",
        },
        {
          de: "Das Interface entwickelte sich von einer Tabelle zum digitalen Dispenser, der so ausgerichtet ist wie der echte. Das Gehäuse entwickelten wir vom Paper Prototype über ein Modell aus Pappe und Holz zum 3D-Modell in Fusion 360. Gedruckt haben wir es im 3D-Drucker: ein geschwungener Bügel mit Halterung für Bildschirm und Kamera und einem NFC-Leser unter der Sensorfläche.",
          en: "The interface evolved from a table to a digital dispenser oriented like the real one. We developed the housing from a paper prototype and a cardboard and wood model to a 3D model in Fusion 360. We then 3D-printed it: a curved arm holding the screen and camera, with an NFC reader under the sensor surface.",
        },
      ],
      images: [
        {
          src: "/img/cura/concept-ideas.webp",
          w: 1720,
          h: 1840,
          alt: {
            de: "Konzeptideen auf Post-its: Software-Redesign, Mediscan, Medibox, Medivision und weitere",
            en: "Concept ideas on sticky notes: software redesign, Mediscan, Medibox, Medivision and more",
          },
        },
        {
          src: "/img/cura/concept-sketch.webp",
          w: 630,
          h: 634,
          alt: {
            de: "Skizzen von Gerätevarianten mit Kamera, Bildschirm und Dispenser",
            en: "Sketches of device variants with camera, screen and dispenser",
          },
        },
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
            de: "3D-gedrucktes Gehäuse neben dem Modell aus Pappe und Holz",
            en: "3D-printed housing next to the cardboard and wood model",
          },
        },
      ],
    },
    {
      id: "test",
      nav: { de: "Usability Test", en: "Usability test" },
      title: { de: "Getestet, wo gestellt wird", en: "Tested where the work happens" },
      text: [
        {
          de: "Wir haben den Prototyp im Dienstzimmer eines Altenheims getestet, mit einer Pflegefachkraft, die seit sieben Jahren Dispenser befüllt und kontrolliert. Statt Tabletten nutzten wir M&M’s, die Aufgaben kamen aus ihrem Alltag: Schicht starten, Dispenser befüllen, einen Herstellerwechsel eintragen und auf einen absichtlich falsch einsortierten Wirkstoff reagieren. Zwei Kameras zeichneten Hände und Gesicht auf, eine Person steuerte den Prototyp per Wizard of Oz.",
          en: "We tested the prototype in the staff room of a care home with a nurse who has filled and checked dispensers for seven years. We used M&M’s instead of tablets, and the tasks came from her daily work: start the shift, fill a dispenser, record a change of manufacturer and react to a tablet deliberately put in the wrong compartment. Two cameras recorded hands and face, and one of us ran the prototype using the Wizard of Oz method.",
        },
        {
          de: "Der Test war so wertvoll, weil er Dinge zeigte, die wir am Schreibtisch nie bemerkt hätten. Die Pflegekraft stellte den Dispenser sofort hochkant hin. So befüllt sie im Alltag reihenweise nach Einnahmezeit und behält Name und Wochentage im Blick. Diese Ausrichtung haben wir ins finale Design übernommen. Gleichzeitig bestätigte sie, dass ein ganz neuer, digitaler Medikationsplan verstanden wird.",
          en: "The test was so valuable because it showed things we would never have noticed at our desks. The nurse immediately placed the dispenser upright. That is how she fills row by row by time of day while keeping the name and weekdays in view. We adopted this orientation in the final design. At the same time she confirmed that a completely new, digital medication plan is understood.",
        },
      ],
      insights: [
        {
          title: { de: "Der Dispenser steht hochkant", en: "The dispenser stands upright" },
          text: {
            de: "Das passt zur gewohnten Befüllung nach Einnahmezeit. Das Interface folgt jetzt dieser Ausrichtung.",
            en: "It matches the familiar way of filling by time of day. The interface now follows this orientation.",
          },
        },
        {
          title: { de: "Fehler brauchen einen nächsten Schritt", en: "Errors need a next step" },
          text: {
            de: "Die Fehlermeldung wurde verstanden, aber sie suchte, wie man sie schließt. Jetzt führt cura Schritt für Schritt durch die Korrektur.",
            en: "The error message was understood, but she looked for a way to close it. Now cura guides through the correction step by step.",
          },
        },
        {
          title: { de: "Jede Aktion braucht Feedback", en: "Every action needs feedback" },
          text: {
            de: "Nach einer Änderung war unklar, ob sie gespeichert ist. Eine klare Bestätigung schafft Sicherheit.",
            en: "After a change it was unclear whether it was saved. A clear confirmation creates certainty.",
          },
        },
      ],
      quote: {
        text: {
          de: "Da sieht man das auf einen Blick. Vor allem wenn man im Urlaub ist, weil solche Informationen gehen in der Übergabe unter.",
          en: "You can see it at a glance. Especially when you've been on holiday, because that kind of information gets lost in the handover.",
        },
        source: { de: "Pflegefachkraft im Usability Test", en: "Nurse in the usability test" },
      },
      images: [
        {
          src: "/img/cura/testing.webp",
          w: 1500,
          h: 2000,
          alt: {
            de: "Testaufbau im Dienstzimmer: Kamera vor dem Prototyp, daneben Schalen mit M&M’s",
            en: "Test set-up in the staff room: camera in front of the prototype, bowls of M&M’s next to it",
          },
        },
        {
          src: "/img/cura/prototype.webp",
          w: 2000,
          h: 1500,
          alt: {
            de: "Prototyp mit Tablet, Wochen-Dispenser und Schalen mit M&M’s auf einem runden Tisch",
            en: "Prototype with tablet, weekly dispenser and bowls of M&M’s on a round table",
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
