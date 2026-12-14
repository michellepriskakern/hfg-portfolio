<script setup lang="ts">
/* Projektübersicht: Inhalt folgt noch */
const { lang } = useLang();

useSeoMeta({
  title: () => (lang.value === "de" ? "Projekte | Michelle Kern" : "Projects | Michelle Kern"),
});
</script>

<template>
  <section class="wrap projects-page">
    <h1 class="visually-hidden">Projects</h1>
  </section>
</template>

<style scoped>
.projects-page {
  min-height: 60vh;
}
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
</style>
