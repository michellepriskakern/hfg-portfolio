import type { Project } from "../types";

const project: Project = {
  slug: "bubble",
  published: true,
  order: 2025.2,
  title: "Bubble",
  subtitle: { de: "Alltagsunterstützung für Borderline", en: "Everyday support for people with borderline" },
  year: "2024–25",
  duration: { de: "Oktober 2024 bis Januar 2025", en: "October 2024 to January 2025" },
  youtubeId: "JB0M_5JVKgQ",
  heroVideo: true,
  videoPoster: "/img/bubble/cover.webp",
  color: "#4253A3",
  context: {
    de: "Invention Design 1 · 3. Semester · HfG Schwäbisch Gmünd, bei Prof. David Oswald",
    en: "Invention Design 1 · 3rd semester · HfG Schwäbisch Gmünd, with Prof. David Oswald",
  },
  team: [
    { name: "Yasmin Hähnel", url: "https://yasminhaehnel.com" },
    { name: "Lea Ullmann", url: "https://leaullmann.de" },
    { name: "Vanessa Hiller", url: "https://vanessahiller.de" },
  ],
  tools: ["Figma", "Miro", "Notion", "Premiere Pro", "After Effects"],
  focus: [
    { de: "Research", en: "Research" },
    { de: "Konzept", en: "Concept" },
    { de: "Wireframes", en: "Wireframes" },
    { de: "Screen Design", en: "Screen design" },
  ],
  disciplines: { de: "App · Wearable · KI", en: "App · Wearable · AI" },
  cover: {
    src: "/img/bubble/cover.webp",
    w: 2000,
    h: 1268,
    alt: {
      de: "Bubble auf Tablet, Smartphone und Smartwatch",
      en: "Bubble on tablet, smartphone and smartwatch",
    },
  },
  hero: {
    src: "/img/bubble/cover.webp",
    w: 2000,
    h: 1268,
    alt: {
      de: "Bubble auf Tablet, Smartphone und Smartwatch",
      en: "Bubble on tablet, smartphone and smartwatch",
    },
  },
  summary: {
    de: "Bubble begleitet Menschen mit Borderline-Persönlichkeitsstörung im Alltag. Eine Smartwatch erkennt kritische Momente über biometrische Daten, in der App ordnet man diese Momente abends gemeinsam mit einer KI ein, und im Therapiemodus fließen die Erkenntnisse in die nächste Sitzung.",
    en: "Bubble accompanies people with borderline personality disorder in everyday life. A smartwatch recognises critical moments through biometric data, in the evening the app helps to make sense of them together with an AI, and therapy mode brings the findings into the next session.",
  },
  challenge: {
    de: "Wie können wir Menschen mit Borderline dabei unterstützen, kritische Situationen zu reflektieren, Muster zu erkennen und passende Bewältigungsstrategien zu finden, begleitend zur Therapie und nicht als ihr Ersatz?",
    en: "How might we help people with borderline reflect on critical situations, recognise patterns and find suitable coping strategies, alongside therapy and not as a replacement for it?",
  },
  intro: {
    title: {
      de: "Bubble, eine Begleiterin zwischen den Therapiesitzungen",
      en: "Bubble, a companion between therapy sessions",
    },
    text: [
      {
        de: "Bubble unterstützt Menschen mit Borderline dabei, kritische Momente im Alltag früher zu bemerken und besser zu verstehen. Eine Smartwatch misst biometrische Daten und meldet sich, wenn die Anspannung steigt. Abends führt die KI Bubble in der App durch eine Reflexion des Tages, und im Therapiemodus entscheiden Nutzer:innen selbst, was sie in der Sitzung teilen.",
        en: "Bubble helps people with borderline notice critical moments in everyday life earlier and understand them better. A smartwatch measures biometric data and reacts when tension rises. In the evening the AI Bubble guides through a reflection of the day in the app, and in therapy mode users decide for themselves what they share in the session.",
      },
      {
        de: "Entstanden ist Bubble im Kurs Invention Design 1 im 3. Semester an der HfG Schwäbisch Gmünd. Der Kurs fragt, welche Probleme in Zukunft relevant werden und welche Erfindungen darauf antworten könnten. In vier Monaten haben wir das Thema erforscht, das Konzept entwickelt, die Screens für Smartwatch, App und Tablet gestaltet und einen Film gedreht.",
        en: "Bubble was created in the Invention Design 1 course in the 3rd semester at HfG Schwäbisch Gmünd. The course asks which problems will become relevant in the future and which inventions could respond to them. In four months we researched the topic, developed the concept, designed the screens for smartwatch, app and tablet and shot a film.",
      },
    ],
  },
  problem: {
    text: [
      {
        de: "Menschen mit Borderline erleben oft einen starken inneren Druck, der bis zur Selbstverletzung führen kann. In der Therapie lernen sie sogenannte Skills, etwa Atemübungen, um diesen Druck umzuleiten. Im Alltag zwischen den Sitzungen sind sie damit aber allein: Körperliche Warnzeichen wie Herzklopfen werden oft erst spät bemerkt, Skills kommen nicht rechtzeitig zum Einsatz, und was eine Situation ausgelöst hat, ist in der nächsten Sitzung schwer nachzuvollziehen.",
        en: "People with borderline often experience strong inner pressure that can lead to self-harm. In therapy they learn so-called skills, such as breathing exercises, to redirect this pressure. In everyday life between sessions, however, they are on their own: physical warning signs such as a racing heart are often noticed late, skills are not used in time, and what triggered a situation is hard to retrace in the next session.",
      },
      {
        de: "Am Anfang stand eine offene Idee: ein persönlicher Assistent, der sich in überfordernden Situationen wie eine schützende Blase um einen legt. Wir recherchierten dazu Borderline, Schizophrenie und die narzisstische Persönlichkeitsstörung. Alle drei abzudecken wäre nicht seriös gewesen, dafür sind sie zu verschieden. Borderline bot das größte Potenzial für eine Unterstützung, die wirklich hilft.",
        en: "It started with an open idea: a personal assistant that wraps itself around you like a protective bubble in overwhelming situations. We researched borderline, schizophrenia and narcissistic personality disorder. Covering all three would not have been credible, they are too different. Borderline offered the greatest potential for support that really helps.",
      },
      {
        de: "Weil das Thema so sensibel ist, sprachen wir mit einer Psychotherapeutin, einer ambulanten Familienhilfe, einer Diplom-Psychologin und einer Pflegefachkraft aus der Psychiatrie. Den Krankheitsverlauf zeichneten wir einmal aus Sicht der Betroffenen und einmal aus Sicht der Angehörigen nach. Dabei zeigte sich: Das Umfeld wird kaum einbezogen, viele Betroffene haben eine Vertrauensperson, der sie alles erzählen, und nach außen wollen sie ihr Leiden oft verbergen. Auf dem Markt fanden wir Apps zum Tracken und zum Lernen von Skills, aber keine Anwendung zur Reflexion.",
        en: "Because the topic is so sensitive, we spoke to a psychotherapist, an outpatient family support worker, a psychologist and a psychiatric nurse. We traced the course of the illness once from the perspective of those affected and once from that of their relatives. What we saw: the people around them are hardly involved, many affected people have one trusted person they tell everything, and towards the outside world they often want to hide their suffering. On the market we found apps for tracking and for learning skills, but nothing for reflection.",
      },
    ],
  },
  questionAfter: "zukunft",
  questionParent: "zukunft",
  chapters: [
    {
      id: "zukunft",
      nav: { de: "Zukunftsszenario", en: "Future scenario" },
      title: { de: "Was wäre, wenn KI die Therapie begleiten könnte?", en: "What if AI could accompany therapy?" },
      text: [
        {
          de: "In unserer Recherche stießen wir auf erste Ansätze, in denen KI Stimmungen vorhersagt, Sprache analysiert oder als Gesprächspartner dient. Daraus entstand unser Zukunftsszenario: KI wird so weit sein, dass sie mit Trainingsdaten aus dem therapeutischen Kontext Menschen zwischen den Sitzungen begleiten kann. Sie kennt die Erkrankung, ist jederzeit ansprechbar und hilft, erlebte Situationen einzuordnen.",
          en: "In our research we came across early approaches in which AI predicts moods, analyses speech or acts as a conversation partner. This led to our future scenario: AI will be advanced enough that, with training data from a therapeutic context, it can accompany people between sessions. It knows the illness, is always available and helps to make sense of what happened.",
        },
        {
          de: "Die Interviews setzten dafür eine klare Grenze. Die persönliche Betreuung durch Therapeut:innen bleibt zentral. Eine KI soll unterstützen und nicht therapieren. Bubble ist deshalb so gedacht, dass alles, was im Alltag entsteht, in die Therapie zurückfließt.",
          en: "The interviews set a clear limit for this. Personal care by therapists remains central. An AI should support, not provide therapy. That is why Bubble is designed so that everything that comes up in everyday life flows back into therapy.",
        },
      ],
    },
    {
      id: "bubble",
      nav: { de: "Bubble", en: "Bubble" },
      title: { de: "Drei Geräte und eine Stimme, die zuhört", en: "Three devices and a voice that listens" },
      text: [
        {
          de: "Bubble besteht aus einer Smartwatch, einer App und einem Therapiemodus auf dem Tablet. Die Uhr erkennt kritische Momente im Alltag, die App hilft abends, sie zu verstehen, und in der Therapie werden sie gemeinsam besprochen. Im Mittelpunkt steht die KI Bubble. Sie führt durch die Reflexion, bezieht sich auf gemessene Werte und Momente und geht auf die Antworten ein. Ob man mit ihr spricht oder schreibt, entscheidet man selbst.",
          en: "Bubble consists of a smartwatch, an app and a therapy mode on the tablet. The watch recognises critical moments in everyday life, the app helps to understand them in the evening, and in therapy they are discussed together. At the centre is the AI Bubble. It guides through the reflection, refers to measured values and moments and responds to the answers. Whether you talk or write to it is up to you.",
        },
        {
          de: "Gestaltet ist Bubble für Menschen mit diagnostizierter Borderline-Persönlichkeitsstörung, die bereits in Therapie sind. Unsere Persona Leyla ist 22, geht zur Schule und ist seit einem Jahr in ambulanter Therapie. Anspannung bemerkt sie erst spät, Skills wie Atemübungen wendet sie nicht immer rechtzeitig an, und regelmäßig über ihren Tag nachzudenken fällt ihr schwer. Sie wünscht sich ein Werkzeug, das diskret ist und sie nicht stigmatisiert.",
          en: "Bubble is designed for people with a diagnosed borderline personality disorder who are already in therapy. Our persona Leyla is 22, goes to school and has been in outpatient therapy for a year. She notices tension late, does not always use skills such as breathing exercises in time, and finds it hard to reflect on her day regularly. She wants a tool that is discreet and does not stigmatise her.",
        },
      ],
      images: [
        {
          src: "/img/bubble/cover.webp",
          w: 2000,
          h: 1268,
          alt: {
            de: "Bubble auf Tablet, Smartphone und Smartwatch",
            en: "Bubble on tablet, smartphone and smartwatch",
          },
        },
        {
          src: "/img/bubble/bubble-styleguide.webp",
          w: 1220,
          h: 400,
          alt: {
            de: "Die Figur Bubble als Logo, als sprechende Bubble in der Reflexion und in Rot für kritische Momente",
            en: "The Bubble character as logo, as speaking Bubble in the reflection and in red for critical moments",
          },
        },
      ],
    },
    {
      id: "smartwatch",
      sub: true,
      nav: { de: "Smartwatch", en: "Smartwatch" },
      title: { de: "Kritische Momente früh erkennen", en: "Recognising critical moments early" },
      text: [
        {
          de: "Die Smartwatch misst Herzfrequenz, Stresslevel, Körpertemperatur und Hautleitwert. Steigen die Werte, vibriert sie und fragt, wie es einem geht. Weil es vielen Betroffenen wichtig ist, dass das Umfeld nichts mitbekommt, lässt sich ein Nicht-stören-Modus einschalten. Auf Wunsch geht dabei eine kurze Nachricht an eine hinterlegte Vertrauensperson, etwa an die Lehrerin, dass man gerade nicht angesprochen werden möchte.",
          en: "The smartwatch measures heart rate, stress level, body temperature and skin conductance. When the values rise, it vibrates and asks how you are. Because many affected people do not want those around them to notice, a do-not-disturb mode can be switched on. If desired, a short message goes to a stored trusted person, such as the teacher, saying that you would rather not be spoken to right now.",
        },
        {
          de: "Danach erinnert die Uhr daran, den eigenen Skill anzuwenden, und zeigt die aktuellen Werte. Wie sie sich über den Tag entwickeln, sieht man in der App.",
          en: "The watch then reminds you to use your skill and shows the current values. How they develop over the day can be seen in the app.",
        },
      ],
      images: [
        {
          src: "/img/bubble/smartwatch.webp",
          w: 2000,
          h: 1789,
          alt: {
            de: "Drei Smartwatch-Screens: kritischer Moment erkannt, Nicht stören aktiviert, Umfeld informieren",
            en: "Three smartwatch screens: critical moment detected, do not disturb activated, inform someone",
          },
        },
      ],
    },
    {
      id: "reflexion",
      sub: true,
      nav: { de: "Reflexion", en: "Reflection" },
      title: { de: "Den Tag gemeinsam mit Bubble einordnen", en: "Making sense of the day with Bubble" },
      text: [
        {
          de: "Abends erinnert die Uhr an die Reflexion. In der App fragt Bubble zuerst, wie man sich fühlt, und zeigt dann die kritischen Momente des Tages mit Uhrzeit und Anlass, etwa ein Gespräch mit einer Freundin. Wer möchte, kann sich einen Moment noch einmal anhören. Damit die Inhalte anonym bleiben, gibt Bubble Gespräche mit einer KI-Stimme wieder.",
          en: "In the evening the watch reminds you of the reflection. In the app Bubble first asks how you feel and then shows the critical moments of the day with time and occasion, such as a conversation with a friend. If you want, you can listen to a moment again. To keep the content anonymous, Bubble plays conversations back in an AI voice.",
        },
        {
          de: "Bubble fragt nach, was schwierig war, was geholfen hätte und ob der eingesetzte Skill gewirkt hat. Am Ende entsteht ein Eintrag im Reflexions-Journal mit Zusammenfassung, Werten und angewendeten Skills. Über die Zeit werden so Muster sichtbar, die auch bei der Auswahl passender Skills helfen.",
          en: "Bubble asks what was difficult, what would have helped and whether the skill you used worked. At the end, an entry is created in the reflection journal with a summary, values and the skills used. Over time this makes patterns visible that also help in choosing suitable skills.",
        },
      ],
      images: [
        {
          src: "/img/bubble/app.webp",
          w: 1256,
          h: 884,
          alt: {
            de: "Zwei Screens der App: Bubble startet die Reflexion und zeigt die kritischen Momente des Tages",
            en: "Two app screens: Bubble starts the reflection and shows the critical moments of the day",
          },
        },
      ],
    },
    {
      id: "therapie",
      sub: true,
      nav: { de: "Therapiemodus", en: "Therapy mode" },
      title: { de: "Teilen, was man teilen möchte", en: "Sharing what you want to share" },
      text: [
        {
          de: "Zur Sitzung aktivieren Nutzer:innen in der App den Therapiemodus und legen selbst fest, welche Daten und Momente sie freigeben. Therapeut:innen sehen auf dem Tablet eine Übersicht seit der letzten Sitzung: kritische Momente, Stimmung, Werte und angewendete Skills. Die Ansicht lässt sich auf ein Whiteboard oder einen Beamer spiegeln, damit das Gespräch nicht unterbrochen wird. Nach der Sitzung wird der Modus deaktiviert, und die Daten sind wieder nur für die Nutzer:innen sichtbar.",
          en: "For the session, users activate therapy mode in the app and decide for themselves which data and moments they share. Therapists see an overview since the last session on the tablet: critical moments, mood, values and skills used. The view can be mirrored onto a whiteboard or projector so the conversation is not interrupted. After the session the mode is deactivated, and the data is visible only to the users again.",
        },
      ],
      images: [
        {
          src: "/img/bubble/tablet.webp",
          w: 1183,
          h: 927,
          alt: {
            de: "Therapiemodus auf dem Tablet mit Übersicht seit der letzten Sitzung",
            en: "Therapy mode on the tablet with an overview since the last session",
          },
        },
      ],
    },
    {
      id: "entwicklung",
      nav: { de: "Entwicklung", en: "Development" },
      title: { de: "Von der schützenden Blase zur Uhr am Handgelenk", en: "From a protective bubble to a watch on the wrist" },
      text: [
        {
          de: "Unser erstes Konzept nahm die Blase wörtlich. Mit Augmented oder Virtual Reality und Noise-Cancelling-Kopfhörern sollte man sich in überfordernden Situationen abschirmen können, darin Atemübungen machen, und Sensoren sollten Biofeedback liefern. In den Skizzen tauchten außerdem Ringe, Ohrringe und schwebende Bubbles im Therapieraum auf.",
          en: "Our first concept took the bubble literally. Using augmented or virtual reality and noise-cancelling headphones, you would be able to shield yourself in overwhelming situations, do breathing exercises inside, and sensors would provide biofeedback. Our sketches also featured rings, earrings and floating bubbles in the therapy room.",
        },
        {
          de: "In den Besprechungen merkten wir, dass wir zu sehr an diesem Bild festhielten. Vieles ließ sich einfacher und alltagstauglicher lösen. So kamen wir zur Kombination aus Smartwatch und App, ergänzt um eine Tablet-Ansicht für die Therapie. Die Blase blieb als Figur erhalten: Bubble wurde zur KI, die durch die Reflexion führt.",
          en: "In our discussions we realised we were holding on to this image too much. Much of it could be solved more simply and in a way that fits everyday life. This brought us to the combination of smartwatch and app, plus a tablet view for therapy. The bubble survived as a character: Bubble became the AI that guides through the reflection.",
        },
        {
          de: "Mit Userflow und Informationsarchitektur legten wir fest, wie Uhr, App und Therapie ineinandergreifen. Ein Storyboard erzählt einen Tag in Leylas Leben, vom kritischen Moment auf dem Pausenhof bis zur Reflexion am Abend. Daraus entstanden das Skript für den Film und die Liste der Screens, die wir in Figma gestalten mussten.",
          en: "With a user flow and information architecture we defined how watch, app and therapy interlock. A storyboard tells a day in Leyla's life, from a critical moment in the schoolyard to the reflection in the evening. This became the script for the film and the list of screens we had to design in Figma.",
        },
      ],
      images: [
        {
          src: "/img/bubble/sketches-ideas.webp",
          w: 674,
          h: 473,
          alt: {
            de: "Skizzen zu vier Ideen: Ring mit App, Alltagshelfer mit Hologramm, Smartwatch mit Nachricht an die Lehrerin, KI als Bubble",
            en: "Sketches of four ideas: ring with app, everyday helper with hologram, smartwatch messaging the teacher, AI as a bubble",
          },
        },
        {
          src: "/img/bubble/storyboard.webp",
          w: 1220,
          h: 865,
          alt: {
            de: "Storyboard in sechs Bildern vom kritischen Moment in der Schule bis zur Reflexion am Abend",
            en: "Storyboard in six frames from the critical moment at school to the reflection in the evening",
          },
        },
      ],
    },
    {
      id: "iteration",
      nav: { de: "Iteration", en: "Iteration" },
      title: { de: "Was sich auf dem Weg zum Prototyp verändert hat", en: "What changed on the way to the prototype" },
      text: [
        {
          de: "Im Feedback zum Storyboard stellte sich die Frage, ob schwebende Bubbles im Therapieraum wirklich nötig sind. Wir verwarfen sie zugunsten eines Therapiemodus, der sich auf ein Whiteboard spiegeln lässt. Auch dort gingen wir weg vom Durchklicken einzelner Punkte hin zu einer Übersicht wie bei einem Dashboard, damit alles Wichtige auf einen Blick sichtbar ist.",
          en: "Feedback on the storyboard raised the question of whether floating bubbles in the therapy room were really necessary. We dropped them in favour of a therapy mode that can be mirrored onto a whiteboard. There, too, we moved away from clicking through individual points towards a dashboard-like overview, so that everything important is visible at a glance.",
        },
        {
          de: "Am schwierigsten waren in den Wireframes die kritischen Momente. Als Bubbles hätten sie mit der Figur Bubble konkurriert, deshalb wurden es Kreise, die sich in Größe und Farbe unterscheiden. Die Messwerte waren anfangs zu unterschiedlich dargestellt und wurden nicht verstanden. Auf der Smartwatch ersetzten wir Diagramme durch einzelne Werte, damit sie auf dem kleinen Display lesbar bleiben.",
          en: "The hardest part of the wireframes was the critical moments. As bubbles they would have competed with the Bubble character, so they became circles that differ in size and colour. At first the measurements were displayed too inconsistently and were not understood. On the smartwatch we replaced charts with single values so they stay readable on the small display.",
        },
        {
          de: "Ein Styleguide hält Uhr, App und Tablet zusammen. Lilatöne stehen für Ruhe und Vertrauen, ein helles Grün für die Therapie, und kritische Momente sind rot, ohne alarmierend zu wirken. Zum Schluss bauten wir einen Klickdummy und drehten und schnitten den Film selbst.",
          en: "A style guide holds watch, app and tablet together. Shades of purple stand for calm and trust, a light green for therapy, and critical moments are red without feeling alarming. Finally we built a click dummy and shot and edited the film ourselves.",
        },
      ],
      images: [
        {
          src: "/img/bubble/wireframes.webp",
          w: 1030,
          h: 1015,
          alt: {
            de: "Wireframes der App mit Kalender, Messwerten, Reflexion und kritischen Momenten als Kreise",
            en: "App wireframes with calendar, measurements, reflection and critical moments as circles",
          },
        },
        {
          src: "/img/bubble/watch-drafts.webp",
          w: 785,
          h: 960,
          alt: {
            de: "Entwürfe der Smartwatch im Darkmode mit Kontaktauswahl, Skill-Erinnerung und Messwerten",
            en: "Smartwatch drafts in dark mode with contact selection, skill reminder and measurements",
          },
        },
      ],
    },
  ],
  seoDescription: {
    de: "Bubble unterstützt Menschen mit Borderline im Alltag: Smartwatch, App und Therapiemodus für KI-gestützte Reflexion. Research, Konzept und Screen Design.",
    en: "Bubble supports people with borderline in everyday life: smartwatch, app and therapy mode for AI-supported reflection. Research, concept and screen design.",
  },
};

export default project;
