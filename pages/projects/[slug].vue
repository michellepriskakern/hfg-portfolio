<script setup lang="ts">
import { findProject } from "~/content/projects";
import { site } from "~/content/site";

const route = useRoute();
const { t, lang } = useLang();

const project = findProject(String(route.params.slug));
if (!project) {
  throw createError({ statusCode: 404, statusMessage: "Page not found", fatal: true });
}

const nr = (i: number) => String(i + 1).padStart(2, "0");

useSeoMeta({
  title: () => `${project.title} – ${t(project.subtitle)} | Michelle Kern`,
  description: () => t(project.seoDescription),
  ogTitle: () => `${project.title} – ${t(project.subtitle)}`,
  ogDescription: () => t(project.seoDescription),
  ogImage: `https://www.michellekern.de${project.cover.src}`,
});

/* --- Kapitel-Index: zeigt, wo man gerade ist --- */
const activeChapter = ref(project.chapters[0]?.id ?? "");
const progress = ref(0);
let io: IntersectionObserver | undefined;

const onScroll = () => {
  const doc = document.documentElement;
  const max = doc.scrollHeight - window.innerHeight;
  progress.value = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
};

onMounted(() => {
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) activeChapter.value = (e.target as HTMLElement).id;
      }
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
  );
  document.querySelectorAll<HTMLElement>("[data-chapter]").forEach((el) => io?.observe(el));
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
});

onBeforeUnmount(() => {
  io?.disconnect();
  window.removeEventListener("scroll", onScroll);
});
</script>

<template>
  <article v-if="project" class="project">
    <div class="progress" aria-hidden="true"><span :style="{ transform: `scaleX(${progress})` }" /></div>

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
              <a v-if="m.url" :href="m.url" target="_blank" rel="noopener" class="link-u">{{ m.name }}<HoverArrow class="hover-arrow--inline hover-arrow--text p-team-arrow" /></a>
              <span v-else>{{ m.name }}</span><span v-if="i < project.team.length - 1">, </span>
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
      <VideoEmbed :id="project.youtubeId" :title="project.title + ' – Video'" :poster="project.videoPoster ?? project.hero.src" direct />
      <figcaption class="p-context">
        <span class="label bracket">{{ t(site.ui.context) }}</span>
        <span>{{ t(project.context) }}</span>
      </figcaption>
    </figure>
    <figure v-else class="wrap p-hero">
      <div class="img-frame p-hero-frame">
        <img v-parallax="0.07" :src="project.hero.src" :width="project.hero.w" :height="project.hero.h" :alt="t(project.hero.alt)" fetchpriority="high" />
      </div>
      <p v-if="project.hero.caption" class="label p-cap">{{ t(project.hero.caption) }}</p>
      <figcaption class="p-context">
        <span class="label bracket">{{ t(site.ui.context) }}</span>
        <span>{{ t(project.context) }}</span>
      </figcaption>
    </figure>

    <!-- ============ Kurzfassung ============ -->
    <section class="wrap p-intro">
      <div class="p-grid">
        <h2 class="label bracket">{{ t(site.ui.summary) }}</h2>
        <p v-reveal class="lead">{{ t(project.summary) }}</p>
      </div>
      <div class="p-grid p-challenge-row">
        <h2 class="label bracket">{{ t(site.ui.challenge) }}</h2>
        <blockquote v-reveal class="p-challenge">
          <p class="serif p-challenge-text">{{ t(project.challenge) }}</p>
        </blockquote>
      </div>

      <!-- Prozess auf einen Blick -->
      <div class="p-grid p-steps-row">
        <h2 class="label bracket">{{ t(site.ui.process) }}</h2>
        <ol class="p-steps">
          <li v-for="(c, i) in project.chapters" :key="c.id">
            <a :href="'#' + c.id" class="p-step">
              <span class="label">{{ nr(i) }}</span>
              <span class="p-step-name">{{ t(c.nav) }}</span>
            </a>
          </li>
        </ol>
      </div>
    </section>

    <!-- ============ Kapitel ============ -->
    <div class="wrap p-body">
      <nav class="p-index" :aria-label="t(site.ui.process)">
        <ol>
          <li v-for="(c, i) in project.chapters" :key="c.id">
            <a :href="'#' + c.id" :class="{ 'is-active': activeChapter === c.id }" :aria-current="activeChapter === c.id ? 'step' : undefined">
              <span class="p-index-nr">{{ nr(i) }}</span>
              <span>{{ t(c.nav) }}</span>
            </a>
          </li>
        </ol>
      </nav>

      <div class="p-chapters">
        <section v-for="(c, i) in project.chapters" :id="c.id" :key="c.id" data-chapter class="chapter">
          <header class="chapter-head">
            <span class="chapter-nr serif" aria-hidden="true">{{ nr(i) }}</span>
            <div>
              <p class="label bracket">{{ t(c.nav) }}</p>
              <h2 class="h-lg chapter-title">{{ t(c.title) }}</h2>
            </div>
          </header>

          <div class="chapter-text" v-reveal>
            <p v-for="(para, k) in c.text" :key="k">{{ t(para) }}</p>
          </div>

          <div v-if="c.methods?.length" class="chapter-block">
            <h3 class="label">{{ t(site.ui.methods) }}</h3>
            <ul class="chips">
              <li v-for="(m, k) in c.methods" :key="k" class="chip">{{ t(m) }}</li>
            </ul>
          </div>

          <div v-if="c.insights?.length" class="chapter-block">
            <h3 class="label">{{ t(site.ui.insights) }}</h3>
            <ul class="insights">
              <li v-for="(ins, k) in c.insights" :key="k" v-reveal="k * 80" class="insight">
                <span class="label">{{ nr(k) }}</span>
                <h4 class="insight-title">{{ t(ins.title) }}</h4>
                <p>{{ t(ins.text) }}</p>
              </li>
            </ul>
          </div>

          <blockquote v-if="c.quote" v-reveal class="chapter-quote">
            <p class="serif-i">„{{ t(c.quote.text) }}“</p>
            <footer v-if="c.quote.source" class="label">— {{ t(c.quote.source) }}</footer>
          </blockquote>

          <div v-if="c.images?.length" class="figures" :class="{ 'figures--single': c.images.length === 1 }">
            <figure v-for="img in c.images" :key="img.src" v-reveal>
              <div class="img-frame">
                <img :src="img.src" :width="img.w" :height="img.h" :alt="t(img.alt)" loading="lazy" />
              </div>
              <figcaption v-if="img.caption" class="label p-cap">{{ t(img.caption) }}</figcaption>
            </figure>
          </div>
        </section>

        <section v-if="project.youtubeId && !project.heroVideo" id="video" class="chapter">
          <header class="chapter-head">
            <span class="chapter-nr serif" aria-hidden="true">▶</span>
            <div>
              <p class="label bracket">{{ t(site.ui.video) }}</p>
              <h2 class="h-lg chapter-title">{{ project.title }} {{ lang === "de" ? "im Film" : "on film" }}</h2>
            </div>
          </header>
          <VideoEmbed :id="project.youtubeId" :title="project.title + ' – Video'" :poster="project.cover.src" />
        </section>

        <section v-if="project.learnings?.length" class="chapter">
          <header class="chapter-head">
            <span class="chapter-nr serif" aria-hidden="true">+</span>
            <div>
              <p class="label bracket">{{ t(site.ui.learningsLabel) }}</p>
              <h2 class="h-lg chapter-title">{{ t(site.ui.learnings) }}</h2>
            </div>
          </header>
          <ol class="learnings">
            <li v-for="(l, k) in project.learnings" :key="k" v-reveal="k * 80">
              <span class="label">{{ nr(k) }}</span>
              <p class="lead">{{ t(l) }}</p>
            </li>
          </ol>
        </section>
      </div>
    </div>

    <NextProjects :current="project.slug" />
  </article>
</template>

<style scoped>
.progress {
  position: fixed;
  inset: var(--nav-h) 0 auto 0;
  height: 2px;
  z-index: 49;
  pointer-events: none;
}
.progress span {
  display: block;
  height: 100%;
  background: var(--color-accent);
  transform-origin: left;
  transform: scaleX(0);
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
.p-context {
  margin-top: 0.9rem;
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.3rem 1rem;
  font-size: 0.95rem;
  line-height: 1.4;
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

/* ---------- Kurzfassung ---------- */
.p-intro {
  margin-top: clamp(3.5rem, 8vw, 7rem);
  display: grid;
  gap: clamp(2.5rem, 5vw, 4.5rem);
}
.p-grid {
  display: grid;
  gap: 0.9rem;
}
.p-grid .lead {
  max-width: 46rem;
}
.p-challenge {
  max-width: 46rem;
}
.p-challenge-text {
  font-size: clamp(1.4rem, 2.4vw, 2.1rem);
  line-height: 1.2;
}
.p-steps {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.6rem;
}
.p-step {
  display: grid;
  gap: 0.25rem;
  height: 100%;
  padding: 0.2rem 0;
  transition: color 0.3s var(--ease-fluid);
}
.p-step:hover {
  color: var(--color-accent);
}
.p-step-name {
  font-weight: 500;
  line-height: 1.2;
}
@media (min-width: 900px) {
  .p-grid {
    grid-template-columns: 1fr 3fr;
    gap: 1.5rem;
  }
  .p-steps {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
}
@media (min-width: 600px) and (max-width: 899px) {
  .p-steps {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

/* ---------- Kapitel ---------- */
.p-body {
  margin-top: clamp(4rem, 8vw, 7rem);
  display: grid;
  gap: 2rem;
}
.p-index {
  display: none;
}
.chapter {
  padding-top: 1.25rem;
  padding-bottom: clamp(3.5rem, 7vw, 6.5rem);
}
.chapter-head {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 1rem clamp(1rem, 2.5vw, 2.5rem);
  align-items: start;
}
.chapter-nr {
  font-size: clamp(3.5rem, 8vw, 7.5rem);
  line-height: 0.8;
  color: var(--color-accent);
  min-width: 1.5ch;
}
.chapter-title {
  margin-top: 0.5rem;
  max-width: 24ch;
}
.chapter-text {
  margin-top: clamp(1.5rem, 3vw, 2.5rem);
  max-width: 42rem;
  display: grid;
  gap: 1rem;
  font-size: 1.08rem;
  line-height: 1.6;
}
.chapter-block {
  margin-top: clamp(1.75rem, 3vw, 2.5rem);
}
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-top: 0.7rem;
}
.insights {
  display: grid;
  gap: 0.75rem;
  margin-top: 0.7rem;
}
.insight {
  display: grid;
  gap: 0.4rem;
  align-content: start;
}
.insight-title {
  font-size: 1.15rem;
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: -0.01em;
}
.insight p {
  color: #3d3c39;
  font-size: 0.97rem;
}
@media (min-width: 700px) {
  .insights {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
.chapter-quote {
  margin-top: clamp(2rem, 4vw, 3.5rem);
  max-width: 50rem;
  padding-left: clamp(1rem, 2vw, 1.75rem);
  border-left: 2px solid var(--color-accent);
}
.chapter-quote p {
  font-size: clamp(1.5rem, 2.8vw, 2.5rem);
  line-height: 1.15;
}
.chapter-quote footer {
  margin-top: 0.9rem;
}
.figures {
  margin-top: clamp(2rem, 4vw, 3.5rem);
  display: grid;
  gap: 1.25rem;
  align-items: start;
}
.figures img {
  width: 100%;
}
@media (min-width: 700px) {
  .figures {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .figures--single {
    grid-template-columns: minmax(0, 1fr);
    max-width: 52rem;
  }
}
.learnings {
  margin-top: 1.5rem;
  display: grid;
  gap: 1.25rem;
  max-width: 46rem;
}
.learnings li {
  display: grid;
  grid-template-columns: 2rem 1fr;
  align-items: baseline;
}

/* Desktop: Index links, bleibt beim Scrollen stehen */
@media (min-width: 1024px) {
  .p-body {
    grid-template-columns: minmax(0, 1fr) minmax(0, 3fr);
    gap: 1.5rem;
    align-items: start;
  }
  .p-index {
    display: block;
    position: sticky;
    top: calc(var(--nav-h) + 2rem);
  }
  .p-index ol {
    display: grid;
    gap: 0.15rem;
  }
  .p-index a {
    display: flex;
    gap: 0.75rem;
    padding: 0.3rem 0;
    font-size: 0.9rem;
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
  }
  .p-index a.is-active .p-index-nr::before {
    content: "[";
  }
  .p-index a.is-active .p-index-nr::after {
    content: "]";
  }
}

/* Fließtext in der Mitte wie bei vanessahiller.de: 18 px, Zeilenabstand 1,45 */
.p-grid .lead,
.learnings .lead,
.chapter-text,
.p-challenge-text {
  font-size: 1.125rem;
  line-height: 1.45;
  letter-spacing: normal;
}
.p-challenge-text {
  font-weight: 500;
}
.insight p {
  font-size: 1rem;
  line-height: 1.45;
}
</style>
