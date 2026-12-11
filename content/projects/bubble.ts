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
    { de: "Experteninterviews", en: "Expert interviews" },
    { de: "Konzept", en: "Concept" },
    { de: "UX/UI Design", en: "UX/UI design" },
    { de: "Wireframes", en: "Wireframes" },
    { de: "Prototyping", en: "Prototyping" },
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
        de: "Bubble unterstützt Menschen mit Borderline dabei, kritische Momente im Alltag früher zu bemerken und besser zu verstehen. Dafür greifen eine Smartwatch, eine App mit einer KI als Gesprächspartnerin und ein Therapiemodus ineinander.",
        en: "Bubble helps people with borderline notice critical moments in everyday life earlier and understand them better. A smartwatch, an app with an AI as a conversation partner and a therapy mode work together to do this.",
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
          de: "Die Interviews setzten dafür eine klare Grenze. Die persönliche Betreuung durch Therapeut:innen bleibt zentral. Eine KI soll unterstützen und nicht therapieren.",
          en: "The interviews set a clear limit for this. Personal care by therapists remains central. An AI should support, not provide therapy.",
        },
      ],
    },
    {
      id: "bubble",
      nav: { de: "Bubble", en: "Bubble" },
      title: { de: "Drei Geräte und eine Stimme, die zuhört", en: "Three devices and a voice that listens" },
      text: [
        {
          de: "Bubble begleitet durch den ganzen Tag. Die Smartwatch bemerkt, wenn die Anspannung steigt, und hilft im Moment selbst. Abends ordnet man in der App gemeinsam mit der KI ein, was passiert ist, und in der nächsten Therapiesitzung wird es besprochen. Jede Funktion antwortet dabei auf eine Erkenntnis aus unserer Recherche.",
          en: "Bubble accompanies you through the whole day. The smartwatch notices when tension rises and helps in the moment itself. In the evening you make sense of what happened together with the AI in the app, and it is discussed in the next therapy session. Every feature responds to an insight from our research.",
        },
        {
          de: "Gestaltet ist Bubble für Menschen mit diagnostizierter Borderline-Persönlichkeitsstörung, die bereits in Therapie sind. Unsere Persona Leyla ist 22, geht zur Schule und ist seit einem Jahr in ambulanter Therapie. Anspannung bemerkt sie erst spät, Skills wie Atemübungen wendet sie nicht immer rechtzeitig an, und regelmäßig über ihren Tag nachzudenken fällt ihr schwer. Sie wünscht sich ein Werkzeug, das diskret ist und sie nicht stigmatisiert.",
          en: "Bubble is designed for people with a diagnosed borderline personality disorder who are already in therapy. Our persona Leyla is 22, goes to school and has been in outpatient therapy for a year. She notices tension late, does not always use skills such as breathing exercises in time, and finds it hard to reflect on her day regularly. She wants a tool that is discreet and does not stigmatise her.",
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
      ],
    },
    {
      id: "ki",
      sub: true,
      nav: { de: "KI & Technik", en: "AI & technology" },
      title: { de: "Wie die KI arbeitet und wo ihre Grenzen liegen", en: "How the AI works and where its limits are" },
      text: [
        {
          de: "Die KI ist der Kern von Bubble. Sie wertet laufend aus, was die Smartwatch misst: Herzfrequenz, Stresslevel, Körpertemperatur und Hautleitwert. Technisch stellen wir uns dafür ein neuronales Netz vor, das Muster in den biometrischen Daten erkennt und sich durch maschinelles Lernen auf die einzelne Person einstellt. Erst wenn es eine kritische Veränderung erkennt, schaltet sich Bubble ein und zeichnet die Gespräche in dieser Situation auf. Die Stimmen der Gesprächspartner:innen ersetzt sie dabei durch ihre eigene KI-Stimme, damit deren Privatsphäre geschützt bleibt.",
          en: "The AI is the core of Bubble. It continuously evaluates what the smartwatch measures: heart rate, stress level, body temperature and skin conductance. Technically we imagine a neural network that recognises patterns in the biometric data and adapts to the individual person through machine learning. Only when it detects a critical change does Bubble switch on and record the conversations in that situation. It replaces the voices of the other people with its own AI voice to protect their privacy.",
        },
        {
          de: "Aus den Aufnahmen analysiert die KI, was den kritischen Moment ausgelöst hat, und erkennt emotionale Zustände an Sprachmustern. In der Reflexion wird sie zum virtuellen Helfer, der sich an der Dialektischen Verhaltenstherapie (DBT) orientiert, Übungen begleitet und Techniken zur Stabilisierung vorschlagen kann. Weil sie mit der Zeit sieht, welche Übungen und Skills wirken, kann sie helfen, die Behandlung zu personalisieren. Erkennt sie in den Biosignalen Hinweise auf eine akute Krise, kann sie Angehörige oder Therapeut:innen alarmieren.",
          en: "From the recordings, the AI analyses what triggered the critical moment and recognises emotional states from speech patterns. In the reflection it becomes a virtual helper that is based on dialectical behaviour therapy (DBT), guides exercises and can suggest stabilisation techniques. Because over time it sees which exercises and skills work, it can help to personalise treatment. If it detects signs of an acute crisis in the biosignals, it can alert relatives or therapists.",
        },
        {
          de: "Uns ist bewusst, dass das kritische Punkte sind. Aufnahmen im Alltag sind mit dem heutigen Datenschutz kaum vereinbar. Unser Konzept geht davon aus, dass es für Menschen mit Borderline, die ein solches System wirklich brauchen, Ausnahmen geben kann. Wir halten den Mehrwert für Betroffene für größer als das Risiko, aber nur unter strengen Regeln: Bubble hört nicht dauerhaft mit, sondern nur, wenn sich die Werte kritisch verändern, und die Aufnahmen dienen allein der Reflexion. Dazu kommen zwei weitere Risiken. Betroffene dürfen nicht so abhängig von der KI werden, dass sie professionelle Hilfe meiden, und KI-Systeme können Gefühle oder Verhaltensmuster falsch deuten. Deshalb ersetzt Bubble keine Therapeut:innen, und was die KI auswertet, wird in der Sitzung gemeinsam eingeordnet.",
          en: "We are aware that these are critical points. Recordings in everyday life are hardly compatible with today's data protection. Our concept assumes that there could be exceptions for people with borderline who really need such a system. We believe the benefit for those affected outweighs the risk, but only under strict rules: Bubble does not listen all the time, only when the values change critically, and the recordings serve the reflection alone. Two further risks come on top. Affected people must not become so dependent on the AI that they avoid professional help, and AI systems can misinterpret feelings or behaviour patterns. That is why Bubble does not replace therapists, and what the AI evaluates is put into context together in the session.",
        },
        {
          de: "Damit man Bubble als Gegenüber erkennt, hat sie eine eigene Gestalt mit drei Zuständen: ein ruhiges blaues Logo, ein Ring, wenn sie spricht, und Rot, wenn es um einen kritischen Moment geht.",
          en: "So that Bubble can be recognised as a counterpart, it has its own shape with three states: a calm blue logo, a ring when it speaks and red when a critical moment is concerned.",
        },
      ],
      images: [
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
          de: "In den Interviews erfuhren wir, dass sich Betroffene heute teils mit einfachen Hilfsmitteln behelfen, etwa einem Würfel auf dem Tisch im Klassenzimmer, den sie umdrehen, wenn sie nicht angesprochen werden wollen. Das bleibt nicht unbemerkt, und vielen ist es unangenehm.",
          en: "In the interviews we learned that affected people today sometimes rely on simple aids, such as a die on the desk in the classroom that they turn over when they do not want to be spoken to. This does not go unnoticed, and many find it uncomfortable.",
        },
        {
          de: "Bubble löst das digital. Erkennt die Smartwatch einen kritischen Moment, fragt sie, ob der Nicht-stören-Modus eingeschaltet werden soll. Die Uhr ist mit den Geräten der Lehrkraft verbunden, und nur sie bekommt eine kurze Benachrichtigung. Sie weiß dann, dass sie Leyla gerade nicht drannehmen sollte, und die Klasse bekommt davon nichts mit.",
          en: "Bubble solves this digitally. When the smartwatch detects a critical moment, it asks whether do-not-disturb mode should be switched on. The watch is connected to the teacher's devices, and only the teacher receives a short notification. They then know not to call on Leyla right now, and the class notices nothing.",
        },
        {
          de: "Unabhängig davon kann Leyla mit einem Klick ihre Bezugsperson informieren. Sie wird vorher in der App festgelegt und erfährt, dass es Leyla gerade nicht gut geht, ohne dass Leyla anrufen oder etwas erklären muss. Die Bezugsperson kann sich dann melden, anrufen, schreiben oder vorbeikommen.",
          en: "Independently of this, Leyla can inform her trusted person with one click. They are set in the app beforehand and learn that Leyla is not doing well right now, without Leyla having to call or explain anything. The trusted person can then get in touch, call, write or come by.",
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
            de: "Klassenzimmer mit Benachrichtigung an die Lehrkraft: Leyla kann gerade nicht angesprochen werden",
            en: "Classroom with a notification to the teacher: Leyla cannot be spoken to right now",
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
          de: "Innerer Druck ist bei Borderline häufig und kann bis zur Selbstverletzung führen. Skills helfen, diesen Drang umzuleiten, etwa eine Atemübung oder ein Massageball.",
          en: "Inner pressure is common with borderline and can lead to self-harm. Skills help to redirect this urge, for example a breathing exercise or a massage ball.",
        },
        {
          de: "Damit sie rechtzeitig zum Einsatz kommen, erinnert die Smartwatch im kritischen Moment an den eigenen Skill. Abends fragt Bubble in der Reflexion nach, ob er geholfen hat und wie er sich angefühlt hat. Weil Bubble sieht, wie schnell die Werte danach gesunken sind, lässt sich die Wirkung einschätzen. Mit diesen Daten lassen sich in der Therapie passende Skills auswählen.",
          en: "So that they are used in time, the smartwatch reminds you of your own skill in the critical moment. In the evening, Bubble asks in the reflection whether it helped and how it felt. Because Bubble sees how quickly the values dropped afterwards, the effect can be assessed. This data helps to choose suitable skills in therapy.",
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
          de: "Die Vertrauensperson, der sich Betroffene öffnen, ist nicht immer erreichbar. Bubble ergänzt diese Rolle, weil sie jederzeit ansprechbar ist und die Erkrankung kennt. Abends erinnert die Uhr an die Reflexion. Bubble fragt, wie es einem geht, geht die kritischen Momente des Tages durch und spielt die Aufnahmen auf Wunsch noch einmal ab. Ob man spricht oder schreibt, entscheidet man selbst. Am Ende entsteht ein Eintrag im Reflexions-Journal.",
          en: "The trusted person that affected people open up to is not always available. Bubble complements this role because it is always there and knows the illness. In the evening the watch reminds you of the reflection. Bubble asks how you are, goes through the critical moments of the day and plays back the recordings if you want. Whether you talk or write is up to you. At the end, an entry is created in the reflection journal.",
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
          de: "Borderline verläuft bei jedem Menschen anders, und die wirksamste Behandlung bleibt die Therapie. Deshalb führt alles, was Bubble im Alltag sammelt, dorthin zurück.",
          en: "Borderline progresses differently in every person, and the most effective treatment remains therapy. That is why everything Bubble collects in everyday life leads back there.",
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
          de: "Am schwierigsten waren in den Wireframes die kritischen Momente. Als Bubbles hätten sie mit der Figur Bubble konkurriert, deshalb wurden es Kreise, die sich in Größe und Farbe unterscheiden. Die Messwerte waren anfangs zu unterschiedlich dargestellt und wurden nicht verstanden, deshalb vereinheitlichten wir ihre Darstellung.",
          en: "The hardest part of the wireframes was the critical moments. As bubbles they would have competed with the Bubble character, so they became circles that differ in size and colour. At first the measurements were displayed too inconsistently and were not understood, so we unified how they are shown.",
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
      ],
    },
  ],
  seoDescription: {
    de: "Bubble unterstützt Menschen mit Borderline im Alltag: Smartwatch, App und Therapiemodus für KI-gestützte Reflexion. Research, Konzept und Screen Design.",
    en: "Bubble supports people with borderline in everyday life: smartwatch, app and therapy mode for AI-supported reflection. Research, concept and screen design.",
  },
};

export default project;
