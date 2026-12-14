<script setup lang="ts">
/* Projektübersicht als Index: großer Titel, darunter alle Projekte als Liste */
const { lang } = useLang();

useSeoMeta({
  title: () => (lang.value === "de" ? "Projekte | Michelle Kern" : "Projects | Michelle Kern"),
  description: () =>
    lang.value === "de"
      ? "Alle Projekte von Michelle Kern im Überblick: Interface, Hardware, App und UX."
      : "All projects by Michelle Kern at a glance: interface, hardware, app and UX.",
});
</script>

<template>
  <div class="projects-page">
    <header class="wrap idx-head">
      <h1 class="idx-title">Index</h1>
    </header>
    <NextProjects index />
  </div>
</template>

<style scoped>
/* Seite füllt genau den Bildschirm: „Index“ oben, die Liste endet unten am Rand */
.projects-page {
  /* abzüglich der schmalen Fußzeile, damit alles auf einen Bildschirm passt */
  min-height: calc(100svh - var(--footer-compact-h, 2.75rem));
  display: flex;
  flex-direction: column;
  padding-top: calc(var(--nav-h) + clamp(0.75rem, 2vw, 1.75rem));
  padding-bottom: clamp(1.5rem, 3vw, 2.5rem);
}
.idx-head {
  margin-bottom: clamp(2rem, 5vw, 4rem);
}
.idx-title {
  font-size: clamp(4.5rem, 13vw, 11rem);
  font-weight: 600;
  letter-spacing: -0.05em;
  line-height: 0.9;
}
.projects-page :deep(.next) {
  margin-top: auto;
}
</style>
