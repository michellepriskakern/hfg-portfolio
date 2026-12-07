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
  intro: {
    title: {
      de: "cura – ein intelligenter Assistent für das sichere Befüllen von Medikamenten-Dispensern",
      en: "cura – an intelligent assistant for safely filling medication dispensers",
    },
    text: [
      {
        de: "Im Lean Design Project des 6. Semesters haben wir interdisziplinär mit der Hochschule Aalen ein Thema aus dem Gesundheitsbereich bearbeitet. Ausgehend von einem AI Design Sprint grenzten wir das Feld auf das Medikamentenmanagement in Altenheimen ein und entschieden uns dort für den kritischsten Schritt: das Befüllen der Dispenser.",
        en: "In the Lean Design Project of our 6th semester we worked on a health topic together with Aalen University. Starting from an AI design sprint, we narrowed the field down to medication management in care homes and chose its most critical step: filling the dispensers.",
      },
      {
        de: "Daraus entstand cura – ein Assistenzsystem, das den Dispenser erkennt, den aktuellen Medikationsplan zeigt und per Kamera prüft, ob die richtigen Tabletten im richtigen Fach liegen. So übernimmt cura die Kontrolle, für die im Alltag oft die zweite Pflegekraft fehlt.",
        en: "The result is cura – an assistance system that recognises the dispenser, shows the current medication plan and uses a camera to check that the right tablets are in the right compartment. That way cura takes over the check for which a second nurse is often missing in everyday work.",
      },
    ],
  },
  problem: {
    text: [
      {
        de: "Pflegefachkräfte in Altenheimen setzen täglich komplexe Medikationspläne um – unter hohem Zeitdruck und immer wieder unterbrochen von Telefonaten, Rückfragen und anderen Aufgaben. Diese Mischung aus hoher kognitiver Belastung und äußeren Störungen führt dazu, dass beim Stellen und Dosieren von Medikamenten Fehler entstehen.",
        en: "Nurses in care homes work through complex medication plans every day – under heavy time pressure and constantly interrupted by phone calls, questions and other tasks. This mix of high cognitive load and outside distractions leads to errors when medication is prepared and dosed.",
      },
      {
        de: "Wir haben uns deshalb auf das Befüllen der Dispenser konzentriert. Werden Medikamente falsch, unvollständig oder falsch dosiert einsortiert und bleibt das unbemerkt, kann das schwerwiegende Folgen für die Bewohner:innen haben. Eigentlich soll das Vier-Augen-Prinzip solche Fehler abfangen – im Alltag fällt es wegen Personalmangel und Zeitdruck aber regelmäßig aus.",
        en: "That is why we focused on filling the dispensers. If medication is sorted in wrongly, incompletely or in the wrong dose and nobody notices, the consequences for residents can be serious. The four-eyes principle is meant to catch these errors – but in everyday work it regularly falls through because of staff shortages and time pressure.",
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
          de: "cura ist ein Assistent, der direkt dort steht, wo Medikamente gestellt werden. Er ersetzt die Pflegekraft nicht, sondern begleitet sie: Er weiß, wessen Dispenser gerade befüllt wird, zeigt den aktuellen Medikationsplan und schaut beim Befüllen mit.",
          en: "cura is an assistant that sits right where medication is prepared. It doesn't replace the nurse, it works alongside her: it knows whose dispenser is being filled, shows the current medication plan and watches while she fills it.",
        },
        {
          de: "Das System besteht aus drei Teilen: einer Sensorfläche, die den Dispenser per NFC einer Bewohnerin oder einem Bewohner zuordnet, einer Kamera mit KI-gestützter Tablettenerkennung und einem Interface, das mit der elektronischen Bewohnerakte verbunden ist. Änderungen durch Ärzt:innen kommen automatisch an – gearbeitet wird immer mit dem aktuellen Stand.",
          en: "The system has three parts: a sensor surface that links the dispenser to a resident via NFC, a camera with AI-based tablet recognition, and an interface connected to the electronic resident record. Changes made by doctors arrive automatically, so the nurse always works with the latest version.",
        },
      ],
      images: [
        {
          src: "/img/cura/result-filling-hands.webp",
          w: 2000,
          h: 1125,
          alt: {
            de: "Hände legen Tabletten in die Fächer des Dispensers unter dem cura-Bildschirm",
            en: "Hands placing tablets into the dispenser compartments below the cura screen",
          },
        },
      ],
    },
    {
      id: "start",
      nav: { de: "Start", en: "Start" },
      title: { de: "Den Tag auf einen Blick", en: "The day at a glance" },
      text: [
        {
          de: "Der Startbildschirm zeigt, wie viele Dispenser schon befüllt sind und was sich seit der letzten Schicht geändert hat – Anpassungen vom Arzt ebenso wie Einträge in der Pflegedokumentation. Gestartet wird ohne Menü: Die Pflegekraft stellt einen Dispenser auf die Sensorfläche, cura erkennt ihn und öffnet den passenden Plan.",
          en: "The home screen shows how many dispensers are already filled and what has changed since the last shift – adjustments by the doctor as well as entries in the care documentation. There is no menu to start: the nurse places a dispenser on the sensor surface, cura recognises it and opens the matching plan.",
        },
      ],
      images: [
        {
          src: "/img/cura/result-home.webp",
          w: 2000,
          h: 1125,
          alt: {
            de: "Startbildschirm „Guten Morgen, Sabine!“ mit Fortschritt der befüllten Dispenser, letzten Änderungen und dem Hinweis „Suche nach Dispenser“",
            en: "Home screen “Good morning, Sabine!” with progress of filled dispensers, recent changes and the prompt “Searching for dispenser”",
          },
        },
      ],
    },
    {
      id: "bewohner",
      nav: { de: "Bewohner:innen", en: "Residents" },
      title: { de: "Änderungen sehen, bevor sie zum Fehler werden", en: "Seeing changes before they become errors" },
      text: [
        {
          de: "In der Bewohnerübersicht sind alle Bewohner:innen nach Stockwerk sortiert. Eine Markierung zeigt sofort, bei wem sich der Medikationsplan geändert hat – genau dort, wo in der Research die meisten Verwechslungen entstanden.",
          en: "The resident overview sorts everyone by floor. A badge shows straight away whose medication plan has changed – exactly where most mix-ups happened in our research.",
        },
      ],
      images: [
        {
          src: "/img/cura/result-residents.webp",
          w: 2000,
          h: 1125,
          alt: {
            de: "Bewohnerübersicht mit Karten pro Bewohner:in, Filter nach Stockwerk und Markierungen für Änderungen",
            en: "Resident overview with a card per resident, floor filters and badges for changes",
          },
        },
      ],
    },
    {
      id: "befuellen",
      nav: { de: "Befüllen", en: "Filling" },
      title: { de: "Ein Medikament nach dem anderen", en: "One medication at a time" },
      text: [
        {
          de: "Beim Befüllen führt cura durch den Plan: Das aktuelle Medikament steht oben auf dem Stapel, mit Bild der Tablette, Wirkstoff, Dosis und Zeitraum. Rechts zeigt ein digitales Abbild des Dispensers, in welche Fächer es gehört – Wochentage in Zeilen, Tageszeiten in Spalten, wie auf dem echten Dispenser.",
          en: "While filling, cura guides through the plan: the current medication sits on top of the stack, with a picture of the tablet, active ingredient, dose and time period. On the right, a digital twin of the dispenser shows which compartments it goes into – weekdays in rows, times of day in columns, just like on the real dispenser.",
        },
        {
          de: "Der Blick bleibt beim Dispenser. Ausgedruckter Plan, Laptop und Zettel fallen weg.",
          en: "Attention stays on the dispenser. Printed plan, laptop and notes are no longer needed.",
        },
      ],
      images: [
        {
          src: "/img/cura/result-plan.webp",
          w: 2000,
          h: 1125,
          alt: {
            de: "Screen „Wochen-Dispenser befüllen“ mit Medikamentenstapel links und digitalem Dispenser rechts",
            en: "“Fill weekly dispenser” screen with a stack of medications on the left and a digital dispenser on the right",
          },
        },
      ],
    },
    {
      id: "fehler",
      nav: { de: "Fehlererkennung", en: "Error detection" },
      title: { de: "Fehler sofort sehen – und wissen, was zu tun ist", en: "See errors instantly – and know what to do" },
      text: [
        {
          de: "Die Kamera prüft jedes Fach, während befüllt wird. Liegt eine Tablette im falschen Fach, fehlt eine oder ist eine zu viel, erscheint sofort eine Meldung. Das betroffene Fach ist im digitalen Dispenser markiert, und zwei Schritte führen durch die Korrektur: erst entfernen, dann richtig befüllen.",
          en: "The camera checks every compartment during filling. If a tablet is in the wrong compartment, missing or one too many, a message appears right away. The affected compartment is marked on the digital dispenser, and two steps guide the correction: remove first, then fill correctly.",
        },
        {
          de: "Damit übernimmt cura die Kontrolle, für die im Alltag oft die zweite Pflegekraft fehlt.",
          en: "This way cura takes over the check for which a second nurse is often missing in everyday work.",
        },
      ],
      images: [
        {
          src: "/img/cura/result-error.webp",
          w: 2000,
          h: 1125,
          alt: {
            de: "Fehlermeldung „Falsches Medikament erkannt“ mit Korrekturschritten und markiertem Fach",
            en: "Error message “Wrong medication detected” with correction steps and the affected compartment marked",
          },
        },
      ],
    },
    {
      id: "abschluss",
      nav: { de: "Abschluss", en: "Completion" },
      title: { de: "Dokumentiert, ohne daran zu denken", en: "Documented without thinking about it" },
      text: [
        {
          de: "Sind alle Medikamente im Dispenser, zeigt cura eine Zusammenfassung und speichert den Vorgang automatisch in der Pflegedokumentation. Mit „Weiter“ geht es zum nächsten Dispenser.",
          en: "Once all medications are in the dispenser, cura shows a summary and saves the process to the care documentation automatically. “Next” moves on to the next dispenser.",
        },
      ],
      images: [
        {
          src: "/img/cura/result-done.webp",
          w: 2000,
          h: 1125,
          alt: {
            de: "Abschluss-Screen „Wochen-Dispenser erfolgreich befüllt!“ mit allen abgehakten Medikamenten",
            en: "Completion screen “Weekly dispenser filled successfully!” with all medications checked off",
          },
        },
      ],
    },
    {
      id: "research",
      nav: { de: "Research", en: "Research" },
      title: { de: "Nicht die Kompetenz ist das Problem", en: "Competence is not the problem" },
      text: [
        {
          de: "Wir starteten mit einem einwöchigen AI Design Sprint und sieben Interviews. Danach verlagerten wir den Fokus vom Privathaushalt in die professionelle Pflege: Wir begleiteten Pflegekräfte im Altenheim beim Stellen der Medikamente, führten Experteninterviews und analysierten Kontext und Wettbewerb. Daraus entstanden eine Stakeholder Map, eine User Journey und die Persona Sabine, 54, Pflegefachkraft.",
          en: "We started with a one-week AI design sprint and seven interviews. We then moved the focus from private homes to professional care: we shadowed nurses in a care home while they prepared medication, ran expert interviews and analysed context and competitors. This led to a stakeholder map, a user journey and the persona Sabine, 54, a registered nurse.",
        },
      ],
      methods: [
        { de: "Design Sprint", en: "Design sprint" },
        { de: "Interviews", en: "Interviews" },
        { de: "Shadowing", en: "Shadowing" },
        { de: "Experteninterviews", en: "Expert interviews" },
        { de: "User Journey", en: "User journey" },
        { de: "Persona", en: "Persona" },
        { de: "Szenario-Workshop", en: "Scenario workshop" },
      ],
      insights: [
        {
          title: { de: "Der Kontext macht Fehler", en: "The context causes errors" },
          text: {
            de: "Pflegekräfte wissen, wie Medikamente korrekt gestellt werden. Zeitdruck, Unterbrechungen und Personalmangel führen zu Fehlern.",
            en: "Nurses know how to prepare medication correctly. Time pressure, interruptions and staff shortages cause the errors.",
          },
        },
        {
          title: { de: "Medienbrüche kosten Aufmerksamkeit", en: "Media breaks cost attention" },
          text: {
            de: "Der Blick wechselt ständig zwischen ausgedrucktem Plan, Laptop und Dispenser.",
            en: "Attention constantly switches between the printed plan, the laptop and the dispenser.",
          },
        },
        {
          title: { de: "Die zweite Kontrolle fehlt oft", en: "The second check is often missing" },
          text: {
            de: "Das Vier-Augen-Prinzip ist vorgesehen, fällt im Alltag aber regelmäßig aus.",
            en: "The four-eyes principle is intended, but regularly drops out in day-to-day work.",
          },
        },
      ],
    },
    {
      id: "test",
      nav: { de: "Konzept & Test", en: "Concept & test" },
      title: { de: "Assistent statt Automat", en: "An assistant, not a machine" },
      text: [
        {
          de: "Mit Crazy 8s und einem morphologischen Kasten entwickelten wir viele Varianten und strichen bewusst alles Vollautomatische: Ein Automat hätte das Problem nur verlagert. Den Assistenten testeten wir als Paper Prototype nach dem Wizard-of-Oz-Prinzip mit einer Pflegekraft in einem Pflegeheim in Schwäbisch Gmünd.",
          en: "Using crazy 8s and a morphological box we developed many variants and deliberately dropped everything fully automated: a machine would only have moved the problem elsewhere. We tested the assistant as a paper prototype using the Wizard of Oz method with a nurse in a care home in Schwäbisch Gmünd.",
        },
      ],
      methods: [
        { de: "Crazy 8s", en: "Crazy 8s" },
        { de: "Morphologischer Kasten", en: "Morphological box" },
        { de: "Paper Prototype", en: "Paper prototype" },
        { de: "Wizard of Oz", en: "Wizard of Oz" },
        { de: "Think Aloud", en: "Think aloud" },
      ],
      insights: [
        {
          title: { de: "An Routinen anpassen", en: "Adapt to routines" },
          text: {
            de: "Die Testperson stellte den Dispenser anders hin als vorgesehen. Etablierte Abläufe dürfen nicht umgekrempelt werden.",
            en: "The participant placed the dispenser differently than intended. Established workflows should not be turned upside down.",
          },
        },
        {
          title: { de: "Jede Aktion braucht Feedback", en: "Every action needs feedback" },
          text: {
            de: "Nach einer Anpassung war unklar, ob die Änderung gespeichert wurde.",
            en: "After an adjustment it was unclear whether the change had been saved.",
          },
        },
        {
          title: { de: "Fehler brauchen einen nächsten Schritt", en: "Errors need a next step" },
          text: {
            de: "Eine Meldung muss zeigen, welches Fach betroffen ist und was jetzt zu tun ist.",
            en: "A message has to show which compartment is affected and what to do now.",
          },
        },
      ],
      quote: {
        text: {
          de: "Und dann bräuchte theoretisch, denke ich – das ist nur meine Meinung –, niemand mehr weitere Kontrollen durchzuführen.",
          en: "And then, in theory, I think – that's just my opinion – nobody would need to carry out any further checks.",
        },
        source: { de: "Pflegekraft im Usability-Test (sinngemäß)", en: "Nurse in the usability test" },
      },
    },
    {
      id: "interface",
      nav: { de: "Interface", en: "Interface" },
      title: { de: "Von der Tabelle zum Dispenser", en: "From table to dispenser" },
      text: [
        {
          de: "Unser erster Entwurf übernahm den Medikationsplan als Tabelle – vertraut, aber beim Befüllen schwer zu lesen. Im nächsten Schritt kam ein digitales Abbild des Dispensers dazu. Im finalen Design steht immer nur ein Medikament im Fokus, und der digitale Dispenser ist so ausgerichtet wie der echte vor der Pflegekraft.",
          en: "Our first draft took over the medication plan as a table – familiar, but hard to read while filling. The next step added a digital twin of the dispenser. In the final design only one medication is in focus at a time, and the digital dispenser is oriented just like the real one in front of the nurse.",
        },
      ],
      images: [
        {
          src: "/img/cura/process-interface.webp",
          w: 2000,
          h: 1334,
          alt: {
            de: "Drei Entwicklungsstufen des Befüll-Screens: Tabelle, erster Dispenser-Entwurf und finales Design auf dem Gerät",
            en: "Three stages of the filling screen: table, first dispenser draft and final design on the device",
          },
        },
      ],
    },
    {
      id: "gehaeuse",
      nav: { de: "Gehäuse", en: "Housing" },
      title: { de: "Vom Karton zum Gehäuse", en: "From cardboard to housing" },
      text: [
        {
          de: "Die Form entstand zuerst als Modell aus Pappe und Holz, um Bildschirmwinkel, Höhe und den Platz für den Dispenser zu prüfen. Daraus entwickelten wir das finale Gehäuse: ein geschwungener Bügel, der den Bildschirm über der Sensorfläche hält und die Hände zum Befüllen frei lässt.",
          en: "The form started as a cardboard and wood model to test the screen angle, height and space for the dispenser. From it we developed the final housing: a curved arm that holds the screen above the sensor surface and leaves the hands free for filling.",
        },
      ],
      images: [
        {
          src: "/img/cura/process-housing.webp",
          w: 2000,
          h: 1125,
          alt: {
            de: "Finales weißes Gehäuse neben dem ersten Modell aus Pappe und Holz",
            en: "Final white housing next to the first cardboard and wood model",
          },
        },
      ],
    },
  ],
  learnings: [
    {
      de: "Erst die Zielgruppe schärfen, dann Fragen formulieren – sonst bleiben How-Might-We-Fragen zu breit.",
      en: "Sharpen the target group first, then write the questions – otherwise how-might-we questions stay too broad.",
    },
    {
      de: "Vor Ort beobachten zeigt Dinge, die in Interviews niemand erwähnt.",
      en: "Observing on site reveals things nobody mentions in interviews.",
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
