<script setup lang="ts">
import { site } from "~/content/site";

/*
 * About und Kontakt auf der Startseite, direkt nach den Projekten.
 * Nur die rechte Spalte: die große Überschrift links ist das feste Intro der
 * Startseite (index.vue), das je nach Abschnitt zu „about“ bzw. „contact“ wechselt.
 * Auf kleinen Bildschirmen steht die Überschrift stattdessen über dem Inhalt.
 */
const { t, lang } = useLang();

/* Kurzer Fließtext ohne Hervorhebungen: [[Wort|/bild.webp]] wird zu „Wort“.
   Die Hover-Bilder gibt es nur auf der About-Seite. */
const plainText = computed(() => t(site.home.aboutShort).replace(/\[\[(.+?)\|.+?\]\]/g, "$1"));
</script>

<template>
  <div class="hs-wrap">
    <!-- ============ About ============ -->
    <section id="about" class="hs hs--about" aria-labelledby="about-title">
      <div class="hs-col">
        <h2 id="about-title" class="hs-word" aria-hidden="false">about</h2>

        <p v-reveal class="hs-lead">{{ t(site.home.aboutTeaser) }}</p>

        <p v-reveal class="hs-text">{{ plainText }}</p>

        <div class="hs-media">
          <div class="hs-media-in">
            <div v-reveal class="img-frame hs-photo">
              <img
                src="/img/about/portrait.webp"
                width="1600"
                height="2000"
                :alt="lang === 'de' ? 'Porträt von Michelle Kern' : 'Portrait of Michelle Kern'"
                loading="lazy"
              />
            </div>

            <NuxtLink to="/about" class="hs-more link-u">{{ t(site.home.aboutLink) }} <HoverArrow class="hover-arrow--inline hover-arrow--text" /></NuxtLink>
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
.hs-photo img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
}
.hs-media-in {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 1.25rem;
}
.hs-media-in .hs-photo {
  align-self: stretch;
}
.hs-more {
  align-self: flex-end;
  display: inline-flex;
  align-items: center;
  gap: 0.4em;
  font-size: 1.05rem;
  font-weight: 500;
  line-height: 1;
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
  /* Desktop: About und Kontakt füllen je genau einen Bildschirm.
     Text oben, das Porträt nimmt den restlichen Platz, der Button sitzt unten. */
  .hs--about,
  .hs--contact {
    height: 100svh;
    min-height: 0;
    padding-top: calc(var(--nav-h) + clamp(1rem, 2.5vh, 2rem));
    padding-bottom: clamp(1.5rem, 4vh, 3rem);
  }
  .hs--about .hs-col {
    height: 100%;
    display: flex;
    flex-direction: column;
    gap: clamp(1rem, 2.4vh, 1.75rem);
  }
  /* Bild + Button füllen den Rest des Bildschirms; das Bild wird so breit,
     wie die verbleibende Höhe es im Format 4:5 erlaubt. Der Button endet bündig
     mit der rechten Bildkante. */
  .hs-media {
    flex: 1 1 auto;
    min-height: 0;
    container-type: size;
  }
  .hs-media-in {
    --btn-h: 1.25rem;
    --media-gap: clamp(0.75rem, 1.8vh, 1.25rem);
    gap: var(--media-gap);
    width: min(100%, calc((100cqh - var(--btn-h) - var(--media-gap)) * 0.8));
  }
  .hs--contact .hs-col {
    gap: clamp(1.5rem, 4vh, 2.5rem);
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
  .hs-text {
    font-size: 1.05rem;
    line-height: 1.5;
  }
}
</style>
