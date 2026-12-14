<script setup lang="ts">
import { site } from "~/content/site";

/*
 * About und Kontakt auf der Startseite, direkt nach den Projekten.
 * Nur die rechte Spalte: die große Überschrift links ist das feste Intro der
 * Startseite (index.vue), das je nach Abschnitt zu „about“ bzw. „contact“ wechselt.
 * Auf kleinen Bildschirmen steht die Überschrift stattdessen über dem Inhalt.
 */
const { t, lang } = useLang();
const about = site.about;

/* Statement in Text- und Hervorhebungs-Teile zerlegen: [[Wort|/bild.webp]] */
type Part = { text: string; img?: string };
const parts = computed<Part[]>(() => {
  const src = t(about.statement);
  const out: Part[] = [];
  const re = /\[\[(.+?)\|(.+?)\]\]/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    if (m.index > last) out.push({ text: src.slice(last, m.index) });
    out.push({ text: m[1], img: m[2] });
    last = m.index + m[0].length;
  }
  if (last < src.length) out.push({ text: src.slice(last) });
  return out;
});
const activeImg = ref<string | null>(null);
</script>

<template>
  <div class="hs-wrap">
    <!-- ============ About ============ -->
    <section id="about" class="hs hs--about" aria-labelledby="about-title">
      <div class="hs-col">
        <h2 id="about-title" class="hs-word" aria-hidden="false">about</h2>

        <p v-reveal class="hs-lead">{{ t(site.home.aboutTeaser) }}</p>

        <p v-reveal class="hs-text">
          <template v-for="(p, i) in parts" :key="i">
            <span
              v-if="p.img"
              class="hl"
              tabindex="0"
              @mouseenter="activeImg = p.img"
              @mouseleave="activeImg = null"
              @focus="activeImg = p.img"
              @blur="activeImg = null"
            >{{ p.text }}</span>
            <template v-else>{{ p.text }}</template>
          </template>
        </p>
        <CursorImage :src="activeImg" />

        <div v-reveal class="img-frame hs-photo">
          <img
            src="/img/about/skydiving.webp"
            width="2000"
            height="1016"
            :alt="lang === 'de' ? 'Michelle Kern beim Fallschirmsprung' : 'Michelle Kern skydiving'"
            loading="lazy"
          />
        </div>

        <div class="hs-blocks">
          <article v-for="(s, i) in about.sections" :key="i" v-reveal class="hs-block">
            <h3 class="label bracket">{{ t(s.title) }}</h3>
            <p>{{ t(s.text) }}</p>
          </article>
        </div>

        <div id="cv" class="hs-cv">
          <div v-reveal>
            <h3 class="label bracket">{{ t(about.education.title) }}</h3>
            <ul class="cv-list">
              <li v-for="(e, i) in about.education.items" :key="i">
                <span class="label">{{ t(e.time) }}</span>
                <strong>{{ t(e.title) }}</strong>
                <span class="cv-place">{{ t(e.place) }}</span>
              </li>
            </ul>
          </div>

          <div v-reveal>
            <h3 class="label bracket">{{ t(about.experience.title) }}</h3>
            <ul class="cv-list">
              <li v-for="(e, i) in about.experience.items" :key="i">
                <span class="label">{{ t(e.time) }}</span>
                <strong>{{ t(e.title) }}</strong>
                <span class="cv-place">{{ t(e.place) }}</span>
              </li>
            </ul>
          </div>

          <div v-reveal>
            <h3 class="label bracket">{{ t(about.skills.title) }}</h3>
            <ul class="chips">
              <li v-for="s in about.skills.items" :key="s" class="chip">{{ s }}</li>
            </ul>
          </div>

          <div v-reveal>
            <h3 class="label bracket">{{ t(about.tools.title) }}</h3>
            <ul class="chips">
              <li v-for="s in about.tools.items" :key="s" class="chip">{{ s }}</li>
            </ul>
          </div>

          <div v-reveal>
            <h3 class="label bracket">{{ t(about.languages.title) }}</h3>
            <ul class="cv-plain">
              <li v-for="(s, i) in about.languages.items" :key="i">{{ t(s) }}</li>
            </ul>
          </div>

          <div v-reveal>
            <h3 class="label bracket">{{ t(about.interests.title) }}</h3>
            <ul class="chips">
              <li v-for="(s, i) in about.interests.items" :key="i" class="chip chip--quiet">{{ t(s) }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ Kontakt ============ -->
    <section id="contact" class="hs hs--contact" aria-labelledby="contact-title">
      <div class="hs-col">
        <h2 id="contact-title" class="hs-word">contact</h2>
        <p v-reveal class="hs-lead">{{ t(site.contact.lead) }}</p>
        <ul v-reveal class="hs-contact">
          <li>
            <span class="label bracket">E-Mail</span>
            <a :href="'mailto:' + site.email" class="hs-contact-link link-u">{{ site.email }} <HoverArrow class="hover-arrow--inline hover-arrow--text" /></a>
          </li>
          <li>
            <span class="label bracket">LinkedIn</span>
            <a :href="site.linkedin" target="_blank" rel="noopener" class="hs-contact-link link-u">Michelle Kern <HoverArrow class="hover-arrow--inline hover-arrow--text" /></a>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Rechte Spalte: beginnt dort, wo auf der Startseite der kurze Text neben dem Namen steht
   (--col-x wird in index.vue gemessen), und behält diese Position in About und Kontakt. */
.hs-wrap {
  position: relative;
  z-index: 1;
}
.hs {
  padding-left: var(--gutter);
  padding-right: var(--gutter);
}
.hs--about {
  padding-top: clamp(4rem, 12vw, 12rem);
}
.hs--contact {
  padding-top: clamp(6rem, 16vw, 14rem);
  padding-bottom: clamp(6rem, 14vw, 12rem);
  min-height: 85svh;
}
.hs-col {
  display: grid;
  gap: clamp(2.5rem, 5vw, 4.5rem);
  max-width: 40rem;
}

/* Überschrift über dem Inhalt nur auf kleinen Bildschirmen;
   auf dem Desktop übernimmt das feste Wort links (index.vue) */
.hs-word {
  font-size: clamp(4rem, 22vw, 8rem);
  font-weight: 600;
  line-height: 0.85;
  letter-spacing: -0.055em;
  margin-left: -0.05em;
  color: #e9e9ea;
}

.hs-lead {
  font-size: clamp(1.35rem, 2.2vw, 1.6rem);
  font-weight: 500;
  line-height: 1.25;
  letter-spacing: -0.01em;
  text-wrap: pretty;
}
.hs-text {
  font-size: 1.125rem;
  line-height: 1.55;
}
.hl {
  color: var(--color-accent);
  cursor: default;
  background-image: linear-gradient(var(--color-accent), var(--color-accent));
  background-size: 100% 1px;
  background-position: 0 96%;
  background-repeat: no-repeat;
  transition: background-size 0.4s var(--ease-fluid), color 0.3s var(--ease-fluid);
  padding: 0 0.06em;
}
.hl:hover,
.hl:focus-visible {
  background-size: 100% 100%;
  color: #fff;
}
.hs-photo img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  object-position: 50% 40%;
}

.hs-blocks {
  display: grid;
  gap: 2rem;
}
.hs-block {
  display: grid;
  gap: 0.6rem;
  font-size: 1.05rem;
  line-height: 1.55;
}

.hs-cv {
  display: grid;
  gap: 2.5rem;
}
.cv-list {
  margin-top: 0.75rem;
  border-top: 1px solid var(--color-ink);
}
.cv-list li {
  display: grid;
  gap: 0.15rem;
  padding: 0.9rem 0;
  border-bottom: 1px solid var(--color-line);
}
.cv-list strong {
  font-size: 1.1rem;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.cv-place {
  color: #3d3c39;
}
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-top: 0.75rem;
}
.chip--quiet {
  border-color: var(--color-line);
}
.cv-plain {
  margin-top: 0.75rem;
  display: grid;
  gap: 0.25rem;
}

.hs-contact {
  display: grid;
  gap: 1.75rem;
}
.hs-contact li {
  display: grid;
  gap: 0.4rem;
}
.hs-contact-link {
  font-size: clamp(1.35rem, 2.2vw, 1.6rem);
  font-weight: 500;
  letter-spacing: -0.01em;
  justify-self: start;
}

@media (min-width: 1024px) {
  .hs {
    padding-left: var(--col-x, 53.3vw);
  }
  .hs-word {
    /* nur für Screenreader: sichtbar ist das feste Wort links */
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }
  .hs-col {
    max-width: min(36rem, calc(100vw - var(--col-x, 53.3vw) - var(--gutter)));
  }
  .hs-lead,
  .hs-contact-link {
    font-size: 1.6vw;
  }
}
</style>
