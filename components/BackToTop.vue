<script setup lang="ts">
/* Runder Button unten rechts: erscheint nach etwa einem Bildschirm Scrollen
   und bringt sanft zurück an den Anfang der Seite. */
const { lang } = useLang();
const visible = ref(false);

const onScroll = () => {
  visible.value = window.scrollY > window.innerHeight * 0.9;
};

const toTop = () => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
};

onMounted(() => {
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
});
onBeforeUnmount(() => window.removeEventListener("scroll", onScroll));
</script>

<template>
  <button
    type="button"
    class="to-top"
    :class="{ 'is-on': visible }"
    :aria-label="lang === 'de' ? 'Zurück zum Anfang' : 'Back to top'"
    :tabindex="visible ? 0 : -1"
    @click="toTop"
  >
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 15 L12 9 L18 15" /></svg>
  </button>
</template>

<style scoped>
.to-top {
  position: fixed;
  right: clamp(1rem, 3vw, 2rem);
  bottom: clamp(1rem, 3vw, 2rem);
  z-index: 60;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: #fff;
  color: var(--color-ink);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12), 0 1px 3px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  opacity: 0;
  pointer-events: none;
  transform: translateY(12px) scale(0.9);
  transition:
    opacity 0.3s var(--ease-fluid),
    transform 0.4s var(--ease-fluid),
    box-shadow 0.3s var(--ease-fluid);
}
.to-top.is-on {
  opacity: 1;
  pointer-events: auto;
  transform: none;
}
.to-top svg {
  width: 22px;
  height: 22px;
  transition: transform 0.35s var(--ease-fluid);
}
.to-top path {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}
@media (hover: hover) {
  .to-top.is-on:hover {
    box-shadow: 0 8px 22px rgba(0, 0, 0, 0.16), 0 2px 4px rgba(0, 0, 0, 0.08);
  }
  .to-top:hover svg {
    transform: translateY(-3px);
  }
}
.to-top:focus-visible {
  outline: 2px solid var(--p-color, var(--color-accent));
  outline-offset: 3px;
}
</style>
