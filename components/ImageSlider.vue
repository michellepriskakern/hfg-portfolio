<script setup lang="ts">
/* Bildergalerie für Projektkapitel: ein Bild pro Ansicht, wischen oder Pfeile,
   Indikator unten (aktiver Strich lang), Klick öffnet die Lightbox */
import type { Img } from "~/content/types";

const props = defineProps<{ images: Img[] }>();
const emit = defineEmits<{ open: [index: number] }>();
const { t, lang } = useLang();

const track = ref<HTMLElement | null>(null);
const active = ref(0);
let raf = 0;

const onScroll = () => {
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(() => {
    const el = track.value;
    if (!el || !el.clientWidth) return;
    active.value = Math.round(el.scrollLeft / el.clientWidth);
  });
};

const go = (i: number) => {
  const el = track.value;
  if (!el) return;
  const n = Math.max(0, Math.min(props.images.length - 1, i));
  el.scrollTo({ left: n * el.clientWidth, behavior: "smooth" });
};

onBeforeUnmount(() => cancelAnimationFrame(raf));
</script>

<template>
  <div class="slider" :aria-label="lang === 'de' ? 'Bildergalerie' : 'Image gallery'" role="group">
    <div
      ref="track"
      class="slider-track"
      tabindex="0"
      @scroll.passive="onScroll"
      @keydown.left.prevent="go(active - 1)"
      @keydown.right.prevent="go(active + 1)"
    >
      <button
        v-for="(img, i) in images"
        :key="img.src"
        type="button"
        class="slide"
        :aria-label="(lang === 'de' ? 'Bild vergrößern: ' : 'Enlarge image: ') + t(img.alt)"
        @click="emit('open', i)"
      >
        <img :src="img.src" :width="img.w" :height="img.h" :alt="t(img.alt)" loading="lazy" draggable="false" />
      </button>
    </div>

    <div class="slider-bar">
      <div class="slider-dots">
        <button
          v-for="(img, i) in images"
          :key="i"
          type="button"
          class="slider-dot"
          :class="{ 'is-active': i === active }"
          :aria-label="(lang === 'de' ? 'Bild ' : 'Image ') + (i + 1)"
          :aria-current="i === active ? 'true' : undefined"
          @click="go(i)"
        />
      </div>
      <div class="slider-nav">
        <span class="slider-count">{{ active + 1 }} / {{ images.length }}</span>
        <button type="button" class="slider-arrow" :disabled="active === 0" :aria-label="lang === 'de' ? 'Vorheriges Bild' : 'Previous image'" @click="go(active - 1)">←</button>
        <button type="button" class="slider-arrow" :disabled="active === images.length - 1" :aria-label="lang === 'de' ? 'Nächstes Bild' : 'Next image'" @click="go(active + 1)">→</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.slider-track {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  overscroll-behavior-x: contain;
}
.slider-track::-webkit-scrollbar {
  display: none;
}
.slider-track:focus-visible {
  outline: 2px solid var(--p-color, var(--color-accent));
  outline-offset: 4px;
}
.slide {
  flex: 0 0 100%;
  aspect-ratio: 16 / 10;
  scroll-snap-align: start;
  padding: 0;
  border: 0;
  background: #f0f0f0;
  cursor: zoom-in;
  overflow: hidden;
}
.slide img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  user-select: none;
  transition: transform 0.6s var(--ease-fluid);
}
.slide:hover img {
  transform: scale(1.015);
}
.slider-bar {
  margin-top: 0.9rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}
.slider-dots {
  display: flex;
  align-items: center;
  gap: 6px;
}
.slider-dot {
  width: 10px;
  height: 3px;
  padding: 6px 0;
  border: 0;
  background: none;
  cursor: pointer;
  position: relative;
  transition: width 0.45s var(--ease-fluid);
}
.slider-dot::before {
  content: "";
  position: absolute;
  inset: 6px 0;
  border-radius: 2px;
  background: var(--color-line);
  transition: background 0.3s;
}
.slider-dot.is-active {
  width: 36px;
}
.slider-dot.is-active::before {
  background: var(--p-color, var(--color-ink));
}
.slider-nav {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.85rem;
  color: var(--color-muted);
}
.slider-count {
  margin-right: 0.4rem;
  font-variant-numeric: tabular-nums;
}
.slider-arrow {
  width: 2rem;
  height: 2rem;
  border: 1px solid var(--color-line);
  border-radius: 50%;
  background: none;
  color: var(--color-ink);
  cursor: pointer;
  transition: border-color 0.2s, opacity 0.2s;
}
.slider-arrow:hover:not(:disabled) {
  border-color: var(--color-ink);
}
.slider-arrow:disabled {
  opacity: 0.3;
  cursor: default;
}
</style>
