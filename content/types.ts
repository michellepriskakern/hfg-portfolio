import type { L } from "~/composables/useLang";

export interface Img {
  src: string;
  w: number;
  h: number;
  alt: L;
  caption?: L;
  /** Bild fehlt noch: zeigt einen grauen Platzhalter mit dem alt-Text */
  placeholder?: boolean;
  /** Stummes Loop-Video (mp4); src ist dann das Standbild */
  video?: string;
}

export interface Insight {
  title: L;
  text: L;
}

export interface Chapter {
  /** kurzer Anker, z. B. "research" */
  id: string;
  /** Name in der Kapitel-Navigation */
  nav: L;
  /** Unterabschnitt: erscheint nicht im Index links, zählt dort zum vorherigen Kapitel */
  sub?: boolean;
  title: L;
  text: L[];
  /** eingesetzte Methoden – erscheinen als Chips */
  methods?: L[];
  insights?: Insight[];
  /** Text unter den Bildern, ohne eigene Überschrift links (gehört noch zum Kapitel) */
  after?: L[];
  /** hervorgehobene Aussage, z. B. Leitfrage oder Zitat */
  quote?: { text: L; source?: L };
  images?: Img[];
}

export interface Project {
  slug: string;
  /** false = Projekt ist ausgeblendet */
  published: boolean;
  /** Sortierung: höhere Zahl = weiter oben */
  order: number;
  title: string;
  subtitle: L;
  year: string;
  duration: L;
  context: L;
  team: { name: string; url?: string }[];
  tools: string[];
  focus: L[];
  disciplines: L;
  cover: Img;
  hero: Img;
  summary: L;
  challenge: L;
  /** Einstieg oben: Aufgabe und was das Projekt ist (wie bei timbluthardt.de/spot) */
  intro?: { title: L; text: L[] };
  /** Warum das Thema relevant ist – erscheint vor der Leitfrage */
  problem?: { text: L[]; fact?: L; factSource?: L };
  /** Leitfrage / Question Zero; ohne Angabe wird challenge genutzt */
  questionZero?: L;
  /** Eigene Bezeichnung statt „Question Zero“, z. B. „Future Scenario“ (Index, Label und Überschrift) */
  questionLabel?: L;
  /** Kapitel-id, nach dem die Question Zero erscheint; ohne Angabe direkt nach dem Problem */
  questionAfter?: string;
  /** Keine Question Zero auf der Seite zeigen */
  hideQuestion?: boolean;
  /** Question Zero nicht im Index zeigen; beim Scrollen wird dieses Kapitel markiert */
  questionParent?: string;
  chapters: Chapter[];
  youtubeId?: string;
  /** Video statt Bild als Header oben auf der Projektseite */
  heroVideo?: boolean;
  /** Vorschaubild für das Video im Header */
  videoPoster?: string;
  /** Projektfarbe für den Titel, z. B. "#025165" */
  color?: string;
  learnings?: L[];
  seoDescription: L;
}
