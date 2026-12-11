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
  questionParent: "cura",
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
          de: "cura steht dort, wo Medikamente gestellt werden, und begleitet die Pflegekraft, statt sie zu ersetzen. Das System besteht aus einer Sensorfläche, die den Dispenser per NFC erkennt, einer Kamera mit KI-gestützter Tablettenerkennung und einem Bildschirm, der durch den Prozess führt.",
          en: "cura sits where medication is prepared and supports the nurse instead of replacing her. The system consists of a sensor surface that recognises the dispenser via NFC, a camera with AI-based tablet recognition and a screen that guides through the process.",
        },
        {
          de: "cura ist mit der elektronischen Bewohnerakte des Pflegeheims verbunden und greift dadurch auf aktuelle Bewohner- und Medikationsdaten zu. Änderungen durch Ärzte werden automatisch synchronisiert und direkt im System angezeigt. Voraussetzung dafür ist eine zuverlässige und fehlerfreie Funktion der E-Akte sowie eine kontinuierliche Aktualisierung der hinterlegten Daten.",
          en: "cura is connected to the care home's electronic resident record and so accesses up-to-date resident and medication data. Changes made by doctors are synchronised automatically and shown in the system straight away. This requires the electronic record to work reliably and without errors, and the stored data to be kept up to date continuously.",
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
      sub: true,
      nav: { de: "Befüllen", en: "Filling" },
      title: { de: "Ein Schritt nach dem anderen", en: "One step at a time" },
      text: [
        {
          de: "Sobald ein Dispenser auf die Sensorfläche gestellt wird, erkennt das System die zugehörigen Bewohnerdaten und zeigt den aktuellen Medikationsplan an. Während des Befüllens überprüft eine integrierte Kamera die eingelegten Tabletten und weist direkt auf Abweichungen hin, zum Beispiel auf fehlende, zu viele oder falsch einsortierte Medikamente.",
          en: "As soon as a dispenser is placed on the sensor surface, the system recognises the resident and shows the current medication plan. While filling, an integrated camera checks the tablets and points out deviations straight away, for example missing, extra or misplaced medication.",
        },
        {
          de: "Der Medikationsplan passt sich dem aktuellen Schritt an. Ein Medikament steht im Fokus, und es erscheinen nur die Informationen, die gerade wichtig sind: Wirkstoff, Handelsname und Hersteller, Darreichungsform, Dosierung mit Zeitraum und wie die Tablette aussieht. Rechts zeigt ein digitaler Zwilling des Dispensers, wie viele Tabletten in welchen Becher gehören.",
          en: "The medication plan adapts to the current step. One medication is in focus, and only the information that matters right now is shown: active ingredient, brand name and manufacturer, dosage form, dosage with its time period and what the tablet looks like. On the right, a digital twin of the dispenser shows how many tablets go into which cup.",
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
        {
          src: "/img/cura/result-done.webp",
          w: 2000,
          h: 1125,
          alt: {
            de: "Abschluss-Screen „Wochen-Dispenser erfolgreich befüllt“ über dem befüllten Dispenser",
            en: "Final screen “Weekly dispenser filled successfully” above the filled dispenser",
          },
        },
      ],
    },
    {
      id: "fehler",
      sub: true,
      nav: { de: "Fehlermeldungen", en: "Error messages" },
      title: { de: "Fehler dort zeigen, wo sie passieren", en: "Showing errors where they happen" },
      text: [
        {
          de: "Fehler werden direkt während des Befüllprozesses erkannt und sofort auf dem Display angezeigt. So kann die Pflegefachkraft die Abweichung nachvollziehen und korrigieren, bevor es weitergeht. cura unterscheidet drei Fehler: falsches Medikament, falsches Fach und falsche Dosierung.",
          en: "Errors are detected during filling and shown on the display immediately, so the nurse can understand and correct the deviation before continuing. cura distinguishes three errors: wrong medication, wrong compartment and wrong dosage.",
        },
        {
          de: "Dahinter steckt eine optische Tablettenerkennung. Die Kamera über dem Dispenser erfasst jede Tablette mit Form, Farbe und Prägung sowie das Fach, in dem sie liegt. Eine KI vergleicht diese Merkmale mit einer Arzneimitteldatenbank im Hintergrund und berechnet, wie wahrscheinlich es das erwartete Medikament ist. Weil cura den Medikationsplan kennt, muss es nur zwischen den Medikamenten dieser Person unterscheiden. Viele ähnlich aussehende Tabletten fallen so von vornherein weg. Ist die Übereinstimmung zu unsicher oder stimmen Fach oder Anzahl nicht, meldet cura eine Abweichung.",
          en: "Behind this is optical tablet recognition. The camera above the dispenser captures every tablet with its shape, colour and imprint, as well as the compartment it is in. An AI compares these features with a drug database in the background and calculates how likely it is to be the expected medication. Because cura knows the medication plan, it only has to tell apart this person's medications, which rules out many similar-looking tablets from the start. If the match is too uncertain, or the compartment or quantity is wrong, cura reports a deviation.",
        },
        {
          de: "Die Meldung führt Schritt für Schritt durch die Korrektur. Sie zeigt, welches Fach betroffen ist, welcher Fehler vorliegt und was als Nächstes zu tun ist. Sobald die Tablette im Dispenser korrigiert ist, verschwindet sie. So geht der Befüllprozess nie mit einem Fehler weiter.",
          en: "The message guides step by step through the correction. It shows which compartment is affected, what the error is and what to do next. As soon as the tablet is corrected in the dispenser, it disappears, so filling never continues with an error.",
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
          src: "/img/cura/detection.webp",
          w: 1906,
          h: 914,
          alt: {
            de: "Kamerabild des Dispensers mit KI-Erkennung der Fächer, Annotation in Roboflow",
            en: "Camera image of the dispenser with AI detection of the compartments, annotation in Roboflow",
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
          de: "Die wichtigsten Erkenntnisse: Der Dispenser gehört hochkant auf die Sensorfläche, weil im Alltag reihenweise nach Einnahmezeit befüllt wird und so Name und Wochentage im Blick bleiben. Fehlermeldungen brauchen einen klaren nächsten Schritt, jede Änderung eine sichtbare Bestätigung, und der Scanner muss auf Anhieb zu finden sein.",
          en: "The key findings: the dispenser belongs upright on the sensor surface, because in daily work it is filled row by row by time of day, which keeps name and weekdays in view. Error messages need a clear next step, every change needs visible confirmation, and the scanner has to be easy to find.",
        },
        {
          de: "Darauf basierend haben wir Interface und Gehäuse angepasst. Im Interface steht der digitale Dispenser jetzt hochkant, der Plan zeigt nur den aktuellen Schritt, Fehler führen direkt zur Korrektur, und jede Aktion wird bestätigt. Beim Gehäuse sind die seitlichen Stützen weggefallen, damit beide Hände frei arbeiten können. Zum Einsortieren braucht es Platz zur Seite und nach oben, gleichzeitig muss die Kamera nah genug sein, um alle Tabletten zu erfassen. Das Display ist aus ergonomischen Gründen in einem passenden Winkel geneigt, damit es beim Befüllen gut lesbar bleibt. So wurde aus dem Kappa-Modell das 3D-gedruckte Gerät.",
          en: "Based on this, we adapted both the interface and the housing. In the interface the digital dispenser now stands upright, the plan shows only the current step, errors lead straight to the correction, and every action is confirmed. On the housing we removed the side supports so both hands can work freely. Sorting tablets needs room to the sides and above, while the camera still has to be close enough to capture every tablet. For ergonomic reasons the display is tilted at a suitable angle so it stays easy to read while filling. This is how the foam board model became the 3D-printed device.",
        },
        {
          de: "Keine dieser Erkenntnisse hätten wir am Schreibtisch gewonnen. Wie wirklich gearbeitet wird, erfährt man nur, wenn man Nutzer:innen bei der Arbeit zusieht und mit ihnen spricht.",
          en: "We would not have gained any of these insights at our desks. You only learn how people really work by watching users at work and talking to them.",
        },
      ],
      quote: {
        text: {
          de: "[…] es darf mir nicht mehr Zeit rauben, als die Tätigkeit sowieso schon tut. Ich muss durch die Nutzung einen Zeitgewinn haben.",
          en: "[…] it must not take up more of my time than the task already does. Using it has to save me time.",
        },
        source: { de: "Pflegefachkraft im Interview vor dem Usability Test", en: "Nurse in the interview before the usability test" },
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
      title: { de: "cura auf der Messe für mehr Lebensqualität im Alter", en: "cura at the fair for a better quality of life in old age" },
      text: [
        {
          de: "Im Prediger in Schwäbisch Gmünd haben wir cura auf der Messe für mehr Lebensqualität im Alter gezeigt, als eines von vier Projekten der HfG und in Zusammenarbeit mit der Pädagogischen Hochschule Schwäbisch Gmünd.",
          en: "At the Prediger in Schwäbisch Gmünd we showed cura at the fair for a better quality of life in old age, as one of four HfG projects and in collaboration with the University of Education Schwäbisch Gmünd.",
        },
        {
          de: "Besucher:innen konnten den Prototyp selbst ausprobieren und einen Wochen-Dispenser mit 3D-gedruckten Tabletten befüllen, vom ersten Medikament bis zum Abschluss-Screen.",
          en: "Visitors could try the prototype themselves and fill a weekly dispenser with 3D-printed tablets, from the first medication to the final screen.",
        },
      ],
      images: [
        {
          src: "/img/cura/messe-stand.webp",
          w: 1600,
          h: 2000,
          alt: {
            de: "Messestand im Prediger mit cura auf dem Tisch, davor Besucher:innen im Gespräch",
            en: "Fair stand at the Prediger with cura on the table and visitors talking",
          },
        },
        {
          src: "/img/cura/messe-test.webp",
          w: 1600,
          h: 2000,
          alt: {
            de: "Eine Besucherin befüllt den Dispenser, darüber zeigt cura den nächsten Schritt",
            en: "A visitor fills the dispenser while cura shows the next step above it",
          },
        },
        {
          src: "/img/cura/messe-besuch.webp",
          w: 1600,
          h: 2000,
          alt: {
            de: "Besucherinnen schauen auf den Abschluss-Screen „Wochen-Dispenser erfolgreich befüllt“",
            en: "Visitors looking at the final screen “Weekly dispenser filled successfully”",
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
