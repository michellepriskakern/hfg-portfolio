<script setup lang="ts">
import { findProject } from "~/content/projects";
import { site } from "~/content/site";
import type { Img } from "~/content/types";

const route = useRoute();
const { t, lang } = useLang();

const project = findProject(String(route.params.slug));
if (!project) {
  throw createError({ statusCode: 404, statusMessage: "Page not found", fatal: true });
}

const nr = (i: number) => String(i + 1).padStart(2, "0");

useSeoMeta({
  title: () => `${project.title}: ${t(project.subtitle)} | Michelle Kern`,
  description: () => t(project.seoDescription),
  ogTitle: () => `${project.title}: ${t(project.subtitle)}`,
  ogDescription: () => t(project.seoDescription),
  ogImage: `https://www.michellekern.de${project.cover.src}`,
});

/* --- Kapitel-Index: zeigt, wo man gerade ist --- */
/* Abschnitte für den Index links: Einstieg, Problem, Leitfrage, Kapitel, Rückblick */
const sections = computed(() => [
  /* Kurzfassung nur, wenn es keinen Problem-Abschnitt gibt – sonst doppelt */
  ...(project.intro || !project.problem ? [{ id: "intro", nav: t(project.intro ? site.ui.project : site.ui.summary) }] : []),
  ...(project.problem ? [{ id: "problem", nav: t(site.ui.problem) }] : []),
  ...(!project.hideQuestion && !project.questionAfter && !project.questionParent ? [{ id: "question", nav: t(project.questionLabel ?? site.ui.questionZero) }] : []),
  ...project.chapters.flatMap((c) => [
    ...(c.sub ? [] : [{ id: c.id, nav: t(c.nav) }]),
    ...(!project.hideQuestion && c.id === project.questionAfter && !project.questionParent ? [{ id: "question", nav: t(project.questionLabel ?? site.ui.questionZero) }] : []),
  ]),
  ...(project.youtubeId && !project.heroVideo ? [{ id: "video", nav: t(site.ui.video) }] : []),
  ...(project.learnings?.length ? [{ id: "learnings", nav: t(site.ui.learningsLabel) }] : []),
]);
/* Übergeordnetes Kapitel eines Unterabschnitts: das letzte Kapitel davor ohne sub */
const parentOf = (id: string) => {
  const i = project.chapters.findIndex((c) => c.id === id);
  for (let k = i - 1; k >= 0; k--) if (!project.chapters[k].sub) return project.chapters[k].id;
  return undefined;
};
const activeChapter = ref(project.intro || !project.problem ? "intro" : "problem");
/* Mitlaufende Anzeige erst, wenn der Kopf aus dem Bild ist */
const pastHead = ref(false);
let io: IntersectionObserver | undefined;

const onScroll = () => {
  pastHead.value = window.scrollY > window.innerHeight * 0.75;
};

onMounted(() => {
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        /* Unterabschnitte melden ihr übergeordnetes Kapitel */
        if (e.isIntersecting) activeChapter.value = (e.target as HTMLElement).dataset.parent || (e.target as HTMLElement).id;
      }
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
  );
  document.querySelectorAll<HTMLElement>("[data-chapter]").forEach((el) => io?.observe(el));
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  /* Platz für die mitlaufende Abschnittsanzeige beim Springen per Anker */
  document.documentElement.style.scrollPaddingTop = "calc(var(--nav-h) + 4.5rem)";
});

/* --- Große Ansicht: Klick aufs Bild öffnet sie, Wischen, Pfeile oder ←/→ blättern, Esc schließt --- */
const zoom = ref<{ images: Img[]; index: number } | null>(null);
const zoomImg = computed(() => (zoom.value ? zoom.value.images[zoom.value.index] : null));
const openZoom = (images: Img[], index: number) => {
  const real = images.filter((im) => !im.placeholder);
  const i = real.indexOf(images[index]);
  if (i >= 0) zoom.value = { images: real, index: i };
};
const step = (d: number) => {
  if (!zoom.value) return;
  const n = zoom.value.images.length;
  zoom.value = { ...zoom.value, index: (zoom.value.index + d + n) % n };
};
const onKey = (e: KeyboardEvent) => {
  if (e.key === "Escape") zoom.value = null;
  if (e.key === "ArrowRight") step(1);
  if (e.key === "ArrowLeft") step(-1);
};
/* Wischen in der großen Ansicht */
let touchX = 0;
let touchY = 0;
let swiped = false;
const onTouchStart = (e: TouchEvent) => {
  touchX = e.touches[0].clientX;
  touchY = e.touches[0].clientY;
  swiped = false;
};
const onTouchEnd = (e: TouchEvent) => {
  const dx = e.changedTouches[0].clientX - touchX;
  const dy = e.changedTouches[0].clientY - touchY;
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
    swiped = true;
    step(dx < 0 ? 1 : -1);
  }
};
const closeZoom = () => {
  if (swiped) {
    swiped = false;
    return;
  }
  zoom.value = null;
};
watch(zoom, (z) => {
  if (!import.meta.client) return;
  document.documentElement.style.overflow = z ? "hidden" : "";
  if (z) window.addEventListener("keydown", onKey);
  else window.removeEventListener("keydown", onKey);
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", onKey);
  document.documentElement.style.overflow = "";
  document.documentElement.style.scrollPaddingTop = "";
  io?.disconnect();
  window.removeEventListener("scroll", onScroll);
});
</script>

<template>
  <article v-if="project" class="project" :style="{ '--p-color': project.color ?? 'var(--color-ink)' }">
    <!-- Mitlaufende Anzeige: nur Projekttitel (Abschnitt steht im Index links) -->
    <div class="p-sticky" :class="{ 'is-on': pastHead }" aria-hidden="true">
      <div class="wrap p-sticky-inner">
        <span class="p-sticky-title">{{ project.title }}</span>
      </div>
    </div>


    <!-- ============ Kopf ============ -->
    <header class="wrap p-head">

      <div class="p-head-inner">
      <h1 class="p-title" :style="project.color ? { color: project.color } : undefined">{{ project.title }}</h1>
      <p class="p-sub">{{ t(project.subtitle) }}</p>

      <dl class="p-meta">
        <div>
          <dt class="label bracket">{{ t(site.ui.duration) }}</dt>
          <dd>{{ t(project.duration) }}</dd>
        </div>
        <div>
          <dt class="label bracket">{{ t(site.ui.team) }}</dt>
          <dd>
            <template v-for="(m, i) in project.team" :key="m.name">
              <span class="p-member"><a v-if="m.url" :href="m.url" target="_blank" rel="noopener" class="link-u">{{ m.name }}<HoverArrow class="hover-arrow--inline hover-arrow--text p-team-arrow" /></a><span v-else>{{ m.name }}</span><span v-if="i < project.team.length - 1">,</span></span>{{ i < project.team.length - 1 ? " " : "" }}
            </template>
          </dd>
        </div>
        <div>
          <dt class="label bracket">{{ t(site.ui.tools) }}</dt>
          <dd>{{ project.tools.join(", ") }}</dd>
        </div>
        <div>
          <dt class="label bracket">{{ t(site.ui.focus) }}</dt>
          <dd>{{ project.focus.map((f) => t(f)).join(", ") }}</dd>
        </div>
      </dl>
      </div>
    </header>

    <!-- Header: Video (Klick zum Laden) oder Bild -->
    <figure v-if="project.heroVideo && project.youtubeId" class="wrap p-hero">
      <VideoEmbed :id="project.youtubeId" :title="project.title + ' Video'" :poster="project.videoPoster ?? project.hero.src" direct />
    </figure>
    <figure v-else class="wrap p-hero">
      <div class="img-frame p-hero-frame">
        <img v-parallax="0.07" :src="project.hero.src" :width="project.hero.w" :height="project.hero.h" :alt="t(project.hero.alt)" fetchpriority="high" />
      </div>
      <p v-if="project.hero.caption" class="label p-cap">{{ t(project.hero.caption) }}</p>
    </figure>

    <!-- ============ Inhalt: Index links, Spalte rechts (Aufbau nach timbluthardt.de/spot) ============ -->
    <div class="wrap p-body">
      <nav class="p-index" :aria-label="t(site.ui.process)">
        <ol>
          <li v-for="(sec, i) in sections" :key="sec.id">
            <a :href="'#' + sec.id" :class="{ 'is-active': activeChapter === sec.id }" :aria-current="activeChapter === sec.id ? 'step' : undefined">
              <span class="p-index-nr">{{ nr(i) }}</span>
              <span>{{ sec.nav }}</span>
            </a>
          </li>
        </ol>
      </nav>

      <div class="p-col">
        <!-- Worum es geht -->
        <section v-if="project.intro || !project.problem" id="intro" data-chapter class="blk">
          <header class="blk-head">
            <p class="label bracket">{{ t(project.intro ? site.ui.project : site.ui.summary) }}</p>
            <h2 class="blk-title">{{ project.intro ? t(project.intro.title) : t(site.ui.introTitle) }}</h2>
          </header>
          <div class="blk-text" v-reveal>
            <template v-if="project.intro">
              <p v-for="(para, k) in project.intro.text" :key="k">{{ t(para) }}</p>
            </template>
            <p v-else>{{ t(project.summary) }}</p>
          </div>
        </section>

        <!-- Problem: warum das Thema relevant ist -->
        <section v-if="project.problem" id="problem" data-chapter class="blk">
          <header class="blk-head">
            <p class="label bracket">{{ t(site.ui.problem) }}</p>
            <h2 class="blk-title">{{ t(site.ui.problemTitle) }}</h2>
          </header>
          <div class="blk-text" v-reveal>
            <p v-for="(para, k) in project.problem.text" :key="k">{{ t(para) }}</p>
          </div>
        </section>

        <!-- Leitfrage / Question Zero (ohne questionAfter direkt nach dem Problem) -->
        <section v-if="!project.hideQuestion && !project.questionAfter" id="question" data-chapter :data-parent="project.questionParent" class="blk">
          <header class="blk-head">
            <p class="label bracket">{{ t(project.questionLabel ?? site.ui.questionZero) }}</p>
            <h2 class="blk-title">{{ t(project.questionLabel ?? site.ui.questionTitle) }}</h2>
          </header>
          <p v-reveal class="blk-full statement">„{{ t(project.questionZero ?? project.challenge) }}“</p>
        </section>

        <!-- Kapitel -->
        <template v-for="c in project.chapters" :key="c.id">
        <section :id="c.id" data-chapter :data-parent="c.sub ? parentOf(c.id) : undefined" class="blk">
          <header class="blk-head">
            <p class="label bracket">{{ t(c.nav) }}</p>
            <h2 class="blk-title">{{ t(c.title) }}</h2>
          </header>

          <div class="blk-text" v-reveal>
            <p v-for="(para, k) in c.text" :key="k">{{ t(para) }}</p>
            <div v-if="c.methods?.length" class="blk-methods">
              <h3 class="label">{{ t(site.ui.methods) }}</h3>
              <ul class="chips">
                <li v-for="(m, k) in c.methods" :key="k" class="chip">{{ t(m) }}</li>
              </ul>
            </div>
          </div>

          <div v-if="c.insights?.length" class="blk-full">
            <h3 class="label">{{ t(site.ui.insights) }}</h3>
            <ul class="insights">
              <li v-for="(ins, k) in c.insights" :key="k" v-reveal="k * 80" class="insight">
                <span class="label">{{ nr(k) }}</span>
                <h4 class="insight-title">{{ t(ins.title) }}</h4>
                <p>{{ t(ins.text) }}</p>
              </li>
            </ul>
          </div>

          <blockquote v-if="c.quote" v-reveal class="blk-full statement statement--quote">
            <p>„{{ t(c.quote.text) }}“</p>
            <footer v-if="c.quote.source" class="label">{{ t(c.quote.source) }}</footer>
          </blockquote>

          <ImageSlider v-if="c.images && c.images.length > 1" v-reveal class="blk-full" :images="c.images" @open="(i) => openZoom(c.images!, i)" />
          <div v-else-if="c.images?.length" class="blk-full figures figures--single">
            <figure v-for="(img, k) in c.images" :key="img.src" v-reveal>
              <div class="img-frame" :class="{ zoomable: !img.placeholder }" @click="!img.placeholder && openZoom(c.images!, k)">
                <div v-if="img.placeholder" class="img-placeholder" :style="{ aspectRatio: img.w + ' / ' + img.h }" role="img" :aria-label="t(img.alt)">
                  <span>{{ t(img.alt) }}</span>
                </div>
                <LoopVideo v-else-if="img.video" :src="img.video" :poster="img.src" :w="img.w" :h="img.h" :label="t(img.alt)" />
                <img v-else :src="img.src" :width="img.w" :height="img.h" :alt="t(img.alt)" loading="lazy" />
              </div>
              <figcaption v-if="img.caption" class="p-cap">{{ t(img.caption) }}</figcaption>
            </figure>
          </div>

          <div v-if="c.after?.length" v-reveal class="blk-text blk-after">
            <p v-for="(para, k) in c.after" :key="k">{{ t(para) }}</p>
          </div>
        </section>
        <section v-if="!project.hideQuestion && c.id === project.questionAfter" id="question" data-chapter :data-parent="project.questionParent" class="blk">
          <header class="blk-head">
            <p class="label bracket">{{ t(project.questionLabel ?? site.ui.questionZero) }}</p>
            <h2 class="blk-title">{{ t(project.questionLabel ?? site.ui.questionTitle) }}</h2>
          </header>
          <p v-reveal class="blk-full statement">„{{ t(project.questionZero ?? project.challenge) }}“</p>
        </section>
        </template>

        <section v-if="project.youtubeId && !project.heroVideo" id="video" data-chapter class="blk">
          <header class="blk-head">
            <p class="label bracket">{{ t(site.ui.video) }}</p>
            <h2 class="blk-title">{{ project.title }} {{ lang === "de" ? "im Film" : "on film" }}</h2>
          </header>
          <div class="blk-full">
            <VideoEmbed :id="project.youtubeId" :title="project.title + ' Video'" :poster="project.cover.src" />
          </div>
        </section>

        <section v-if="project.learnings?.length" id="learnings" data-chapter class="blk">
          <header class="blk-head">
            <p class="label bracket">{{ t(site.ui.learningsLabel) }}</p>
            <h2 class="blk-title">{{ t(site.ui.learnings) }}</h2>
          </header>
          <ol class="blk-text learnings">
            <li v-for="(l, k) in project.learnings" :key="k" v-reveal="k * 80">
              <span class="label">{{ nr(k) }}</span>
              <p>{{ t(l) }}</p>
            </li>
          </ol>
        </section>
      </div>
    </div>

    <NextProjects :current="project.slug" />


    <BackToTop />

    <Teleport to="body">
      <Transition name="lb">
        <div
          v-if="zoom && zoomImg"
          class="lightbox"
          role="dialog"
          aria-modal="true"
          :aria-label="t(zoomImg.alt)"
          @click="closeZoom"
          @touchstart.passive="onTouchStart"
          @touchend="onTouchEnd"
        >
          <video v-if="zoomImg.video" :key="zoomImg.video" class="lightbox-video" :src="zoomImg.video" :poster="zoomImg.src" :aria-label="t(zoomImg.alt)" autoplay muted loop playsinline @click.stop />
          <img v-else :key="zoomImg.src" :src="zoomImg.src" :alt="t(zoomImg.alt)" draggable="false" />
          <button type="button" class="lightbox-close" :aria-label="lang === 'de' ? 'Schließen' : 'Close'" @click.stop="zoom = null">
            <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M2 2 L18 18 M18 2 L2 18" /></svg>
          </button>
          <template v-if="zoom.images.length > 1">
            <button type="button" class="lightbox-arrow lightbox-arrow--prev" :aria-label="lang === 'de' ? 'Vorheriges Bild' : 'Previous image'" @click.stop="step(-1)"><svg viewBox="0 0 32 16" aria-hidden="true" focusable="false"><path d="M1 8 H30 M23 1 L30 8 L23 15" /></svg></button>
            <button type="button" class="lightbox-arrow lightbox-arrow--next" :aria-label="lang === 'de' ? 'Nächstes Bild' : 'Next image'" @click.stop="step(1)"><svg viewBox="0 0 32 16" aria-hidden="true" focusable="false"><path d="M1 8 H30 M23 1 L30 8 L23 15" /></svg></button>
            <span class="lightbox-count">{{ zoom.index + 1 }} / {{ zoom.images.length }}</span>
          </template>
        </div>
      </Transition>
    </Teleport>
  </article>
</template>

<style scoped>
/* ---------- Mitlaufende Abschnittsanzeige ---------- */
.p-sticky {
  position: fixed;
  inset: var(--nav-h) 0 auto 0;
  z-index: 45;
  background: var(--color-paper);
  pointer-events: none;
  opacity: 0;
  transform: translateY(-0.5rem);
  transition: opacity 0.35s var(--ease-fluid), transform 0.45s var(--ease-fluid);
}
.p-sticky.is-on {
  opacity: 1;
  transform: none;
}
.p-sticky-inner {
  display: flex;
  align-items: baseline;
  gap: 1rem;
  padding-top: 0.35rem;
  padding-bottom: 0.85rem;
}
.p-sticky-title {
  font-size: clamp(1.4rem, 2.2vw, 2rem);
  font-weight: 600;
  letter-spacing: -0.04em;
  line-height: 1;
  color: var(--p-color);
}


/* ---------- Kopf ---------- */
/* Kopf füllt den ersten Bildschirm, Text sitzt unten – das Video kommt erst beim Scrollen */
.p-head {
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding-top: calc(var(--nav-h) + 2rem);
  padding-bottom: clamp(1.5rem, 3.2vw, 3rem);
}
/* großer freier Raum über dem Titel */
.p-head-inner {
}
/* gleiche Größe wie „michelle priska kern“ auf der Startseite */
.p-title {
  font-size: clamp(3rem, 16.5vw, 7rem);
  font-weight: 600;
  line-height: 0.9;
  letter-spacing: -0.055em;
  margin-left: -0.05em;
  overflow-wrap: anywhere;
}
@media (min-width: 768px) {
  .p-title {
    font-size: clamp(5rem, 7.6vw, 10rem);
  }
}
@media (min-width: 1024px) {
  .p-title {
    font-size: 9.85vw;
  }
}
/* Pfeil direkt am Namen, mit etwas Luft zum Komma */
/* Namen nie zwischen Vor- und Nachname umbrechen */
.p-member {
  white-space: nowrap;
}
.p-team-arrow {
  margin-left: 0.1em;
  margin-right: 0.2em;
}
.p-sub {
  margin-top: 0.6rem;
  font-size: clamp(1.25rem, 2.3vw, 2.25rem);
  font-weight: 400;
  line-height: 1.15;
  letter-spacing: -0.015em;
  color: var(--color-muted);
  max-width: 34ch;
}
.p-meta {
  margin-top: clamp(3rem, 7vw, 6.25rem);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem 1.5rem;
  font-size: 0.95rem;
  line-height: 1.4;
}
.p-meta dd {
  margin-top: 0.3rem;
}
@media (min-width: 900px) {
  .p-meta {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    column-gap: clamp(1.5rem, 2.5vw, 2.5rem);
  }
}

.p-hero {
  margin-top: 0;
}
.p-hero-frame {
  aspect-ratio: 16 / 9;
}
.p-hero-frame img {
  width: 100%;
  height: 120%;
  translate: 0 -8.33%;
  object-fit: cover;
}
.p-cap {
  margin-top: 0.6rem;
  text-transform: none;
  letter-spacing: 0;
  font-size: 0.82rem;
}
@media (max-width: 767px) {
  .p-hero-frame {
    aspect-ratio: 4 / 3;
  }
}

/* ---------- Inhalt: Aufbau nach timbluthardt.de/spot ----------
   Links Überschrift, rechts Fließtext (18 px), Bilder und Leitsätze über die ganze Spalte. */
.p-body {
  margin-top: clamp(4.5rem, 9vw, 8rem);
  display: grid;
  gap: 2rem;
}
.p-index {
  display: none;
}
.p-col {
  display: grid;
  gap: clamp(4.5rem, 9vw, 7rem);
  width: 100%;
  max-width: 60rem;
  justify-self: center;
}
.blk {
  display: grid;
  gap: 1.25rem 2rem;
  align-items: start;
}
/* Größen wie bei timbluthardt.de/spot: Überschrift 34 px leicht, Text 18/27 px, Leitsatz 22/33 px */
.blk-title {
  margin-top: 0.6rem;
  font-size: 2.125rem;
  font-weight: 300;
  line-height: 1.2;
  letter-spacing: -0.01em;
  text-wrap: balance;
}
.blk-text {
  display: grid;
  gap: 1.5rem;
  font-size: 1.125rem;
  line-height: 1.5;
  max-width: 36rem;
}
@media (max-width: 599px) {
  .blk-title {
    font-size: 1.75rem;
  }
}
.blk-full {
  margin-top: clamp(0.25rem, 1vw, 0.75rem);
}
@media (min-width: 900px) {
  .blk {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }
  .blk-head {
    grid-column: 1;
  }
  .blk-text {
    grid-column: 2;
  }
  .blk-full {
    grid-column: 1 / -1;
  }
}

/* Text unter den Bildern, rechts ohne Überschrift */
.blk-after {
  margin-top: clamp(0.25rem, 1vw, 0.75rem);
}

/* Leitsatz über die ganze Breite – Question Zero und Zitate */
.statement {
  font-size: 1.375rem;
  font-weight: 500;
  line-height: 1.5;
  letter-spacing: -0.01em;
  text-align: center;
  text-wrap: balance;
  max-width: 48rem;
  justify-self: center;
}
.statement--quote footer {
  margin-top: 0.9rem;
}

/* Zahl/Fakt zum Problem */
.blk-methods {
  margin-top: 0.6rem;
}
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-top: 0.7rem;
}
.insights {
  display: grid;
  gap: 1.5rem 2rem;
  margin-top: 0.9rem;
}
.insight {
  display: grid;
  gap: 0.4rem;
  align-content: start;
}
.insight-title {
  font-size: 1.125rem;
  font-weight: 500;
  line-height: 1.5;
}
.insight p {
  color: #3d3c39;
  font-size: 1.125rem;
  line-height: 1.5;
}
@media (min-width: 700px) {
  .insights {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.figures {
  display: grid;
  gap: 1.25rem;
  align-items: start;
}
.figures img {
  width: 100%;
}
/* Einzelbilder passen immer ganz auf den Bildschirm (wie in der Galerie):
   höchstens 78 % der Fensterhöhe, hohe Bilder sitzen mittig */
.figures--single figure {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.figures--single .img-frame {
  max-width: 100%;
}
.figures--single .img-frame:has(.img-placeholder),
.figures--single .img-frame:has(video) {
  width: 100%;
}
.figures--single img {
  width: auto;
  max-width: 100%;
  max-height: 78vh;
  height: auto;
}
.p-cap {
  margin-top: 0.6rem;
  color: var(--color-muted);
  font-size: 0.95rem;
}
@media (min-width: 700px) {
  .figures {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .figures--single {
    grid-template-columns: minmax(0, 1fr);
  }
}

.learnings {
  list-style: none;
}
.learnings li {
  display: grid;
  grid-template-columns: 2rem 1fr;
  align-items: baseline;
}

/* Desktop: Index links, bleibt beim Scrollen stehen */
@media (min-width: 1024px) {
  .p-body {
    grid-template-columns: 13rem minmax(0, 1fr);
    gap: 2rem;
    align-items: start;
  }
  .p-index {
    display: block;
    position: sticky;
    top: calc(var(--nav-h) + 6rem);
  }
  .p-index ol {
    display: grid;
    gap: 0.15rem;
  }
  .p-index a {
    display: flex;
    gap: 0.75rem;
    padding: 0.3rem 0;
    font-size: 1rem;
    color: var(--color-muted);
    transition: color 0.3s var(--ease-fluid), transform 0.4s var(--ease-fluid);
  }
  .p-index-nr {
    font-size: 0.72rem;
    letter-spacing: 0.08em;
    min-width: 1.6rem;
    padding-top: 0.15rem;
  }
  .p-index a:hover,
  .p-index a.is-active {
    color: var(--color-ink);
  }
  .p-index a.is-active {
    transform: translateX(0.5rem);
    color: var(--p-color);
    font-weight: 600;
  }
  .p-index a.is-active .p-index-nr::before {
    content: "[";
  }
  .p-index a.is-active .p-index-nr::after {
    content: "]";
  }  /* Label über der Überschrift steht schon im Index links – auf dem Desktop ausblenden */
  .blk-head .label {
    display: none;
  }
  .blk-title {
    margin-top: 0;
  }
}

/* ---------- Bilder vergrößern ---------- */
.zoomable {
  cursor: zoom-in;
}
</style>

<style>
/* Große Ansicht liegt per Teleport im body, daher nicht scoped */
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(1rem, 4vw, 3rem) clamp(1rem, 6vw, 5rem);
  background: rgba(255, 255, 255, 0.97);
  cursor: zoom-out;
  touch-action: pan-y;
}
.lightbox img,
.lightbox-video {
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  user-select: none;
}
.lightbox-close,
.lightbox-arrow {
  position: absolute;
  display: flex;
  padding: 0.75rem;
  border: 0;
  background: none;
  color: var(--color-ink);
  cursor: pointer;
}
.lightbox-close {
  top: 0.75rem;
  right: 0.75rem;
}
.lightbox-close svg {
  width: 20px;
  height: 20px;
}
.lightbox-arrow {
  top: 50%;
  transform: translateY(-50%);
  transition: transform 0.35s var(--ease-fluid);
}
.lightbox-arrow svg {
  width: 32px;
  height: 16px;
}
.lightbox-close path,
.lightbox-arrow path {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
}
.lightbox-arrow--prev {
  left: clamp(0.25rem, 1.5vw, 1.5rem);
}
.lightbox-arrow--prev svg {
  transform: scaleX(-1);
}
.lightbox-arrow--next {
  right: clamp(0.25rem, 1.5vw, 1.5rem);
}
.lightbox-arrow--next:hover {
  transform: translate(3px, -50%);
}
.lightbox-arrow--prev:hover {
  transform: translate(-3px, -50%);
}
@media (hover: none) {
  .lightbox-arrow {
    display: none;
  }
}
.lightbox-count {
  position: absolute;
  bottom: 1rem;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.85rem;
  color: var(--color-muted);
}
.lb-enter-active,
.lb-leave-active {
  transition: opacity 0.2s ease;
}
.lb-enter-from,
.lb-leave-to {
  opacity: 0;
}
</style>

