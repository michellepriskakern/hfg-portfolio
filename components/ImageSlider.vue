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
    <div class="slider-stage">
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
    <button v-if="active > 0" type="button" class="slider-arrow slider-arrow--prev" :aria-label="lang === 'de' ? 'Vorheriges Bild' : 'Previous image'" @click="go(active - 1)">←</button>
    <button v-if="active < images.length - 1" type="button" class="slider-arrow slider-arrow--next" :aria-label="lang === 'de' ? 'Nächstes Bild' : 'Next image'" @click="go(active + 1)">→</button>
    </div>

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
  </div>
</template>

<style scoped>
.slider-stage {
  position: relative;
}
.slider-track {
  display: flex;
  align-items: center;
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
  display: flex;
  justify-content: center;
  scroll-snap-align: start;
  padding: 0;
  border: 0;
  background: none;
  cursor: zoom-in;
}
.slide img {
  display: block;
  width: auto;
  max-width: 100%;
  max-height: 78vh;
  height: auto;
  user-select: none;
}
/* Pfeile liegen am Bildrand und erscheinen beim Überfahren */
.slider-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  padding: 0.5rem;
  border: 0;
  background: none;
  font-size: 2rem;
  line-height: 1;
  color: var(--color-ink);
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.25s, transform 0.35s var(--ease-fluid);
}
.slider-arrow--prev {
  left: 0.5rem;
}
.slider-arrow--next {
  right: 0.5rem;
}
.slider-stage:hover .slider-arrow,
.slider-arrow:focus-visible {
  opacity: 1;
}
.slider-arrow--next:hover {
  transform: translate(3px, -50%);
}
.slider-arrow--prev:hover {
  transform: translate(-3px, -50%);
}
@media (hover: none) {
  .slider-arrow {
    display: none;
  }
}
/* Indikator: aktives Bild als langer Strich, sonst Punkte */
.slider-dots {
  margin-top: 1.4rem;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
}
.slider-dot {
  width: 6px;
  height: 6px;
  padding: 0;
  border: 0;
  border-radius: 3px;
  background: var(--color-ink);
  cursor: pointer;
  transition: width 0.45s var(--ease-fluid);
}
.slider-dot.is-active {
  width: 38px;
  height: 3px;
}
</style>
