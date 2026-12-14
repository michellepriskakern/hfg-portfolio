import type { Project } from "../types";

const project: Project = {
  slug: "zenzone",
  published: true,
  order: 2024.1,
  title: "zenzone",
  subtitle: { de: "Entspannung im Alltag", en: "Relaxation in everyday life" },
  year: "2024",
  duration: { de: "März bis Juli 2024", en: "March to July 2024" },
  youtubeId: "PNB309KE4Jc",
  heroVideo: true,
  videoPoster: "/img/zenzone/cover.webp",
  color: "#8A7461",
  context: {
    de: "Interface Design 1 · 2. Semester · HfG Schwäbisch Gmünd, bei Felix Cordes",
    en: "Interface Design 1 · 2nd semester · HfG Schwäbisch Gmünd, with Felix Cordes",
  },
  team: [
    { name: "Yasmin Hähnel", url: "https://yasminhaehnel.com" },
    { name: "Lea Ullmann", url: "https://leaullmann.de" },
  ],
  tools: ["Figma", "Miro", "Cinema 4D", "Blender", "Arduino", "Premiere Pro"],
  focus: [
    { de: "Research", en: "Research" },
    { de: "Konzept", en: "Concept" },
    { de: "Prototyping", en: "Prototyping" },
    { de: "Usability Testing", en: "Usability testing" },
    { de: "3D-Druck", en: "3D printing" },
  ],
  disciplines: { de: "Haptic UI · Hardware · App", en: "Haptic UI · Hardware · App" },
  cover: {
    src: "/img/zenzone/cover-3d.webp",
    w: 1800,
    h: 1200,
    alt: {
      de: "3D-Modell von zenzone vor hellem Hintergrund: weißer Deckel mit leuchtendem Stein, Lautsprecherstoff und Sockel mit zwei Steinen",
      en: "3D model of zenzone on a light background: white lid with a glowing stone, speaker fabric and a base with two stones",
    },
  },
  hero: {
    src: "/img/zenzone/cover-3d.webp",
    w: 1800,
    h: 1200,
    alt: {
      de: "3D-Modell von zenzone vor hellem Hintergrund: weißer Deckel mit leuchtendem Stein, Lautsprecherstoff und Sockel mit zwei Steinen",
      en: "3D model of zenzone on a light background: white lid with a glowing stone, speaker fabric and a base with two stones",
    },
  },
  summary: {
    de: "zenzone ist eine Klangbox für den Nachttisch, die sich ganz ohne Bildschirm bedienen lässt. Wer einen der drei Steine auflegt, startet Licht und Klang zum Einschlafen, Meditieren oder für den eigenen Modus. Das Smartphone bleibt außer Reichweite.",
    en: "zenzone is a sound box for the bedside table that works entirely without a screen. Placing one of three stones on it starts light and sound for falling asleep, meditating or a personal mode. The smartphone stays out of reach.",
  },
  challenge: {
    de: "Wie können wir das Einschlafen und Meditieren mit Klängen erleichtern, mit einer Bedienung, die im Dunkeln funktioniert und selbst Teil der Entspannung ist?",
    en: "How might we make falling asleep and meditating with sound easier, with controls that work in the dark and are themselves part of relaxing?",
  },
  intro: {
    title: {
      de: "zenzone, eine Klangbox, die man ohne Bildschirm bedient",
      en: "zenzone, a sound box you use without a screen",
    },
    text: [
      {
        de: "zenzone hilft beim Einschlafen und Meditieren, ohne dass das Smartphone neben dem Bett liegen muss. Man legt einen Stein auf die Box, und Licht und Klang beginnen. Lautstärke und Licht regelt man mit zwei Holzkugeln, die man auch im Dunkeln ertasten kann.",
        en: "zenzone helps you fall asleep and meditate without the smartphone having to lie next to the bed. You place a stone on the box, and light and sound begin. Volume and light are controlled with two wooden balls that you can feel even in the dark.",
      },
      {
        de: "Entstanden ist zenzone im Kurs Interface Design 1 im 2. Semester an der HfG Schwäbisch Gmünd. Das Semesterthema waren haptische Interfaces im Alltag. Von März bis Juli haben wir die Idee entwickelt, Prototypen von Papier bis Arduino gebaut, eine App gestaltet und mit sechs Personen getestet.",
        en: "zenzone was created in the Interface Design 1 course in the 2nd semester at HfG Schwäbisch Gmünd. The semester topic was haptic interfaces in everyday life. From March to July we developed the idea, built prototypes from paper to Arduino, designed an app and tested it with six people.",
      },
    ],
  },
  problem: {
    text: [
      {
        de: "Im Alltag werden immer mehr Knöpfe und Regler durch Touchscreens ersetzt, oft auf Kosten der Barrierefreiheit. Als wir Ideen sammelten, hatten wir alle drei einen Lautsprecher notiert und merkten, dass uns dasselbe Problem verbindet: Zum Einschlafen brauchen wir Geräusche im Hintergrund, und die kommen vom Handy. Damit liegt es griffbereit neben dem Bett. Nachrichten, grelles Licht und der schnelle Blick auf Social Media stehen der Ruhe im Weg, und auch „Nicht stören“ ändert daran wenig. Wer YouTube nebenbei laufen lässt, wird außerdem von lauter Werbung wieder geweckt. In unseren Tests bestätigte sich das: Fünf von sechs Personen brauchen Geräusche zum Einschlafen, und alle finden, dass das Handy dabei stört.",
        en: "In everyday life, more and more buttons and dials are being replaced by touchscreens, often at the expense of accessibility. When we collected ideas, all three of us had written down a speaker and realised that we share the same problem: to fall asleep we need background sounds, and they come from the phone. So it lies within reach next to the bed. Messages, bright light and a quick look at social media get in the way of rest, and do-not-disturb does little to change that. Anyone who lets YouTube run in the background is also woken up again by loud ads. Our tests confirmed this: five out of six people need sounds to fall asleep, and all of them find the phone disturbing.",
      },
    ],
  },
  hideQuestion: true,
  chapters: [
    {
      id: "zenzone",
      nav: { de: "zenzone", en: "zenzone" },
      title: { de: "Auflegen, antippen, abschalten", en: "Place, tap, switch off" },
      text: [
        {
          de: "Mit zenzone wird das Handy im Schlafzimmer nicht mehr gebraucht. Die gesamte Bedienung passiert an der Box selbst. Legt man einen Stein auf, starten Licht und Klang, nimmt man ihn ab, schaltet sich die Box aus. Einmal antippen pausiert, doppelt antippen springt zum nächsten Titel. Aus der Mitte der Box scheint ein sanftes, pulsierendes Licht.",
          en: "With zenzone, the phone is no longer needed in the bedroom. All controls are on the box itself. Placing a stone starts light and sound, removing it switches the box off. One tap pauses, a double tap skips to the next track. A soft, pulsing light shines from the centre of the box.",
        },
        {
          de: "Form und Material sollen zur Ruhe passen: organisch, hell und weich, unten mit beigem Lautsprecherstoff bezogen. Die beiden Regler unterscheiden sich so, dass man sie blind findet. Die dunkle Holzkugel für die Lautstärke ist geriffelt wie eine Schallwelle, die helle Kugel aus Zirbenholz für das Licht ist glatt.",
          en: "Shape and material are meant to suit calm: organic, light and soft, covered at the bottom with beige speaker fabric. The two controls differ so that you can find them blindly. The dark wooden ball for volume is ribbed like a sound wave, the light ball made of Swiss pine for the light is smooth.",
        },
      ],
      images: [
        {
          src: "/img/zenzone/3d-schlafzimmer.webp",
          w: 1600,
          h: 1067,
          alt: {
            de: "zenzone am Abend auf dem Nachttisch neben dem Bett, der Stein leuchtet warm",
            en: "zenzone in the evening on the bedside table next to the bed, the stone glows warmly",
          },
        },
        {
          src: "/img/zenzone/3d-detail.webp",
          w: 1800,
          h: 1200,
          alt: {
            de: "Nahaufnahme der Oberseite: leuchtender Stein in der Mitte, helle und dunkle Kugel in ihren Rillen, darunter der Lautsprecherstoff",
            en: "Close-up of the top: glowing stone in the centre, light and dark ball in their grooves, speaker fabric below",
          },
        },
        {
          src: "/img/zenzone/cover-3d.webp",
          w: 1800,
          h: 1200,
          alt: {
            de: "3D-Modell von zenzone mit Sockel und zwei Steinen vor hellem Hintergrund",
            en: "3D model of zenzone with base and two stones on a light background",
          },
        },
      ],
    },
    {
      id: "steine",
      sub: true,
      nav: { de: "Steine", en: "Stones" },
      title: { de: "Drei Steine, die man im Dunkeln erkennt", en: "Three stones you can recognise in the dark" },
      text: [
        {
          de: "Jeder Stein steht für einen Modus und hat eine eigene Oberfläche, damit man ihn auch ohne Licht unterscheiden kann. Die Steine sind aus lichtdurchlässigem Kunststoff, sodass das Licht der Box durchscheint und den Raum sanft erhellt.",
          en: "Each stone stands for a mode and has its own surface, so you can tell them apart without light. The stones are made of translucent plastic, so the light of the box shines through and gently brightens the room.",
        },
      ],
      images: [
        {
          src: "/img/zenzone/steine.webp",
          w: 1652,
          h: 220,
          alt: {
            de: "Drei Steine mit unterschiedlichen Oberflächen für Einschlafen, Meditieren und den eigenen Modus",
            en: "Three stones with different surfaces for falling asleep, meditating and your own mode",
          },
        },
      ],
      after: [
        {
          de: "Der Stein zum Einschlafen trägt viele konkave Kreise, die an Wellen erinnern. Der Stein zum Meditieren hat zwei fühlbare Kreise wie ein Regentropfen, und das Licht pulsiert im Rhythmus der Atemübung. Der dritte Stein ist für den eigenen Modus mit Hörspielen, Podcasts oder Musik und hebt sich durch einen Kreis und gebogene Linien ab.",
          en: "The stone for falling asleep has many concave circles that recall waves. The stone for meditating has two tactile circles like a raindrop, and the light pulses in the rhythm of the breathing exercise. The third stone is for your own mode with audio plays, podcasts or music and stands out with a circle and curved lines.",
        },
      ],
    },
    {
      id: "app",
      sub: true,
      nav: { de: "App", en: "App" },
      title: { de: "Die App nur zum Einrichten", en: "The app only for set-up" },
      text: [
        {
          de: "Für die Bedienung braucht man keine App. Sie kommt nur einmal zum Einsatz, um die Steine einzurichten. Man wählt einen Modus, stellt eine Playlist zusammen und legt Lichtfarbe und Dauer fest. Danach überträgt man alles per NFC auf den Stein, und das Handy kann aus dem Schlafzimmer bleiben.",
          en: "You do not need an app to use zenzone. It is only used once to set up the stones. You choose a mode, put together a playlist and set the light colour and duration. Then you transfer everything to the stone via NFC, and the phone can stay out of the bedroom.",
        },
      ],
      images: [
        {
          src: "/img/zenzone/app-phones.webp",
          w: 727,
          h: 883,
          alt: { de: "Die zenzone-App auf zwei Smartphones", en: "The zenzone app on two smartphones" },
        },
        {
          src: "/img/zenzone/app-screens.webp",
          w: 1084,
          h: 1080,
          alt: {
            de: "Screens der App: Start, Modus wählen, Playlist, Lichtfarbe und Dauer, Stein synchronisieren",
            en: "App screens: start, choose mode, playlist, light colour and duration, sync stone",
          },
        },
      ],
    },
    {
      id: "prototyp",
      nav: { de: "Prototyp", en: "Prototype" },
      title: { de: "Von Papier und Styropor zum leuchtenden Prototyp", en: "From paper and styrofoam to a glowing prototype" },
      text: [
        {
          de: "Nach Moodboard, Skizzen und Crazy 8 bauten wir unsere drei besten Ideen als Papierprototypen, um zu prüfen, wie die Bedienelemente in der Hand liegen. Bei zweien sollte eine Murmel durch eine Spirale rollen. Durchgesetzt hat sich der dritte Entwurf: ein Stein in der Mitte und zwei kleine Kugeln in Rillen für Lautstärke und Licht.",
          en: "After a mood board, sketches and crazy 8, we built our three best ideas as paper prototypes to check how the controls feel in the hand. In two of them a marble was to roll through a spiral. The third design won: a stone in the middle and two small balls in grooves for volume and light.",
        },
        {
          de: "Den Low-Fi-Prototyp formten wir aus einer Styroporkugel und Modelliermasse, die Regler waren Holzperlen. Für den funktionsfähigen Prototyp druckten wir das Oberteil in 3D, mit Bahnen für die Kugeln und einer Mulde für den Stein. Darunter leuchtet ein Neopixel-Ring, gesteuert von einem Arduino. Das Gehäuse ist ein weiß gestrichener Blumentopf mit Lautsprecherstoff, und die Musik kam für die Tests nach dem Wizard-of-Oz-Prinzip aus einer versteckten Bluetooth-Box.",
          en: "We shaped the low-fi prototype from a styrofoam ball and modelling clay; the controls were wooden beads. For the working prototype we 3D-printed the top, with tracks for the balls and a hollow for the stone. Underneath, a Neopixel ring controlled by an Arduino lights up. The housing is a flower pot painted white and covered with speaker fabric, and for the tests the music came from a hidden Bluetooth speaker using the Wizard of Oz method.",
        },
      ],
      images: [
        {
          src: "/img/zenzone/papierprototypen.webp",
          w: 617,
          h: 922,
          alt: {
            de: "Drei Papierprototypen, zwei davon mit Spirale aus Alufolie",
            en: "Three paper prototypes, two of them with a spiral made of foil",
          },
        },
        {
          src: "/img/zenzone/lowfi.webp",
          w: 1168,
          h: 761,
          alt: {
            de: "Bau des Low-Fi-Prototyps aus Styropor und Modelliermasse, daneben der Stein mit Wellenrillen",
            en: "Building the low-fi prototype from styrofoam and modelling clay, next to it the stone with wave grooves",
          },
        },
        {
          src: "/img/zenzone/bed.webp",
          w: 1920,
          h: 1080,
          alt: { de: "Erste 3D-Visualisierung: zenzone auf einem Nachttisch neben dem Bett", en: "First 3D visualisation: zenzone on a bedside table next to the bed" },
        },
        {
          src: "/img/zenzone/prototyp.webp",
          w: 978,
          h: 920,
          alt: {
            de: "Der funktionsfähige Prototyp: 3D-gedrucktes Oberteil, Lautsprecherstoff, leuchtender Stein und Arduino im Inneren",
            en: "The working prototype: 3D-printed top, speaker fabric, glowing stone and Arduino inside",
          },
        },
      ],
    },
    {
      id: "test",
      nav: { de: "Usability Test", en: "Usability test" },
      title: { de: "Sechs Tests und ein neuer Weg zu pausieren", en: "Six tests and a new way to pause" },
      text: [
        {
          de: "An drei Tagen testeten wir Box und App mit sechs Personen und wechselten uns als Moderation, Protokoll und Technik ab. Wir wollten wissen, ob die Regler verständlich und unterscheidbar sind und ob klar ist, wofür der Stein da ist.",
          en: "Over three days we tested the box and the app with six people, taking turns as moderator, note-taker and technician. We wanted to know whether the controls are understandable and distinguishable and whether it is clear what the stone is for.",
        },
        {
          de: "Alle erkannten, dass der Stein die Box startet und die Playlist nach dem Synchronisieren darauf liegt. Gelobt wurde, dass man die Box im Dunkeln bedienen kann und es keine Knöpfe gibt, die man aus Versehen drückt. Die geriffelte Kugel erkannten die meisten als Lautstärke, die helle Farbe verbanden sie mit Licht. Unklar waren Pausieren und Skippen: Die Hälfte nahm zum Pausieren den Stein ab, die andere tippte darauf, zum Skippen drehten einige den Stein, waren dabei aber unsicher. Deshalb pausiert man jetzt mit einmal Tippen und springt mit doppeltem Tippen weiter. In der App trennten wir außerdem Lichtfarbe und Dauer deutlicher, weil sie oft als eine Einstellung gelesen wurden.",
          en: "Everyone recognised that the stone starts the box and that the playlist is on it after syncing. People liked that the box can be used in the dark and that there are no buttons to press by accident. Most identified the ribbed ball as volume and associated the light colour with light. Pausing and skipping were unclear: half took the stone off to pause, the other half tapped it, and to skip some turned the stone but felt unsure. That is why you now pause with a single tap and skip with a double tap. In the app we also separated light colour and duration more clearly, because they were often read as one setting.",
        },
      ],
      images: [
        {
          src: "/img/zenzone/testing.webp",
          w: 2000,
          h: 1127,
          alt: { de: "Testpersonen bedienen den Prototyp", en: "Participants operating the prototype" },
        },
      ],
    },
  ],
  seoDescription: {
    de: "zenzone ist eine Klangbox mit haptischem Interface: Steine auflegen statt Bildschirm. Konzept, Prototyping mit Arduino und Usability-Tests.",
    en: "zenzone is a sound box with a haptic interface: place stones instead of using a screen. Concept, prototyping with Arduino and usability tests.",
  },
};

export default project;
