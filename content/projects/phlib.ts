import type { Project } from "../types";

const project: Project = {
  slug: "phlib",
  published: true,
  order: 2025.1,
  title: "Phlib",
  subtitle: { de: "Finde, was du wirklich lesen willst", en: "Find what you really want to read" },
  year: "2024–25",
  duration: { de: "Oktober 2024 bis Januar 2025", en: "October 2024 to January 2025" },
  youtubeId: "3Qm4kqPUMQ0",
  heroVideo: true,
  videoPoster: "/img/phlib/cover.webp",
  color: "#636BDB",
  context: {
    de: "Application Design 1 · 3. Semester · HfG Schwäbisch Gmünd, bei Kai Wanschura",
    en: "Application Design 1 · 3rd semester · HfG Schwäbisch Gmünd, with Kai Wanschura",
  },
  team: [
    { name: "Vanessa Hiller", url: "https://vanessahiller.de" },
    { name: "Hope Sikuade" },
  ],
  tools: ["Figma", "Miro", "Notion", "Premiere Pro", "After Effects"],
  focus: [
    { de: "Research", en: "Research" },
    { de: "Konzept", en: "Concept" },
    { de: "UI Design", en: "UI design" },
    { de: "Prototyp", en: "Prototype" },
    { de: "Videoschnitt", en: "Video editing" },
  ],
  disciplines: { de: "App · Web · UI", en: "App · Web · UI" },
  cover: {
    src: "/img/phlib/cover.webp",
    w: 2000,
    h: 1268,
    alt: { de: "Zwei Smartphones mit der Phlib-App", en: "Two smartphones showing the Phlib app" },
  },
  hero: {
    src: "/img/phlib/cover.webp",
    w: 2000,
    h: 1268,
    alt: { de: "Zwei Smartphones mit der Phlib-App", en: "Two smartphones showing the Phlib app" },
  },
  summary: {
    de: "Phlib ist ein Redesign der Bücher-Plattform Goodreads für die Gen Z. Statt sich wiederholender Vorschläge bekommt man Empfehlungen auf vielen Wegen: aus dem eigenen Lesegeschmack, per Swipe im BookMatch, von Freund:innen und aus Rezensionen.",
    en: "Phlib is a redesign of the book platform Goodreads for Gen Z. Instead of repetitive suggestions, readers get recommendations in many ways: from their own taste, by swiping in BookMatch, from friends and from reviews.",
  },
  challenge: {
    de: "Wie können wir die Buchsuche erleichtern und Empfehlungen so persönlich machen, dass Leser:innen schnell ihr nächstes Buch finden?",
    en: "How might we make searching for books easier and recommendations so personal that readers quickly find their next book?",
  },
  intro: {
    title: {
      de: "Phlib, eine Bücher-App für persönliche Empfehlungen",
      en: "Phlib, a book app for personal recommendations",
    },
    text: [
      {
        de: "Phlib hilft Leser:innen dabei, schneller ihr nächstes Buch zu finden. Die App verbindet persönliche Empfehlungen, die Verwaltung der eigenen Bücher und den Austausch mit Freund:innen und läuft auf dem Smartphone und im Browser.",
        en: "Phlib helps readers find their next book faster. The app combines personal recommendations, managing your own books and exchanging with friends, and runs on the smartphone and in the browser.",
      },
      {
        de: "Entstanden ist Phlib im Kurs Application Design 1 im 3. Semester an der HfG Schwäbisch Gmünd. Aufgabe war, eine bestehende App weiterzuentwickeln. Wir entschieden uns für Goodreads, weil wir die App selbst nutzen und ihre Zielgruppe gut erreichen konnten. In vier Monaten haben wir recherchiert, das Konzept entwickelt, die Screens für App und Web gestaltet, einen Klickdummy gebaut und ein Produktvideo gedreht.",
        en: "Phlib was created in the Application Design 1 course in the 3rd semester at HfG Schwäbisch Gmünd. The task was to develop an existing app further. We chose Goodreads because we use it ourselves and could easily reach its target group. In four months we did the research, developed the concept, designed the screens for app and web, built a click dummy and shot a product video.",
      },
    ],
  },
  problem: {
    text: [
      {
        de: "Die Gen Z entdeckt Bücher vor allem über Social Media. 2023 wurden in Deutschland über 12 Millionen Bücher verkauft, die auf BookTok empfohlen wurden, 56 Prozent mehr als im Vorjahr. Goodreads ist die bekannteste Plattform, um Bücher zu sammeln und zu bewerten, doch die Oberfläche wirkt veraltet und die Empfehlungen wiederholen sich. Eine Umfrage und sechs Interviews zeigten, dass sich die meisten beim Buchkauf auf Empfehlungen verlassen: von Freund:innen, aus Social Media oder aus der Buchhandlung. Ein Algorithmus allein reicht ihnen nicht, sie wünschen sich eine Mischung aus Rezensionen, Tipps von Freund:innen und Vorschlägen, die zu ihrem Geschmack passen. Die Apps, die wir uns angesehen haben, decken davon jeweils nur einen Teil ab: READO und The StoryGraph setzen auf Stimmungen, Bookly auf Statistiken. Hier setzt Phlib an.",
        en: "Gen Z mainly discovers books through social media. In 2023, more than 12 million books recommended on BookTok were sold in Germany, 56 percent more than the year before. Goodreads is the best-known platform for collecting and rating books, but its interface feels dated and its recommendations repeat themselves. A survey and six interviews showed that most people rely on recommendations when buying books: from friends, from social media or from the bookshop. An algorithm alone is not enough for them; they want a mix of reviews, tips from friends and suggestions that match their taste. The apps we looked at each cover only part of this: READO and The StoryGraph focus on moods, Bookly on statistics. This is where Phlib comes in.",
      },
    ],
  },
  questionParent: "phlib",
  chapters: [
    {
      id: "phlib",
      nav: { de: "Phlib", en: "Phlib" },
      title: { de: "Empfehlungen auf vielen Wegen", en: "Recommendations in many ways" },
      text: [
        {
          de: "Aus dieser Frage entstand Phlib. Im Mittelpunkt stehen die Empfehlungen, und sie kommen aus mehreren Richtungen: aus dem eigenen Lesegeschmack, von Freund:innen, aus der Community und aus externen Rezensionen. Die App gliedert sich in vier Bereiche: Entdecken, Bibliothek, Deine Freunde und Profil.",
          en: "Phlib grew out of this question. Recommendations are at its centre, and they come from several directions: from your own taste, from friends, from the community and from external reviews. The app is divided into four areas: discover, library, friends and profile.",
        },
      ],
      images: [
        {
          src: "/img/phlib/uebersicht.webp",
          w: 2000,
          h: 1100,
          alt: {
            de: "Übersicht der Phlib-Screens: Anmeldung, Bibliothek, Statistiken, Buchübersicht, Profil, Genre-Auswahl, Suche, BookMatch und Deine Freunde",
            en: "Overview of the Phlib screens: sign-in, library, statistics, book overview, profile, genre selection, search, BookMatch and friends",
          },
        },
        {
          src: "/img/phlib/logo.webp",
          video: "/img/phlib/logo.mp4",
          w: 1080,
          h: 1440,
          alt: {
            de: "Animation des Phlib-Logos",
            en: "Animation of the Phlib logo",
          },
        },
        {
          src: "/img/phlib/discover.webp",
          w: 2000,
          h: 1334,
          alt: {
            de: "Zwei Smartphones mit der Entdecken-Seite und dem BookMatch",
            en: "Two smartphones showing the discover page and BookMatch",
          },
        },
      ],
    },
    {
      id: "entdecken",
      sub: true,
      nav: { de: "Entdecken", en: "Discover" },
      title: { de: "Jeden Tag ein neues Match", en: "A new match every day" },
      text: [
        {
          de: "Auf der Entdecken-Seite wartet jeden Tag ein neues „Match des Tages“, ein kleiner Anreiz, die App regelmäßig zu öffnen. Darunter folgen Listen, die auf den eigenen Geschmack zugeschnitten sind, etwa die Top-Bücher der Woche, einzelne Genres oder Empfehlungen von Freund:innen. Damit es schon beim ersten Start passende Vorschläge gibt, wählt man bei der Registrierung seine Lieblingsgenres.",
          en: "On the discover page, a new “match of the day” is waiting every day, a small incentive to open the app regularly. Below it are lists tailored to your own taste, such as the top books of the week, individual genres or recommendations from friends. So that there are suitable suggestions from the very first start, you choose your favourite genres when signing up.",
        },
        {
          de: "Der schnellste Weg zu neuen Büchern ist das BookMatch. Ähnlich wie bei Tinder entscheidet man anhand von Cover und Tags, ob ein Buch interessant klingt. Über die Einstellungen lässt sich die Auswahl auf Genres, Seitenzahl oder Erzähltempo eingrenzen. Gemerkte Bücher landen in der Bibliothek.",
          en: "The fastest way to new books is BookMatch. Similar to Tinder, you decide based on the cover and tags whether a book sounds interesting. The settings let you narrow the selection down by genre, page count or pace. Saved books end up in the library.",
        },
      ],
      images: [
        {
          src: "/img/phlib/entdecken.webp",
          w: 1110,
          h: 790,
          alt: {
            de: "Entdecken-Seite mit Match des Tages, BookMatch und den BookMatch-Einstellungen",
            en: "Discover page with match of the day, BookMatch and the BookMatch settings",
          },
        },
        {
          src: "/img/phlib/bookmatch.webp",
          video: "/img/phlib/bookmatch.mp4",
          w: 1600,
          h: 1040,
          alt: {
            de: "Bildschirmaufnahme: Im BookMatch werden Bücher per Swipe aussortiert oder gemerkt",
            en: "Screen recording: in BookMatch, books are swiped away or saved",
          },
        },
      ],
    },
    {
      id: "bibliothek",
      sub: true,
      nav: { de: "Bibliothek", en: "Library" },
      title: { de: "Den Überblick behalten und dranbleiben", en: "Keeping track and keeping going" },
      text: [
        {
          de: "In der Bibliothek liegen die Bücher, die man gerade liest, in einem Karussell ganz oben, darunter folgen Listen wie Leseliste, Kürzlich gelesen, Gelesen und BookMatch. Den Fortschritt aktualisiert man über die Seitenzahl. So weiß man auch nach einer Lesepause, wo man aufgehört hat.",
          en: "In the library, the books you are currently reading sit in a carousel at the top, followed by lists such as reading list, recently read, read and BookMatch. You update your progress by page number. That way you know where you left off, even after a break from reading.",
        },
        {
          de: "Die Statistiken sollen motivieren. Eine Lese-Streak erinnert daran, heute noch ein paar Seiten zu lesen, und für das Jahr lässt sich eine Lese-Challenge setzen. Dazu kommen gelesene Bücher und Seiten, die meistgelesenen Autor:innen und eine Bücher-Aura, die die Stimmungen der gelesenen Bücher zeigt.",
          en: "The statistics are meant to motivate. A reading streak reminds you to read a few more pages today, and you can set a reading challenge for the year. On top of that come books and pages read, most-read authors and a book aura that shows the moods of the books you have read.",
        },
      ],
      images: [
        {
          src: "/img/phlib/bibliothek.webp",
          w: 1115,
          h: 800,
          alt: {
            de: "Bibliothek mit aktuellen Büchern und Leseliste, die BookMatch-Liste und die Statistiken mit Lese-Streak und Lesechallenge",
            en: "Library with current books and reading list, the BookMatch list and the statistics with reading streak and reading challenge",
          },
        },
      ],
    },
    {
      id: "freunde",
      sub: true,
      nav: { de: "Freunde & Profil", en: "Friends & profile" },
      title: { de: "Sehen, was Freund:innen lesen", en: "Seeing what friends are reading" },
      text: [
        {
          de: "Weil Empfehlungen von Freund:innen für viele am meisten zählen, haben sie in Phlib einen eigenen Bereich. Im Feed erscheinen automatisch Leseupdates, die man liken und kommentieren kann, darüber Storys wie bei Instagram. Bei Buddyreads liest man ein Buch gemeinsam und sieht jederzeit, wie weit die anderen sind. Das motiviert, dranzubleiben, und bringt einen ins Gespräch.",
          en: "Because recommendations from friends matter most to many people, they have their own area in Phlib. Reading updates appear automatically in the feed, where you can like and comment on them, with stories like on Instagram above. In buddy reads you read a book together and can always see how far the others have got. This motivates you to keep going and gets you talking.",
        },
        {
          de: "Das Profil sieht für einen selbst genauso aus wie für Freund:innen. Es zeigt den Lesegeschmack mit drei Lieblingsgenres, den Top 3 Büchern, einem Lieblingszitat und Satzvorlagen wie „Zieht dich in den Bann“, denen man ein Buch zuordnet.",
          en: "Your profile looks the same to you as it does to your friends. It shows your taste with three favourite genres, your top 3 books, a favourite quote and sentence templates such as “Pulls you in”, to which you assign a book.",
        },
      ],
      images: [
        {
          src: "/img/phlib/freunde.webp",
          w: 960,
          h: 920,
          alt: {
            de: "Deine Freunde mit Storys und Feed, daneben die Buddyreads mit einer Einladung",
            en: "Friends page with stories and feed, next to it buddy reads with an invitation",
          },
        },
      ],
    },
    {
      id: "buch",
      sub: true,
      nav: { de: "Buch & Bewertung", en: "Book & rating" },
      title: { de: "Alles zu einem Buch an einem Ort", en: "Everything about a book in one place" },
      text: [
        {
          de: "Tippt man auf ein Buch, öffnet sich eine Übersicht mit Beschreibung, Seitenzahl und Tags. Die Rezensionen lassen sich nach eigenen, Community, Freund:innen und externen Quellen wie Thalia oder Hugendubel filtern. Darunter zeigt Phlib, bei welchen Anbietern das Buch erhältlich ist, eine Funktion, die wir in keiner anderen Bücher-App gefunden haben. Mit dem Lesezeichen legt man es in eine Liste.",
          en: "Tapping a book opens an overview with description, page count and tags. Reviews can be filtered by your own, the community's, your friends' and external sources such as Thalia or Hugendubel. Below that, Phlib shows which retailers have the book, a feature we did not find in any other book app. The bookmark adds it to a list.",
        },
        {
          de: "Hat man ein Buch beendet, kann man es bewerten. Neben Sternen beschreibt man das Buch mit Stimmungen wie spannend oder reflektierend. Diese Tags machen die Empfehlungen für alle genauer. Außerdem lässt sich das Buch gezielt Freund:innen empfehlen, bei denen es dann auf der Entdecken-Seite und im Feed erscheint.",
          en: "Once you have finished a book, you can rate it. Besides stars, you describe the book with moods such as gripping or reflective. These tags make recommendations more accurate for everyone. You can also recommend the book to specific friends, where it then appears on their discover page and in their feed.",
        },
      ],
      images: [
        {
          src: "/img/phlib/buch.webp",
          w: 1145,
          h: 730,
          alt: {
            de: "Buchübersicht von „The Hobbit“ mit Rezensionen, Verfügbarkeit bei Anbietern und dem Hinzufügen zu einer Liste",
            en: "Book overview of “The Hobbit” with reviews, availability at retailers and adding it to a list",
          },
        },
        {
          src: "/img/phlib/bewertung.webp",
          w: 960,
          h: 920,
          alt: {
            de: "Fortschritt aktualisieren und das Buch bewerten mit Sternen und Stimmungen",
            en: "Updating progress and rating the book with stars and moods",
          },
        },
      ],
    },
    {
      id: "web",
      sub: true,
      nav: { de: "Web-App", en: "Web app" },
      title: { de: "Phlib im Browser", en: "Phlib in the browser" },
      text: [
        {
          de: "Phlib lässt sich auch im Browser nutzen. Die Inhalte bleiben gleich, das Layout nutzt aber die Breite: Die Navigation sitzt mittig im Header, die Suchleiste ist vollständig sichtbar, und in der Bibliothek sieht man bis zu drei aktuelle Bücher auf einen Blick.",
          en: "Phlib can also be used in the browser. The content stays the same, but the layout makes use of the width: the navigation sits in the centre of the header, the search bar is fully visible, and in the library you can see up to three current books at a glance.",
        },
      ],
      images: [
        {
          src: "/img/phlib/web.webp",
          w: 2000,
          h: 1663,
          alt: {
            de: "Phlib als Web-App auf zwei Laptops: Entdecken mit Match des Tages und Bibliothek mit drei aktuellen Büchern und Regalen",
            en: "Phlib as a web app on two laptops: discover with match of the day and library with three current books and shelves",
          },
        },
      ],
    },
    {
      id: "iteration",
      nav: { de: "Iteration", en: "Iteration" },
      title: { de: "Einfach bleiben und trotzdem mehr bieten", en: "Staying simple while offering more" },
      text: [
        {
          de: "Aus der Recherche leiteten wir viele How-Might-We-Fragen ab, von besseren Empfehlungen bis zu einer Community-Funktion. Wir priorisierten sie und hielten die übrigen für spätere Ideen fest. Ein User Flow zeigt den Weg unserer Primary Persona Romeo vom fertigen Buch zum nächsten, die Informationsarchitektur ordnet alle Funktionen den vier Bereichen zu. Romeo will sein nächstes Buch gezielt finden, ohne lange zu suchen, und braucht dafür verlässliche Empfehlungen. Lange war allerdings Alina unsere Primary Persona, die vor allem Ordnung in ihre Bücher bringen will. Wir merkten aber, dass unsere Ideen besser zu Romeo passten.",
          en: "From the research we derived many how-might-we questions, from better recommendations to a community feature. We prioritised them and kept the rest as ideas for later. A user flow shows the path of our primary persona Romeo from a finished book to the next one, and the information architecture assigns every feature to one of the four areas. Romeo wants to find his next book without searching for long and needs reliable recommendations to do so. For a long time, however, Alina, who mainly wants to bring order to her books, was our primary persona. But we realised that our ideas fitted Romeo better.",
        },
        {
          de: "Am schwierigsten war die Balance zwischen Einfachheit und Funktionsumfang. Phlib sollte nicht überfordern und trotzdem genug bieten, um sich von anderen Apps abzuheben. Deshalb gingen die Wireframes durch viele Runden, von ersten Skizzen über einen Wireflow bis zu den finalen Screens.",
          en: "The hardest part was the balance between simplicity and range of features. Phlib should not overwhelm and still offer enough to stand out from other apps. That is why the wireframes went through many rounds, from first sketches and a wireflow to the final screens.",
        },
        {
          de: "Im Styleguide setzen wir vor allem auf Weißraum, weil die Buchcover schon bunt genug sind. Ein Blau-Lila kennzeichnet nur aktive Elemente, die drei Akzentfarben erscheinen allein in den Statistiken, wo keine Cover zu sehen sind. Als Schrift nutzen wir die Rubik. Zum Schluss bauten wir einen Klickdummy und drehten in einem Zimmer und einer Buchhandlung das Produktvideo, das einen Tag mit Romeo und Phlib zeigt.",
          en: "In the style guide we rely mainly on white space, because the book covers are colourful enough already. A blue-purple marks only active elements, and the three accent colours appear only in the statistics, where no covers are shown. The typeface is Rubik. Finally we built a click dummy and shot the product video in a bedroom and a bookshop, showing a day with Romeo and Phlib.",
        },
      ],
      images: [
        {
          src: "/img/phlib/persona.webp",
          w: 2000,
          h: 1125,
          alt: {
            de: "Persona Romeo Review mit Zielen und Schmerzpunkten",
            en: "Persona Romeo Review with goals and pain points",
          },
        },
        {
          src: "/img/phlib/skizzen.webp",
          w: 1130,
          h: 740,
          alt: {
            de: "Erste Skizzen der App-Screens, unter anderem zu BookMatch, Feed und Buddyreads",
            en: "First sketches of the app screens, including BookMatch, feed and buddy reads",
          },
        },
        {
          src: "/img/phlib/informationsarchitektur.webp",
          w: 1740,
          h: 810,
          alt: {
            de: "Informationsarchitektur mit den vier Bereichen Entdecken, Bibliothek, Deine Freunde und Profil",
            en: "Information architecture with the four areas discover, library, friends and profile",
          },
        },
        {
          src: "/img/phlib/wireframes.webp",
          w: 2000,
          h: 1390,
          alt: { de: "Handgezeichnete Wireframes der App", en: "Hand-drawn wireframes of the app" },
        },
        {
          src: "/img/phlib/wireframes-2.webp",
          w: 2000,
          h: 1390,
          alt: {
            de: "Weitere handgezeichnete Wireframes für Feed, Profil und Entdecken",
            en: "More hand-drawn wireframes for feed, profile and discover",
          },
        },
        {
          src: "/img/phlib/farben.webp",
          w: 865,
          h: 420,
          alt: {
            de: "Farbschema: Primärfarbe Blau-Lila, abgeschwächte Sekundärfarbe, drei Grautöne und drei Akzentfarben",
            en: "Colour scheme: blue-purple primary colour, softened secondary colour, three greys and three accent colours",
          },
        },
      ],
    },
  ],
  seoDescription: {
    de: "Phlib ist ein Goodreads-Redesign für die Gen Z: persönliche Buchempfehlungen, BookMatch und Buddyreads. Research, Konzept, UI Design und Prototyp.",
    en: "Phlib is a Goodreads redesign for Gen Z: personal book recommendations, BookMatch and buddy reads. Research, concept, UI design and prototype.",
  },
};

export default project;
