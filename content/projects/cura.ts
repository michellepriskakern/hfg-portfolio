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
  intro: {
    title: {
      de: "cura, ein Assistent für das sichere Stellen von Medikamenten",
      en: "cura, an assistant for preparing medication safely",
    },
    text: [
      {
        de: "cura unterstützt Pflegekräfte im Altenheim beim Befüllen der Wochen-Dispenser. Das Gerät erkennt den Dispenser, zeigt den passenden Medikationsplan und prüft per Kamera, ob jede Tablette im richtigen Fach liegt.",
        en: "cura supports nurses in care homes when filling weekly dispensers. The device recognises the dispenser, shows the matching medication plan and uses a camera to check that every tablet is in the right compartment.",
      },
      {
        de: "Entstanden ist cura im Lean Design Project im 6. Semester an der HfG Schwäbisch Gmünd, gemeinsam mit der Hochschule Aalen. In fünf Monaten haben wir das Thema erforscht, das Gerät gestaltet, die Technik prototypisch umgesetzt und mit einer Pflegefachkraft getestet.",
        en: "cura was created in the Lean Design Project in the 6th semester at HfG Schwäbisch Gmünd, together with Aalen University. In five months we researched the topic, designed the device, built a technical prototype and tested it with a nurse.",
      },
    ],
  },
  problem: {
    text: [
      {
        de: "Pflegekräfte in Altenheimen stellen täglich Medikamente für viele Bewohner:innen, unter Zeitdruck und ständig unterbrochen. Beim Befüllen der Dispenser entstehen so Fehler, die schwere Folgen haben können. Das Vier-Augen-Prinzip soll sie abfangen, fällt im Alltag aber wegen Personalmangel oft aus.",
        en: "Nurses in care homes prepare medication for many residents every day, under time pressure and constantly interrupted. This leads to errors when filling dispensers, which can have serious consequences. The four-eyes principle is meant to catch them, but often falls through because of staff shortages.",
      },
      {
        de: "Auf das Thema sind wir in einem Design Sprint mit älteren Menschen gestoßen, die ihre Medikamente zu Hause selbst sortieren. Schon dort wurden ähnliche Tabletten verwechselt, und Änderungen im Plan verunsicherten. Im Pflegeheim sind Verantwortung, Menge und Zeitdruck noch größer. Deshalb haben wir in zwei Pflegeeinrichtungen hospitiert und Pflegefachkräfte interviewt.",
        en: "We came across the topic in a design sprint with older people who sort their own medication at home. Even there, similar tablets were mixed up and changes to the plan caused uncertainty. In care homes, responsibility, volume and time pressure are even greater, so we shadowed and interviewed nurses in two care facilities.",
      },
      {
        de: "Dabei zeigte sich: Die Fehler entstehen beim Befüllen, die Kontrolle wird immer wieder durch Telefonate unterbrochen, und die zweite Kontrolle fehlt oft ganz.",
        en: "What we saw: errors happen while filling, checking is interrupted again and again by phone calls, and the second check is often missing entirely.",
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
          de: "cura steht dort, wo Medikamente gestellt werden, und begleitet die Pflegekraft, statt sie zu ersetzen. Das System besteht aus einer Sensorfläche, die den Dispenser per NFC erkennt, einer Kamera mit KI-gestützter Tablettenerkennung und einem Interface, das mit der elektronischen Patientenakte verbunden ist.",
          en: "cura sits where medication is prepared and supports the nurse instead of replacing her. The system consists of a sensor surface that recognises the dispenser via NFC, a camera with AI-based tablet recognition and an interface connected to the electronic patient record.",
        },
        {
          de: "Die Kontrolle passiert direkt beim Befüllen, ohne zusätzlichen Arbeitsschritt. Der Startbildschirm zeigt den Fortschritt der Schicht und neue Änderungen vom Arzt, in der Bewohnerübersicht ist sofort markiert, bei wem sich der Plan geändert hat. Zum Schluss wird alles automatisch dokumentiert.",
          en: "Checking happens while filling, without an extra step. The home screen shows the shift's progress and new changes from the doctor, and the resident overview marks straight away whose plan has changed. At the end, everything is documented automatically.",
        },
      ],
      images: [
        {
          src: "/img/cura/result-done.webp",
          w: 2000,
          h: 1125,
          alt: {
            de: "cura: Tablet auf weißem Ständer über dem Wochen-Dispenser, daneben Medikamentenpackungen",
            en: "cura: a tablet on a white stand above the weekly dispenser, medication packs next to it",
          },
        },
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
      title: { de: "Ein Schritt nach dem anderen", en: "One step at a time" },
      text: [
        {
          de: "Sobald ein Dispenser auf der Sensorfläche steht, startet der Befüllprozess von selbst. cura bestätigt Bewohner:in und Zeitraum, etwa wenn wegen eines Reha-Aufenthalts nur für wenige Tage gestellt wird.",
          en: "As soon as a dispenser is placed on the sensor surface, filling starts by itself. cura confirms the resident and the period, for example when medication is only needed for a few days because of a rehab stay.",
        },
        {
          de: "Der Medikationsplan passt sich dem aktuellen Schritt an: Ein Medikament steht im Fokus, daneben zeigt ein digitales Abbild des Dispensers Fächer und Dosierung. Die kräftigen Farben der echten Becher haben wir bewusst nicht übernommen, weil Farbe im Interface für Fehlermeldungen reserviert ist.",
          en: "The medication plan adapts to the current step: one medication is in focus, and a digital twin of the dispenser shows compartments and dosage. We deliberately did not copy the strong colours of the real cups, because colour in the interface is reserved for error messages.",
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
          src: "/img/cura/result-filling-hands.webp",
          w: 2000,
          h: 1125,
          alt: {
            de: "Hände befüllen den Wochen-Dispenser auf der Sensorfläche von cura",
            en: "Hands filling the weekly dispenser on cura's sensor surface",
          },
        },
      ],
    },
    {
      id: "fehler",
      nav: { de: "Fehlermeldungen", en: "Error messages" },
      title: { de: "Fehler dort zeigen, wo sie passieren", en: "Showing errors where they happen" },
      text: [
        {
          de: "cura unterscheidet drei Fehler: falsches Medikament, falsches Fach und falsche Dosierung. Erkennt die Kamera eine Abweichung, legt sich eine Meldung über den Plan. Sie zeigt, welche Tablette erkannt wurde, welche erwartet war und in welchem Fach der Fehler liegt.",
          en: "cura distinguishes three errors: wrong medication, wrong compartment and wrong dosage. When the camera detects a deviation, a message appears over the plan. It shows which tablet was detected, which one was expected and which compartment is affected.",
        },
        {
          de: "Die Meldung verschwindet, sobald die Tablette im Dispenser korrigiert ist. So geht der Befüllprozess nie mit einem Fehler weiter. Über mehrere Varianten haben wir Farbe, Gewichtung und Anordnung angepasst, bis „Erkannt“ und „Erwartet“ auf einen Blick zu unterscheiden waren.",
          en: "The message disappears as soon as the tablet is corrected in the dispenser, so filling never continues with an error. Across several variants we adjusted colour, emphasis and layout until “detected” and “expected” could be told apart at a glance.",
        },
      ],
      images: [
        {
          src: "/img/cura/result-error.webp",
          w: 2000,
          h: 1125,
          alt: {
            de: "Fehlermeldung „Falsches Medikament erkannt“ mit Korrekturschritten",
            en: "Error message “Wrong medication detected” with correction steps",
          },
        },
        {
          src: "/img/cura/screen-error.webp",
          w: 1194,
          h: 829,
          alt: {
            de: "Fehlermeldung „Falsches Fach detektiert“ mit erkanntem und erwartetem Fach",
            en: "Error message “Wrong compartment detected” with detected and expected compartment",
          },
        },
        {
          src: "/img/cura/error-iterations.webp",
          w: 1584,
          h: 748,
          alt: {
            de: "Sechs Varianten der Fehlermeldung im Vergleich",
            en: "Six variants of the error message side by side",
          },
        },
      ],
    },
    {
      id: "technik",
      nav: { de: "Technik", en: "Technology" },
      title: { de: "Was im Gerät steckt", en: "What is inside the device" },
      text: [
        {
          de: "Unter jeder Tablettenbox klebt ein NFC-Tag mit einer Patienten-ID. Ein ESP32 mit RC522-Modul liest ihn aus, ein Python-Skript öffnet daraufhin automatisch den passenden Medikationsplan im Prototyp. In 15 von 15 Testdurchläufen hat das zuverlässig funktioniert.",
          en: "Each tablet box carries an NFC tag with a patient ID on its underside. An ESP32 with an RC522 module reads it, and a Python script then automatically opens the matching medication plan in the prototype. This worked reliably in 15 out of 15 test runs.",
        },
        {
          de: "Für die Tablettenerkennung sitzt eine OAK-D Pro Wide Kamera über dem Dispenser. Wir haben zwei KI-Ansätze erprobt: ein eigenes YOLOv8-Modell, trainiert auf einem in Roboflow annotierten Datensatz mit M&M’s als Tabletten, und ein multimodales Sprachmodell (Gemini) für die Farb- und Formerkennung.",
          en: "For tablet recognition, an OAK-D Pro Wide camera sits above the dispenser. We tried two AI approaches: our own YOLOv8 model, trained on a dataset annotated in Roboflow with M&M’s standing in for tablets, and a multimodal language model (Gemini) for colour and shape recognition.",
        },
        {
          de: "Beide erkannten die Becher nahezu perfekt, die Tabletten selbst aber kaum. Der Grund lag im Aufbau: Schatten der Becherwände, eine zu niedrige, unbeleuchtete Kamera und zu wenige Trainingsbilder. Als Nächstes braucht es deshalb mehr Trainingsdaten, schattenfreies Licht, eine höhere Kameraposition und die Anbindung an die elektronische Patientenakte über den Standard HL7 FHIR.",
          en: "Both recognised the cups almost perfectly, but hardly the tablets themselves. The reason was the set-up: shadows from the cup walls, a camera placed too low without lighting, and too few training images. The next steps are therefore more training data, shadow-free lighting, a higher camera position and a connection to the electronic patient record via the HL7 FHIR standard.",
        },
      ],
      images: [
        {
          src: "/img/cura/detection.webp",
          w: 1906,
          h: 914,
          alt: {
            de: "Annotation in Roboflow mit Live-Kamerabild des Dispensers und erkannten Bechern",
            en: "Annotation in Roboflow with a live camera image of the dispenser and detected cups",
          },
        },
      ],
    },
    {
      id: "prototyp",
      nav: { de: "Prototyp", en: "Prototype" },
      title: { de: "Von der Skizze zum 3D-Druck", en: "From sketch to 3D print" },
      text: [
        {
          de: "Wir sammelten Konzeptideen auf Post-its: von einem Redesign der Pflegesoftware über eine AR-Brille bis zum autonomen Medikamentenwagen. Vollautomatische Lösungen hätten das Problem nur verlagert, also setzten wir auf einen Assistenten, der beim Befüllen mitschaut. In Skizzen klärten wir, wo Kamera, Bildschirm und Dispenser sitzen. Der Bildschirm kam nach oben, damit die Arme beim Befüllen nie die Sicht verdecken.",
          en: "We collected concept ideas on sticky notes: from a redesign of the care software and AR glasses to an autonomous medication cart. Fully automated solutions would only have moved the problem, so we chose an assistant that watches while the nurse fills. Sketches worked out where camera, screen and dispenser sit. The screen went on top so that arms never block the view while filling.",
        },
        {
          de: "Das Gehäuse entwickelten wir vom Paper Prototype aus Kappa über ein Modell aus Pappe und Holz zum 3D-Modell in Fusion 360. Gedruckt vereint es Kamera, Display und NFC-Leser in einem Bauteil. Eine Aussparung direkt unter der Abstellfläche bringt das RFID-Modul nah genug an den Tag, ein Kabelkanal am Rücken lässt das Display im Betrieb laden.",
          en: "We developed the housing from a paper prototype made of foam board and a cardboard and wood model to a 3D model in Fusion 360. Printed, it combines camera, display and NFC reader in one part. A recess right under the surface brings the RFID module close enough to the tag, and a cable channel at the back lets the display charge during use.",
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
          src: "/img/cura/sketches.webp",
          w: 2000,
          h: 1500,
          alt: {
            de: "Skizzenblatt mit ersten Ideen zu Erkennung, Dispenser und Bildschirm",
            en: "Sketch sheet with first ideas on recognition, dispenser and screen",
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
      title: { de: "Was wir nur im Gespräch lernen konnten", en: "What we could only learn by talking to users" },
      text: [
        {
          de: "Getestet haben wir im Dienstzimmer eines Altenheims, mit einer Pflegefachkraft, die seit sieben Jahren Dispenser befüllt. Der Prototyp war aus Kappa gebaut, die Screens liefen als Klickdummy auf einem Tablet, statt Tabletten nutzten wir M&M’s. Die Aufgaben kamen aus ihrem Alltag, eine Person steuerte den Prototyp per Wizard of Oz.",
          en: "We tested in the staff room of a care home with a nurse who has filled dispensers for seven years. The prototype was built from foam board, the screens ran as a click dummy on a tablet, and we used M&M’s instead of tablets. The tasks came from her daily work, and one of us ran the prototype using the Wizard of Oz method.",
        },
        {
          de: "Sie stellte den Dispenser sofort hochkant hin, weil sie reihenweise nach Einnahmezeit befüllt und so Name und Wochentage im Blick behält. Die Fehlermeldung verstand sie, suchte aber, wie man sie schließt. Nach einer Änderung war unklar, ob sie gespeichert ist, und den Scanner fand sie erst nach kurzem Suchen.",
          en: "She immediately placed the dispenser upright, because she fills row by row by time of day and keeps name and weekdays in view that way. She understood the error message but looked for a way to close it. After a change it was unclear whether it was saved, and she only found the scanner after a short search.",
        },
        {
          de: "Daraus wurde das finale Design: Der Dispenser liegt hochkant, der Plan zeigt statt einer langen Liste nur den aktuellen Schritt, Fehler führen direkt zur Korrektur, und jede Aktion bekommt eine klare Bestätigung. Aus dem Kappa-Modell wurde das 3D-gedruckte Gerät.",
          en: "This shaped the final design: the dispenser lies upright, the plan shows only the current step instead of a long list, errors lead straight to the correction, and every action gets a clear confirmation. The foam board model became the 3D-printed device.",
        },
        {
          de: "Keine dieser Beobachtungen hätten wir am Schreibtisch gemacht. Ein System muss sich in bestehende Routinen einfügen, nicht umgekehrt. Welche Routinen das sind, erfährt man nur, wenn man Nutzer:innen bei der Arbeit zusieht und mit ihnen spricht.",
          en: "We would not have made any of these observations at our desks. A system has to fit into existing routines, not the other way round, and you only learn what those routines are by watching users at work and talking to them.",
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
          src: "/img/cura/prototype.webp",
          w: 2000,
          h: 1500,
          alt: {
            de: "Prototyp mit Tablet, Wochen-Dispenser und Schalen mit M&M’s auf einem runden Tisch",
            en: "Prototype with tablet, weekly dispenser and bowls of M&M’s on a round table",
          },
        },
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
          src: "/img/cura/wireframes.webp",
          w: 2000,
          h: 1500,
          alt: {
            de: "Erste Screen-Skizzen auf Papier",
            en: "First screen sketches on paper",
          },
        },
        {
          src: "/img/cura/screen-fill.webp",
          w: 1194,
          h: 835,
          alt: {
            de: "Frühe Listenansicht des Medikationsplans",
            en: "Early list view of the medication plan",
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
      ],
    },
    {
      id: "ausstellung",
      nav: { de: "Ausstellung", en: "Exhibition" },
      title: { de: "cura auf der Messe für Lebensqualität", en: "cura at the Messe für Lebensqualität" },
      text: [
        {
          de: "cura war auf der Messe für Lebensqualität zu sehen.",
          en: "cura was shown at the Messe für Lebensqualität.",
        },
      ],
      images: [
        {
          src: "",
          w: 3,
          h: 2,
          placeholder: true,
          alt: {
            de: "Platzhalter: Foto von cura auf der Messe für Lebensqualität",
            en: "Placeholder: photo of cura at the Messe für Lebensqualität",
          },
        },
      ],
    },
  ],
  seoDescription: {
    de: "cura unterstützt Pflegekräfte beim Befüllen von Wochen-Dispensern und erkennt Fehler in Echtzeit. Research, Konzept, Interface und Usability-Test.",
    en: "cura supports nurses in filling weekly dispensers and detects errors in real time. Research, concept, interface and usability test.",
  },
};

export default project;
