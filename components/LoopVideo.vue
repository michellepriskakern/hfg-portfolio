<script setup lang="ts">
/* Stummes Loop-Video für Projektkapitel (Screen-Aufnahmen, Animationen).
   Spielt nur, solange es sichtbar ist. Bei „Bewegung reduzieren“ bleibt das Standbild stehen. */
const props = defineProps<{ src: string; poster: string; w: number; h: number; label: string }>();

const el = ref<HTMLVideoElement | null>(null);
let io: IntersectionObserver | null = null;

onMounted(() => {
  const v = el.value;
  if (!v) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!("IntersectionObserver" in window)) {
    v.play().catch(() => {});
    return;
  }
  io = new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    },
    { threshold: 0.25 },
  );
  io.observe(v);
});
onBeforeUnmount(() => io?.disconnect());
</script>

<template>
  <video
    ref="el"
    class="loop-video"
    :src="props.src"
    :poster="props.poster"
    :width="props.w"
    :height="props.h"
    :aria-label="props.label"
    muted
    loop
    playsinline
    preload="metadata"
    disablepictureinpicture
  />
</template>

<style scoped>
.loop-video {
  display: block;
  width: 100%;
  height: auto;
}
</style>
