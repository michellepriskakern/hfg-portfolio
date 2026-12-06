<script setup lang="ts">
import { site } from "~/content/site";

/** YouTube-Video, das erst nach einem Klick geladen wird (Datenschutz). */
/** direct: YouTube-Player sofort zeigen (mit eigenem Play-Button), ohne Klick-zum-Laden. */
const props = defineProps<{ id: string; title: string; poster: string; vivid?: boolean; direct?: boolean; capTitle?: string; capSub?: string }>();
const chars = (s: string) => [...s].map((c) => (c === " " ? "\u00A0" : c));
const { t } = useLang();
const loaded = ref(!!props.direct);
</script>

<template>
  <div class="video img-frame">
    <iframe
      v-if="loaded"
      :src="`https://www.youtube-nocookie.com/embed/${props.id}?rel=0${props.direct ? '' : '&autoplay=1'}`"
      :title="title"
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      allowfullscreen
    />
    <button
      v-else
      type="button"
      class="video-poster"
      :class="{ 'is-vivid': vivid }"
      :aria-label="vivid ? `${t(site.ui.videoPlay)} (YouTube)` : undefined"
      @click="loaded = true"
    >
      <img :src="poster" alt="" loading="lazy" />
      <HoverArrow />
      <!-- als Header: nur beim Hover eine Ebene wie bei den Projektkacheln -->
      <span v-if="vivid" class="video-cap" aria-hidden="true">
        <span class="video-cap-title">
          <span v-for="(c, k) in chars(capTitle ?? t(site.ui.videoPlay))" :key="k" class="ch" :style="{ '--k': k }">{{ c }}</span>
        </span>
        <span v-if="capSub" class="video-cap-sub">{{ capSub }}</span>
      </span>
      <span v-else class="video-ui">
        <span class="video-play">▶&nbsp; {{ t(site.ui.videoLoad) }}</span>
        <span class="video-note">{{ t(site.ui.videoNote) }}</span>
      </span>
    </button>
  </div>
</template>

<style scoped>
.video {
  position: relative;
  aspect-ratio: 16 / 9;
  width: 100%;
}
.video iframe,
.video-poster {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
}
.video-poster {
  cursor: pointer;
  padding: 0;
  text-align: left;
}
.video-poster img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(1) brightness(0.55);
  transition: filter 0.5s var(--ease-fluid), transform 0.9s var(--ease-fluid);
}
/* als Header: Bild in Farbe, ohne Knopf – beim Hover wie die Projektkacheln */
.video-poster.is-vivid img {
  filter: none;
  transition: scale 0.9s var(--ease-fluid);
}
.video-poster.is-vivid:hover img,
.video-poster.is-vivid:focus-visible img {
  filter: none;
  transform: none;
  scale: 1.04;
}
.video-cap {
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 0.5rem;
  text-align: center;
  padding: 1.5rem;
  color: #fff;
  background: rgba(14, 14, 14, 0.34);
  opacity: 0;
  transition: opacity 0.5s var(--ease-fluid);
}
.video-cap-title {
  font-size: clamp(2.4rem, 4.8vw, 4.8rem);
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1;
}
/* Buchstaben erscheinen nacheinander – wie bei den Projektkacheln */
.video-cap .ch {
  display: inline-block;
  opacity: 0;
  transform: translateY(0.35em);
  transition:
    opacity 0.45s var(--ease-fluid),
    transform 0.6s var(--ease-fluid);
  transition-delay: calc(var(--k) * 28ms);
}
.video-cap-sub {
  font-size: clamp(0.95rem, 1.3vw, 1.25rem);
  line-height: 1.35;
  max-width: 26rem;
  opacity: 0;
  transform: translateY(0.4rem);
  transition:
    opacity 0.5s var(--ease-fluid) 0.18s,
    transform 0.6s var(--ease-fluid) 0.18s;
}
.video-poster.is-vivid:hover .video-cap,
.video-poster.is-vivid:focus-visible .video-cap {
  opacity: 1;
}
.video-poster.is-vivid:hover .ch,
.video-poster.is-vivid:focus-visible .ch,
.video-poster.is-vivid:hover .video-cap-sub,
.video-poster.is-vivid:focus-visible .video-cap-sub {
  opacity: 1;
  transform: none;
}
.video-poster:hover img {
  filter: grayscale(0) brightness(0.6);
  transform: scale(1.02);
}
.video-ui {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  color: #fff;
  padding: 1.5rem;
  text-align: center;
}
.video-play {
  border: 1px solid #fff;
  border-radius: 999px;
  padding: 0.8rem 1.4rem;
  font-size: 1rem;
  transition: background 0.3s var(--ease-fluid), color 0.3s var(--ease-fluid);
}
.video-poster:hover .video-play {
  background: #fff;
  color: var(--color-ink);
}
.video-note {
  max-width: 34rem;
  font-size: 0.8rem;
  opacity: 0.85;
}
</style>
