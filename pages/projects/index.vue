<script setup lang="ts">
import { projects } from "~/content/projects";

/* Projektübersicht als Index: großer Titel, darunter alle Projekte als Liste */
const { lang } = useLang();
const count = String(projects.length).padStart(2, "0");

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
      <h1 class="idx-title">Index<sup class="label idx-count">[{{ count }}]</sup></h1>
    </header>
    <NextProjects index />
  </div>
</template>

<style scoped>
.projects-page {
  padding-top: clamp(2rem, 6vw, 5rem);
  min-height: 70vh;
}
.idx-head {
  margin-bottom: clamp(4rem, 12vw, 10rem);
}
.idx-title {
  font-size: clamp(5rem, 16vw, 14rem);
  font-weight: 600;
  letter-spacing: -0.05em;
  line-height: 0.85;
}
.idx-count {
  margin-left: 0.6rem;
  vertical-align: top;
  font-size: 0.8rem;
  letter-spacing: 0.08em;
  position: relative;
  top: 0.6em;
}
</style>
