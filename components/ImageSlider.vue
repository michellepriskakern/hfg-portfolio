<script setup lang="ts">
/* Bildergalerie für Projektkapitel: ein Bild pro Ansicht. Wischen oder Pfeile am Rand
   blättern, Klick aufs Bild öffnet die große Ansicht. Schmale Bilder sitzen mittig,
   jede Galerie startet beim ersten Bild. Indikator unten: aktives Bild als langer Strich. */
import type { Img } from "~/content/types";

const props = defineProps<{ images: Img[] }>();
const emit = defineEmits<{ open: [index: number] }>();
const { t, lang } = useLang();

const track = ref<HTMLElement | null>(null);
const active = ref(0);
let raf = 0;
let userMoved = false;

const onScroll = () => {
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(() => {
    const el = track.value;
    if (!el || !el.clientWidth) return;
    active.value = Math.round(el.scrollLeft / el.clientWidth);
  });
};

const go = (i: number) => {
  userMoved = true;
  const el = track.value;
  if (!el) return;
  const n = Math.max(0, Math.min(props.images.length - 1, i));
  el.scrollTo({ left: n * el.clientWidth, behavior: "smooth" });
};

/* Immer beim ersten Bild starten. Safari stellt beim Neuladen die alte Position
   der Galerie wieder her, und zwar erst nach dem Laden. Deshalb wird die Galerie
   in den ersten Sekunden zurückgesetzt, solange die Person sie nicht selbst bewegt. */
let guardUntil = 0;
const markUser = () => {
  userMoved = true;
};
const resetStart = () => {
  const el = track.value;
  if (!el || userMoved) return;
  if (el.scrollLeft !== 0) el.scrollLeft = 0;
  active.value = 0;
};
const onTrackScroll = () => {
  if (!userMoved && Date.now() < guardUntil) resetStart();
  onScroll();
};
const timers: number[] = [];
onMounted(() => {
  guardUntil = Date.now() + 3000;
  resetStart();
  requestAnimationFrame(resetStart);
  [100, 400, 1000, 2000].forEach((ms) => timers.push(window.setTimeout(resetStart, ms)));
  window.addEventListener("load", resetStart);
  window.addEventListener("pageshow", resetStart);
});
onBeforeUnmount(() => {
  timers.forEach((t) => clearTimeout(t));
  window.removeEventListener("load", resetStart);
  window.removeEventListener("pageshow", resetStart);
});

onBeforeUnmount(() => cancelAnimationFrame(raf));
</script>

<template>
  <div class="slider" :aria-label="lang === 'de' ? 'Bildergalerie' : 'Image gallery'" role="group">
    <div class="slider-stage">
    <div
      ref="track"
      class="slider-track"
      tabindex="0"
      @scroll.passive="onTrackScroll"
      @pointerdown="markUser"
      @touchstart.passive="markUser"
      @wheel.passive="markUser"
      @keydown.left.prevent="markUser(); go(active - 1)"
      @keydown.right.prevent="markUser(); go(active + 1)"
    >
      <div
        v-for="(img, i) in images"
        :key="img.src || i"
        class="slide"
        :class="{ 'slide--zoom': !img.placeholder }"
        @click="!img.placeholder && emit('open', i)"
      >
        <div
          v-if="img.placeholder"
          class="img-placeholder"
          :style="{ aspectRatio: img.w + ' / ' + img.h, width: 'min(100%, calc(78vh * ' + img.w / img.h + '))' }"
          role="img"
          :aria-label="t(img.alt)"
        >
          <span>{{ t(img.alt) }}</span>
        </div>
        <LoopVideo v-else-if="img.video" class="slide-video" :src="img.video" :poster="img.src" :w="img.w" :h="img.h" :label="t(img.alt)" :style="{ width: 'min(100%, calc(78vh * ' + img.w / img.h + '))' }" />
        <img v-else :src="img.src" :width="img.w" :height="img.h" :alt="t(img.alt)" loading="lazy" draggable="false" />
      </div>
    </div>
    <button v-if="active > 0" type="button" class="slider-arrow slider-arrow--prev" :aria-label="lang === 'de' ? 'Vorheriges Bild' : 'Previous image'" @click="go(active - 1)"><svg viewBox="0 0 32 16" aria-hidden="true" focusable="false"><path d="M1 8 H30 M23 1 L30 8 L23 15" /></svg></button>
    <button v-if="active < images.length - 1" type="button" class="slider-arrow slider-arrow--next" :aria-label="lang === 'de' ? 'Nächstes Bild' : 'Next image'" @click="go(active + 1)"><svg viewBox="0 0 32 16" aria-hidden="true" focusable="false"><path d="M1 8 H30 M23 1 L30 8 L23 15" /></svg></button>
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
  justify-content: center; /* schmale Hochformate mittig, für ein ruhiges Gleichgewicht */
  scroll-snap-align: start;
  padding: 0;
  border: 0;
  background: none;
}
.slide--zoom {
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
/* Pfeile liegen am Bildrand und erscheinen beim Überfahren –
   gleicher dünner Strich wie der Hover-Pfeil im restlichen UI */
.slider-arrow {
  position: absolute;
  top: 50%;
  display: flex;
  padding: 0.75rem 0.5rem;
  border: 0;
  background: none;
  color: var(--color-ink);
  cursor: pointer;
  opacity: 0;
  transform: translateY(-50%);
  transition: opacity 0.25s, transform 0.35s var(--ease-fluid);
}
.slider-arrow svg {
  display: block;
  width: 32px;
  height: 16px;
}
.slider-arrow path {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
  stroke-linecap: butt;
  stroke-linejoin: miter;
}
.slider-arrow--prev svg {
  transform: scaleX(-1);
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
