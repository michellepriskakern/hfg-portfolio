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
  videoPoster: "/img/bubble/poster.webp",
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
          de: "Bubble besteht aus einer Smartwatch, einer App und einem Therapiemodus auf dem Tablet. Die Uhr erkennt kritische Momente im Alltag, die App hilft abends, sie zu verstehen, und in der Therapie werden sie gemeinsam besprochen. Im Mittelpunkt steht die KI Bubble. Sie führt durch die Reflexion, bezieht sich auf gemessene Werte und Momente und geht auf die Antworten ein. Als Logo ist sie blau, wenn sie spricht, legt sich ein Ring um sie, und bei kritischen Momenten wird sie rot.",
          en: "Bubble consists of a smartwatch, an app and a therapy mode on the tablet. The watch recognises critical moments in everyday life, the app helps to understand them in the evening, and in therapy they are discussed together. At the centre is the AI Bubble. It guides through the reflection, refers to measured values and moments and responds to the answers. As a logo it is blue, when it speaks a ring forms around it, and for critical moments it turns red.",
        },
        {
          de: "Gestaltet ist Bubble für Menschen mit diagnostizierter Borderline-Persönlichkeitsstörung, die bereits in Therapie sind. Unsere Persona Leyla ist 22, geht zur Schule und ist seit einem Jahr in ambulanter Therapie. Anspannung bemerkt sie erst spät, Skills wie Atemübungen wendet sie nicht immer rechtzeitig an, und regelmäßig über ihren Tag nachzudenken fällt ihr schwer. Sie wünscht sich ein Werkzeug, das diskret ist und sie nicht stigmatisiert. Jede Funktion von Bubble antwortet auf eine Erkenntnis aus unserer Recherche.",
          en: "Bubble is designed for people with a diagnosed borderline personality disorder who are already in therapy. Our persona Leyla is 22, goes to school and has been in outpatient therapy for a year. She notices tension late, does not always use skills such as breathing exercises in time, and finds it hard to reflect on her day regularly. She wants a tool that is discreet and does not stigmatise her. Every feature of Bubble responds to an insight from our research.",
        },
      ],
      images: [
        {
          src: "/img/bubble/devices.webp",
          w: 1600,
          h: 1600,
          alt: {
            de: "Bubble auf Tablet, Smartphone und Smartwatch",
            en: "Bubble on tablet, smartphone and smartwatch",
          },
        },
        {
          src: "/img/bubble/bubble-loop.webp",
          video: "/img/bubble/bubble-loop.mp4",
          w: 1600,
          h: 900,
          alt: {
            de: "Animation: Die Bubble bewegt sich weich wie eine Seifenblase",
            en: "Animation: the Bubble moves softly like a soap bubble",
          },
        },
        {
          src: "/img/bubble/bubble-states.webp",
          w: 2000,
          h: 633,
          alt: {
            de: "Drei Zustände der Bubble: Logo, sprechende Bubble in der Reflexion und rote Bubble für kritische Momente",
            en: "Three states of the Bubble: logo, speaking Bubble in the reflection and red Bubble for critical moments",
          },
        },
      ],
    },
    {
      id: "umfeld",
      sub: true,
      nav: { de: "Umfeld", en: "The people around" },
      title: { de: "Diskret bleiben und trotzdem Hilfe holen", en: "Staying discreet and still getting help" },
      text: [
        {
          de: "Vielen Betroffenen ist wichtig, dass ihr Umfeld nichts von ihrem Leiden mitbekommt, gerade in Schule oder Beruf. Gleichzeitig kann eine Vertrauensperson kritische Momente entschärfen. Die Smartwatch verbindet beides. Sie misst Herzfrequenz, Stresslevel, Körpertemperatur und Hautleitwert und erkennt, wenn sich ein kritischer Moment anbahnt.",
          en: "Many affected people do not want those around them to notice their suffering, especially at school or work. At the same time, a trusted person can defuse critical moments. The smartwatch combines both. It measures heart rate, stress level, body temperature and skin conductance and recognises when a critical moment is building up.",
        },
        {
          de: "Dann fragt sie, ob der Nicht-stören-Modus aktiviert werden soll. Mit einem Tippen geht eine kurze Nachricht an eine Person, die vorher in der App hinterlegt wurde. Im Unterricht erfährt so die Lehrerin, dass Leyla gerade nicht angesprochen werden möchte, ohne dass die Klasse etwas davon merkt.",
          en: "It then asks whether do-not-disturb mode should be switched on. With a tap, a short message goes to a person stored in the app beforehand. In class, the teacher learns that Leyla would rather not be spoken to right now, without the rest of the class noticing.",
        },
      ],
      images: [
        {
          src: "/img/bubble/classroom-watch.webp",
          w: 1730,
          h: 972,
          alt: {
            de: "Leyla im Unterricht, daneben die Smartwatch mit der Frage, ob der Nicht-stören-Modus eingeschaltet werden soll",
            en: "Leyla in class, next to her the smartwatch asking whether to switch on do-not-disturb mode",
          },
        },
        {
          src: "/img/bubble/classroom-teacher.webp",
          w: 2000,
          h: 1125,
          alt: {
            de: "Klassenzimmer mit Hinweis an die Lehrerin: Leyla kann gerade nicht angesprochen werden",
            en: "Classroom with a notice to the teacher: Leyla cannot be spoken to right now",
          },
        },
        {
          src: "/img/bubble/watch-screens.webp",
          w: 2000,
          h: 1333,
          alt: {
            de: "Drei Smartwatch-Screens: kritischer Moment erkannt, Nicht stören aktiviert, Umfeld informieren",
            en: "Three smartwatch screens: critical moment detected, do not disturb activated, inform someone",
          },
        },
      ],
    },
    {
      id: "skills",
      sub: true,
      nav: { de: "Skills", en: "Skills" },
      title: { de: "Den Druck umleiten, bevor er überhandnimmt", en: "Redirecting the pressure before it takes over" },
      text: [
        {
          de: "Innerer Druck ist bei Borderline häufig und kann bis zur Selbstverletzung führen. Skills helfen, diesen Drang umzuleiten, etwa eine Atemübung oder ein Massageball. In der akuten Situation fallen sie einem aber oft nicht rechtzeitig ein.",
          en: "Inner pressure is common with borderline and can lead to self-harm. Skills help to redirect this urge, for example a breathing exercise or a massage ball. In an acute situation, however, they often do not come to mind in time.",
        },
        {
          de: "Deshalb erinnert die Smartwatch im kritischen Moment an den eigenen Skill. Abends fragt Bubble in der Reflexion nach, ob er geholfen hat und wie er sich angefühlt hat. Weil Bubble sieht, wie schnell die Werte danach gesunken sind, lässt sich die Wirkung einschätzen. Mit diesen Daten lassen sich in der Therapie passende Skills auswählen.",
          en: "That is why the smartwatch reminds you of your own skill in the critical moment. In the evening, Bubble asks in the reflection whether it helped and how it felt. Because Bubble sees how quickly the values dropped afterwards, the effect can be assessed. This data helps to choose suitable skills in therapy.",
        },
      ],
      images: [
        {
          src: "/img/bubble/skills.webp",
          w: 2000,
          h: 1527,
          alt: {
            de: "Smartwatch erinnert an den Skill, in der App fragt Bubble, ob ein Skill beim Beruhigen geholfen hat",
            en: "Smartwatch reminding of the skill, in the app Bubble asks whether a skill helped to calm down",
          },
        },
      ],
    },
    {
      id: "vertrauen",
      sub: true,
      nav: { de: "Bewusstsein & Vertrauen", en: "Awareness & trust" },
      title: { de: "Den eigenen Körper verstehen und jemanden zum Reden haben", en: "Understanding your body and having someone to talk to" },
      text: [
        {
          de: "Wer die eigene Erkrankung besser versteht, kommt im Alltag besser mit ihr zurecht. Deshalb setzt Bubble bei biometrischen Daten an. Die App zeigt, wie der Körper in kritischen Momenten reagiert, und macht Anspannung sichtbar, die Leyla sonst erst spät bemerkt.",
          en: "Understanding your own illness makes it easier to cope with it in everyday life. That is why Bubble starts with biometric data. The app shows how the body reacts in critical moments and makes tension visible that Leyla would otherwise notice only late.",
        },
        {
          de: "Viele Betroffene haben eine Vertrauensperson, der sie alles erzählen. Bubble soll diese Rolle unterstützen: Sie ist jederzeit ansprechbar und kennt die Erkrankung. Abends fragt Bubble, wie es einem geht, zeigt die kritischen Momente des Tages und spielt sie auf Wunsch noch einmal ab, mit einer KI-Stimme, damit die Inhalte anonym bleiben. Ob man spricht oder schreibt, entscheidet man selbst. Am Ende entsteht ein Eintrag im Reflexions-Journal.",
          en: "Many affected people have one trusted person they tell everything. Bubble is meant to support this role: it is always available and knows the illness. In the evening Bubble asks how you are, shows the critical moments of the day and plays them back if you want, in an AI voice so the content stays anonymous. Whether you talk or write is up to you. At the end, an entry is created in the reflection journal.",
        },
      ],
      images: [
        {
          src: "/img/bubble/values.webp",
          w: 2000,
          h: 1527,
          alt: {
            de: "App mit den aktuellen Werten und drei kritischen Momenten, daneben die Smartwatch mit dem Hautleitwert",
            en: "App with current values and three critical moments, next to it the smartwatch showing skin conductance",
          },
        },
        {
          src: "/img/bubble/reflection-phone.webp",
          video: "/img/bubble/reflection-phone.mp4",
          w: 1600,
          h: 900,
          alt: {
            de: "Bildschirmaufnahme der App: Kalender, Reflexions-Journal und die Frage, wie man sich heute fühlt",
            en: "Screen recording of the app: calendar, reflection journal and the question how you feel today",
          },
        },
        {
          src: "/img/bubble/reflection.webp",
          w: 2000,
          h: 1527,
          alt: {
            de: "Bubble startet die Reflexion und zeigt die kritischen Momente des Tages",
            en: "Bubble starts the reflection and shows the critical moments of the day",
          },
        },
        {
          src: "/img/bubble/mood-evening.webp",
          w: 2000,
          h: 1121,
          alt: {
            de: "Abends im Dunkeln: Leyla startet auf dem Smartphone die Reflexion mit Bubble",
            en: "In the dark in the evening: Leyla starts the reflection with Bubble on her smartphone",
          },
        },
      ],
    },
    {
      id: "therapie",
      sub: true,
      nav: { de: "Therapie & Verlauf", en: "Therapy & progress" },
      title: { de: "Den Verlauf gemeinsam im Blick behalten", en: "Keeping an eye on progress together" },
      text: [
        {
          de: "Borderline verläuft bei jedem Menschen anders, und die wirksamste Behandlung ist die Therapie. Bubble ist deshalb so gebaut, dass sich alles, was im Alltag entsteht, in den therapeutischen Prozess einfügt.",
          en: "Borderline progresses differently in every person, and the most effective treatment is therapy. That is why Bubble is built so that everything that comes up in everyday life fits into the therapeutic process.",
        },
        {
          de: "Zur Sitzung aktivieren Nutzer:innen in der App den Therapiemodus und legen selbst fest, welche Daten und Momente sie freigeben. Therapeut:innen sehen auf dem Tablet eine Übersicht seit der letzten Sitzung: reflektierte und unreflektierte kritische Momente, Stimmung, angewendete Skills und Werte. Die Ansicht lässt sich auf ein Whiteboard oder einen Beamer spiegeln, damit das Gespräch nicht unterbrochen wird. Nach der Sitzung wird der Modus deaktiviert, und die Daten sind wieder nur für die Nutzer:innen sichtbar.",
          en: "For the session, users activate therapy mode in the app and decide for themselves which data and moments they share. Therapists see an overview since the last session on the tablet: reflected and unreflected critical moments, mood, skills used and values. The view can be mirrored onto a whiteboard or projector so the conversation is not interrupted. After the session the mode is deactivated, and the data is visible only to the users again.",
        },
      ],
      images: [
        {
          src: "/img/bubble/therapy-tablet.webp",
          video: "/img/bubble/therapy-tablet.mp4",
          w: 1600,
          h: 900,
          alt: {
            de: "Bildschirmaufnahme des Therapiemodus auf dem Tablet: Auswahl der Person und Übersicht seit der letzten Sitzung",
            en: "Screen recording of therapy mode on the tablet: choosing the person and the overview since the last session",
          },
        },
        {
          src: "/img/bubble/therapy-session.webp",
          w: 2000,
          h: 1123,
          alt: {
            de: "Therapiesitzung: Die Übersicht ist an die Wand projiziert, Leyla und die Therapeutin sprechen darüber",
            en: "Therapy session: the overview is projected on the wall while Leyla and the therapist talk about it",
          },
        },
        {
          src: "/img/bubble/therapy-phone.webp",
          w: 2000,
          h: 1128,
          alt: {
            de: "Leyla aktiviert in der App den Therapiemodus",
            en: "Leyla activates therapy mode in the app",
          },
        },
        {
          src: "/img/bubble/therapy-dashboard.webp",
          w: 2000,
          h: 1125,
          alt: {
            de: "Therapiemodus auf dem Tablet mit kritischen Momenten, Mood Tracker, angewendeten Skills und Werten",
            en: "Therapy mode on the tablet with critical moments, mood tracker, skills used and values",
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
          src: "/img/bubble/therapy-process.webp",
          w: 2000,
          h: 1333,
          alt: {
            de: "Therapieansicht auf dem Tablet: früher Entwurf mit Übersicht und finaler Therapiemodus",
            en: "Therapy view on the tablet: early draft with overview and final therapy mode",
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
