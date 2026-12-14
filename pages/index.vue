<script setup lang="ts">
import { projects } from "~/content/projects";
import { site } from "~/content/site";

const { t, lang } = useLang();

useSeoMeta({
  title: "Michelle Kern – Interaction Design Portfolio",
  description: () =>
    lang.value === "de"
      ? "Portfolio von Michelle Kern, Interaktionsgestalterin an der HfG Schwäbisch Gmünd: cura, Bubble, Phlib und zenzone – mit Research, Konzept und Prototyping."
      : "Portfolio of Michelle Kern, interaction designer at HfG Schwäbisch Gmünd: cura, Bubble, Phlib and zenzone – with research, concept and prototyping.",
  ogTitle: "Michelle Kern – Interaction Design Portfolio",
});

/* --- Index-Anzeige: welches Projekt ist gerade im Blick? --- */
const activeIndex = ref(0);
const showIndex = ref(false);
const tiles = ref<HTMLElement[]>([]);
const workSection = ref<HTMLElement | null>(null);

/*
 * Intro (Name + Text) steht fest unten links. Sobald man scrollt, wird es grau und
 * tritt in den Hintergrund, die Projekte gleiten darüber. Danach bleibt es als großes,
 * hellgraues Wort links stehen und wechselt je nach Abschnitt sanft:
 * „michelle priska kern“ → „about“ → „contact“. Kurz vor dem Footer blendet es aus.
 * Auf kleinen Bildschirmen steht das Wort stattdessen über dem Inhalt (HomeAbout).
 */
const intro = ref<HTMLElement | null>(null);
const section = ref<"intro" | "about" | "contact">("intro");
const homeSection = useState<string>("homeSection", () => "intro");
let fadeTicking = false;
const onFade = () => {
  if (fadeTicking) return;
  fadeTicking = true;
  requestAnimationFrame(() => {
    fadeTicking = false;
    const vh = window.innerHeight;
    const wide = window.innerWidth >= 1024;
    const p = Math.min(1, Math.max(0, window.scrollY / (vh * 0.55)));

    const aboutTop = document.getElementById("about")?.getBoundingClientRect().top ?? Infinity;
    const contactTop = document.getElementById("contact")?.getBoundingClientRect().top ?? Infinity;
    const sec = contactTop < vh * 0.55 ? "contact" : aboutTop < vh * 0.55 ? "about" : "intro";
    section.value = sec;
    homeSection.value = sec;

    let o = 1 - p * 0.92; // bis auf 8 % – grau im Hintergrund
    if (sec !== "intro") o = wide ? 0.1 : 0;
    else if (!wide && aboutTop < vh) o *= Math.max(0, (aboutTop - vh * 0.4) / (vh * 0.6));
    const footTop = document.querySelector("footer")?.getBoundingClientRect().top ?? Infinity;
    if (footTop < vh) o *= Math.max(0, (footTop - vh * 0.75) / (vh * 0.25));
    intro.value?.style.setProperty("opacity", o.toFixed(3));
    intro.value?.classList.toggle("is-back", p > 0.5);

    /* rechte Spalte von About/Kontakt startet genau beim Text neben dem Namen */
    const side = intro.value?.querySelector(".hero-side") as HTMLElement | null;
    if (wide && side) document.documentElement.style.setProperty("--col-x", `${Math.round(side.getBoundingClientRect().left)}px`);
  });
};
let io: IntersectionObserver | undefined;
let sectionIo: IntersectionObserver | undefined;

onMounted(() => {
  document.documentElement.classList.add("snap-home");
  window.addEventListener("scroll", onFade, { passive: true });
  window.addEventListener("resize", onFade, { passive: true });
  onFade();

  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) activeIndex.value = Number((e.target as HTMLElement).dataset.index ?? 0);
      }
    },
    { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
  );
  tiles.value.forEach((el) => el && io?.observe(el));

  sectionIo = new IntersectionObserver(
    (entries) => {
      showIndex.value = entries[0]?.isIntersecting ?? false;
    },
    { rootMargin: "-30% 0px -30% 0px", threshold: 0 },
  );
  if (workSection.value) sectionIo.observe(workSection.value);
});

onBeforeUnmount(() => {
  homeSection.value = "intro";
  document.documentElement.classList.remove("snap-home");
  window.removeEventListener("scroll", onFade);
  window.removeEventListener("resize", onFade);
  io?.disconnect();
  sectionIo?.disconnect();
});

const nr = (i: number) => String(i + 1).padStart(2, "0");

/*
 * Freie Komposition: jede Kachel hat eine eigene Zeile, Position und Format,
 * ein ruhiges eigenes Scroll-Tempo (drift). Das Bild im Rahmen bleibt statisch.
 * Ab dem 5. Projekt wiederholt sich das Muster.
 */
const layouts = [
  { cls: "tile--a", ratio: "16 / 10", speed: 0.06, drift: -0.07 },
  { cls: "tile--b", ratio: "5 / 4", speed: -0.05, drift: 0.06 },
  { cls: "tile--c", ratio: "1 / 1", speed: 0.05, drift: -0.05 },
  { cls: "tile--d", ratio: "16 / 10", speed: -0.06, drift: 0.07 },
];
const layoutFor = (i: number) => layouts[i % layouts.length];
const chars = (s: string) => [...s].map((c) => (c === " " ? "\u00A0" : c));
</script>

<template>
  <div>
    <!-- ============ Hero: ruhig, nur Name + Haltung ============ -->
    <!-- ============ Intro: fest unten links, tritt beim Scrollen zurück ============ -->
    <section ref="intro" class="intro" :class="`is-${section}`">
      <h1 class="hero-name">
        <span class="hero-word hero-word--name">
          <span class="block">michelle</span>
          <span class="block">priska kern</span>
        </span>
        <span class="hero-word hero-word--about" aria-hidden="true">about</span>
        <span class="hero-word hero-word--contact" aria-hidden="true">contact</span>
      </h1>
      <div class="hero-side">
        <p class="hero-role">{{ t(site.home.role) }}</p>
      </div>
    </section>
    <!-- freie Fläche über dem Intro, danach kommen die Projekte -->
    <div class="hero-space" aria-hidden="true" />


    <!-- ============ Arbeiten ============ -->
    <section id="work" ref="workSection" class="work wrap" aria-labelledby="work-title">
      <!-- Überschrift nur für Screenreader, sichtbar sind direkt die Projekte -->
      <h2 id="work-title" class="sr-only">{{ t(site.home.workTitle) }}</h2>

      <ol class="tiles">
        <li
          v-for="(p, i) in projects"
          :key="p.slug"
          :ref="(el) => { if (el) tiles[i] = el as HTMLElement }"
          class="tile"
          :class="layoutFor(i).cls"
          :data-index="i"
          :style="{ gridRow: i + 1 }"
        >
          <NuxtLink
            v-parallax="{ speed: layoutFor(i).drift, free: true }"
            :to="`/projects/${p.slug}`"
            class="tile-link"
            data-cursor="explore"
          >
            <div v-reveal class="tile-inner">
              <div class="img-frame tile-img" :style="{ aspectRatio: layoutFor(i).ratio }">
                <img
                  :src="p.cover.src"
                  :width="p.cover.w"
                  :height="p.cover.h"
                  :alt="t(p.cover.alt)"
                  :loading="i === 0 ? 'eager' : 'lazy'"
                />
                <HoverArrow />
                <!-- erscheint erst beim Hover: Name mittig, Buchstabe für Buchstabe, darunter kurz worum es geht -->
                <div class="tile-cap">
                  <h3 class="tile-title" :aria-label="p.title">
                    <span v-for="(c, k) in chars(p.title)" :key="k" class="ch" :style="{ '--k': k }" aria-hidden="true">{{ c }}</span>
                  </h3>
                  <p class="tile-sub">{{ t(p.subtitle) }}</p>
                </div>
              </div>
              <p class="label tile-meta">
                <span><span class="tile-nr">[{{ nr(i) }}]</span> {{ t(p.disciplines).split(" · ").join(" | ") }}</span>
                <span>{{ p.year }}</span>
              </p>
            </div>
          </NuxtLink>
        </li>
      </ol>

      <!-- Index-Anzeige (Desktop): zeigt, wo man gerade ist -->
      <nav class="index" :class="{ 'is-on': showIndex }" aria-label="Projekt-Index">
        <ol>
          <li v-for="(p, i) in projects" :key="p.slug">
            <NuxtLink :to="`/projects/${p.slug}`" :class="{ 'is-active': activeIndex === i }" :tabindex="showIndex ? 0 : -1">
              <span class="index-nr">{{ nr(i) }}</span>
              <span class="index-name">{{ p.title }}</span>
            </NuxtLink>
          </li>
        </ol>
      </nav>
    </section>

    <!-- ============ About und Kontakt: rechte Spalte, links das feste Wort ============ -->
    <HomeAbout />
  </div>
</template>

<style scoped>
/* ---------- Intro: fest unten links (wie ein Schild hinter den Projekten) ---------- */
.intro {
  position: fixed;
  left: var(--gutter);
  right: var(--gutter);
  bottom: clamp(1.5rem, 3.2vw, 3rem);
  z-index: 0;
  pointer-events: none; /* enthält keine Links – darunterliegendes bleibt klickbar */
  color: #292b34; /* dunkles Grau wie in der Referenz */
  display: grid;
  gap: 1.1rem;
  align-items: end;
  transition: color 0.6s var(--ease-fluid);
}
/* so hoch, dass beim Laden noch kein Projekt in den Namen ragt */
.hero-space {
  height: calc(100svh + 22vh);
}
.hero-name {
  font-size: clamp(3rem, 16.5vw, 7rem);
  font-weight: 600;
  line-height: 0.9;
  letter-spacing: -0.055em;
  margin-left: -0.05em;
  text-transform: lowercase;
}
.hero-side {
  display: grid;
  gap: 0.9rem;
  align-content: end;
  max-width: 27rem;
}
.hero-role {
  text-wrap: balance; /* gleich lange Zeilen statt Flattersatz */
  font-size: clamp(1.05rem, 1.4vw, 1.4rem);
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: -0.01em;
}
@media (min-width: 768px) {
  /* Name links unten, Beschreibung startet in der Mitte – unten bündig */
  .intro {
    grid-template-columns: 1fr 1fr;
    column-gap: clamp(2rem, 4vw, 4rem);
  }
  .hero-name {
    font-size: clamp(5rem, 7.6vw, 10rem);
  }
  .hero-side {
    padding-bottom: 0.35rem;
  }
}
@media (min-width: 1024px) {
  /* Name in derselben Größe wie die Referenz (mirkoromanelli.com);
     der Text rechts reicht von der Oberkante bis zur Grundlinie von „priska kern“ */
  .intro {
    grid-template-columns: auto 1fr;
    column-gap: 6vw;
  }
  .hero-name {
    font-size: 9.85vw;
    /* genug Abstand, dass der i-Punkt von „priska“ nicht in „michelle“ ragt */
    line-height: 0.9;
  }
  .hero-side {
    position: relative;
    display: block;
    max-width: none;
    padding-bottom: 0;
  }
  .hero-role {
    /* feste Umbrüche aus dem Text (\n), drei lange Zeilen */
    white-space: pre-line;
    text-wrap: wrap;
    font-size: 1.6vw;
    line-height: 1.3;
    max-width: none;
  }
}

/* ---------- Arbeiten ---------- */
.work {
  position: relative;
  z-index: 1;
  padding-top: 0;
  padding-bottom: clamp(5rem, 12vw, 12rem);
}
.tiles {
  display: grid;
  grid-template-columns: 1fr;
  gap: 6rem;
}
.tile-link {
  display: block;
}
.tile-img {
  position: relative;
}
.tile-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: scale 0.9s var(--ease-fluid);
}
/* Hover-Ebene: Name mittig, darunter kurz worum es geht */
.tile-cap {
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 0.5rem;
  padding: 1.5rem;
  text-align: center;
  color: #fff;
  background: rgba(14, 14, 14, 0.34);
  opacity: 0;
  transition: opacity 0.5s var(--ease-fluid);
}
.tile-title {
  font-size: clamp(1.8rem, 3.2vw, 3.2rem);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: -0.03em;
  line-height: 1;
}
.ch {
  display: inline-block;
  opacity: 0;
  transform: translateY(0.35em);
  transition:
    opacity 0.45s var(--ease-fluid),
    transform 0.6s var(--ease-fluid);
  transition-delay: calc(var(--k) * 28ms);
}
.tile-sub {
  font-size: 0.95rem;
  line-height: 1.35;
  max-width: 22rem;
  opacity: 0;
  transform: translateY(0.4rem);
  transition:
    opacity 0.5s var(--ease-fluid) 0.18s,
    transform 0.6s var(--ease-fluid) 0.18s;
}
.tile-link:hover .tile-img img,
.tile-link:focus-visible .tile-img img {
  scale: 1.04;
}
.tile-link:hover .tile-cap,
.tile-link:focus-visible .tile-cap,
.tile-link:hover .ch,
.tile-link:focus-visible .ch,
.tile-link:hover .tile-sub,
.tile-link:focus-visible .tile-sub {
  opacity: 1;
  transform: none;
}
/* Touch-Geräte haben kein Hover: Name dort dauerhaft zeigen */
@media (hover: none) {
  .tile-cap {
    opacity: 1;
    background: linear-gradient(to top, rgba(10, 10, 10, 0.5), rgba(10, 10, 10, 0) 60%);
    place-content: end start;
    justify-items: start;
    text-align: left;
    padding: 1rem 1.1rem;
  }
  .tile-title {
    font-size: 1.6rem;
  }
  .ch {
    opacity: 1;
    transform: none;
  }
  .tile-sub {
    display: none;
  }
}
.tile-meta {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 0.7rem;
}
.tile-nr {
  margin-right: 0.3rem;
}
@media (max-width: 767px) {
  .tile--a,
  .tile--c {
    width: 84%;
  }
  .tile--b,
  .tile--d {
    width: 78%;
    margin-left: auto;
  }
}
@media (min-width: 768px) {
  .tiles {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: 1.5rem;
    row-gap: clamp(5rem, 9vw, 9rem);
    padding-right: 4.5rem;
  }
  /* jedes Projekt in eigener Zeile, abwechselnd links / rechts versetzt */
  .tile--a { grid-column: 2 / span 5; }
  .tile--b { grid-column: 7 / span 5; }
  .tile--c { grid-column: 3 / span 4; }
  .tile--d { grid-column: 6 / span 6; }
}

/* ---------- Index-Anzeige ---------- */
.index {
  display: none;
}
@media (min-width: 768px) {
  .index {
    display: block;
    position: fixed;
    right: var(--gutter);
    top: 50%;
    transform: translateY(-50%);
    z-index: 30;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.4s var(--ease-fluid);
  }
  .index.is-on {
    opacity: 1;
    pointer-events: auto;
  }
  .index ol {
    display: grid;
    gap: 0.35rem;
    justify-items: end;
  }
  .index a {
    display: flex;
    align-items: baseline;
    gap: 0.5rem;
    font-size: 0.75rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--color-muted);
    transition: color 0.3s var(--ease-fluid);
  }
  .index-name {
    max-width: 0;
    overflow: hidden;
    white-space: nowrap;
    transition: max-width 0.5s var(--ease-fluid);
    order: -1;
  }
  .index a.is-active,
  .index a:hover {
    color: var(--color-ink);
  }
  .index a.is-active .index-name,
  .index a:hover .index-name,
  .index a:focus-visible .index-name {
    max-width: 10rem;
  }
  .index a.is-active .index-nr::before {
    content: "[";
  }
  .index a.is-active .index-nr::after {
    content: "]";
  }
}

/* ---------- Großes Wort links: Name → about → contact ---------- */
.hero-name {
  display: grid;
}
.hero-word {
  grid-area: 1 / 1;
  align-self: end;
  transition: opacity 0.8s var(--ease-fluid), transform 0.9s var(--ease-fluid);
}
.hero-word--about,
.hero-word--contact {
  opacity: 0;
  transform: translateY(0.12em);
}
.intro.is-about .hero-word--name,
.intro.is-contact .hero-word--name,
.intro.is-contact .hero-word--about {
  opacity: 0;
  transform: translateY(-0.08em);
}
.intro.is-about .hero-word--about,
.intro.is-contact .hero-word--contact {
  opacity: 1;
  transform: none;
}
.hero-side {
  transition: opacity 0.6s var(--ease-fluid);
}
.intro.is-about .hero-side,
.intro.is-contact .hero-side {
  opacity: 0;
}
@media (prefers-reduced-motion: reduce) {
  .hero-word,
  .hero-side {
    transition: none;
  }
}
</style>
