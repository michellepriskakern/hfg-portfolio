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
.projects-page {
  padding-top: clamp(1rem, 2.5vw, 2rem);
  min-height: 70vh;
}
.idx-head {
  margin-bottom: clamp(1.5rem, 4vw, 3rem);
}
.idx-title {
  font-size: clamp(4rem, 11vw, 9.5rem);
  font-weight: 600;
  letter-spacing: -0.05em;
  line-height: 0.85;
}
</style>
