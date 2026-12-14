<script setup lang="ts">
import { projects } from "~/content/projects";
import { site } from "~/content/site";

/** Projektliste: am Ende einer Projektseite („Weitere Arbeiten“) und als Index auf /projects.
 *  Beim Hover erscheint das Bild, der Titel färbt sich in der Projektfarbe. */
const props = defineProps<{ current?: string; index?: boolean }>();
const { t } = useLang();

const list = computed(() => projects.filter((p) => p.slug !== props.current));
const number = (slug: string) => String(projects.findIndex((p) => p.slug === slug) + 1).padStart(2, "0");
const active = ref<string | null>(null);
</script>

<template>
  <section class="wrap next" :class="{ 'next--index': index }" aria-labelledby="next-title">
    <h2 v-if="!index" id="next-title" class="label bracket">{{ t(site.ui.next) }}</h2>
    <div v-else id="next-title" class="next-head label" aria-hidden="true">
      <span><span class="bracket">Nr</span></span>
      <span><span class="bracket">{{ t(site.ui.indexProject) }}</span></span>
      <span class="next-head-sub"><span class="bracket">{{ t(site.ui.indexTopic) }}</span></span>
      <span class="next-head-year"><span class="bracket">{{ t(site.ui.indexYear) }}</span></span>
      <span />
    </div>
    <ul class="next-list">
      <li v-for="p in list" :key="p.slug">
        <NuxtLink
          :to="`/projects/${p.slug}`"
          class="next-row"
          :style="p.color ? { '--row-color': p.color } : undefined"
          @mouseenter="active = p.cover.src"
          @mouseleave="active = null"
          @focus="active = p.cover.src"
          @blur="active = null"
        >
          <span class="label next-nr">{{ number(p.slug) }}</span>
          <span class="next-title">{{ p.title }}</span>
          <span class="next-sub">{{ t(p.subtitle) }}</span>
          <span class="label next-year">{{ p.year }}</span>
          <span class="next-arrow" aria-hidden="true"><HoverArrow class="hover-arrow--inline" /></span>
        </NuxtLink>
      </li>
    </ul>
    <CursorImage :src="active" />
  </section>
</template>

<style scoped>
.next {
  margin-top: clamp(5rem, 10vw, 9rem);
}
.next-list {
  margin-top: 1rem;
  border-top: 1px solid var(--color-ink);
}
.next-row {
  display: grid;
  grid-template-columns: 2.5rem 1fr auto;
  align-items: baseline;
  gap: 0.25rem 1rem;
  padding: 1.1rem 0;
  border-bottom: 1px solid var(--color-line);
  transition: color 0.3s var(--ease-fluid);
}
.next-title {
  font-size: clamp(1.9rem, 5vw, 4.25rem);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: -0.03em;
  line-height: 1;
}
.next-sub {
  grid-column: 2 / -1;
  color: var(--color-muted);
}
.next-year,
.next-arrow {
  display: none;
}
/* Beim Hover bleibt der Titel an seinem Platz, nur die Farbe wechselt */
.next-row:hover,
.next-row:focus-visible {
  color: var(--row-color, var(--color-accent));
}
/* Index auf /projects: Spaltenköpfe wie in einem Inhaltsverzeichnis,
   kompakter, damit alle Projekte ohne Scrollen sichtbar sind */
.next--index {
  margin-top: 0;
}
.next--index .next-row {
  padding: 0.85rem 0;
}
.next--index .next-title {
  font-size: clamp(1.75rem, 4vw, 3.25rem);
}
.next-head {
  display: none;
}
@media (min-width: 900px) {
  .next-head {
    display: grid;
    grid-template-columns: 4rem minmax(0, 1.1fr) minmax(0, 1fr) 6rem 2rem;
    gap: 0.25rem 1rem;
    padding-bottom: 0.2rem;
  }
  .next-head-year {
    text-align: right;
  }
  .next--index .next-row {
    padding: 0.9rem 0;
  }
}
@media (min-width: 900px) {
  .next-row {
    grid-template-columns: 4rem minmax(0, 1.1fr) minmax(0, 1fr) 6rem 2rem;
    padding: 1.4rem 0;
  }
  .next-sub {
    grid-column: auto;
  }
  .next-year,
  .next-arrow {
    display: block;
    text-align: right;
  }
  .next-arrow {
    font-size: 1.4rem;
    transform: translate(-6px, 6px);
    opacity: 0;
    transition: transform 0.4s var(--ease-fluid), opacity 0.3s var(--ease-fluid);
  }
  .next-row:hover .next-arrow {
    transform: none;
    opacity: 1;
  }
}
</style>
