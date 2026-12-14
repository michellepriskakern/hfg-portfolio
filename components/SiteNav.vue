<script setup lang="ts">
import { site } from "~/content/site";

const { lang, t, setLang } = useLang();
const route = useRoute();

/* Auf der Startseite zeigt die Navigation, ob man gerade bei den Projekten oder bei About ist */
const homeSection = useState<string>("homeSection", () => "intro");
const isActive = (to: string) => {
  if (to === "/") return route.path === "/" && homeSection.value === "intro";
  if (to.startsWith("/#")) return route.path === "/" && homeSection.value === to.slice(2);
  return route.path.startsWith(to);
};
</script>

<template>
  <header class="nav">
    <a href="#main" class="skip">{{ t(site.ui.skip) }}</a>
    <nav class="wrap nav-inner" aria-label="Hauptnavigation">
      <NuxtLink to="/" class="nav-name">{{ site.name }}</NuxtLink>

      <ul class="nav-links">
        <li v-for="item in site.nav" :key="item.to">
          <NuxtLink :to="item.to" class="nav-link" :class="{ 'is-active': isActive(item.to) }" :aria-current="isActive(item.to) ? 'page' : undefined">
            <RollText :text="t(item.label)" />
          </NuxtLink>
        </li>
      </ul>

      <div class="nav-right">
        <div class="nav-lang" role="group" :aria-label="t(site.ui.langSwitch)">
          <button type="button" :class="{ 'is-active': lang === 'de' }" :aria-pressed="lang === 'de'" @click="setLang('de')">DE</button>
          <span aria-hidden="true">/</span>
          <button type="button" :class="{ 'is-active': lang === 'en' }" :aria-pressed="lang === 'en'" @click="setLang('en')">EN</button>
        </div>
      </div>
    </nav>
  </header>
</template>

<style scoped>
.nav {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 50;
  height: var(--nav-h);
  /* gleicher Grund wie die Seite, ohne Linie oder Schatten – keine sichtbare Kante */
  background: var(--color-paper);
}
/* Name links, Hauptnavigation in der Mitte, rechts Kontakt-Button und Sprache */
.nav-inner {
  height: 100%;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 1rem;
  font-size: 0.95rem;
}
.nav-name {
  justify-self: start;
}
.nav-right {
  justify-self: end;
  display: flex;
  align-items: center;
  gap: clamp(1rem, 2vw, 1.6rem);
}
.nav-cta {
  display: inline-flex;
  align-items: center;
  padding: 0.55rem 1.15rem;
  border-radius: 999px;
  background: var(--color-ink);
  color: var(--color-paper);
  white-space: nowrap;
  transition: background 0.3s var(--ease-fluid), transform 0.3s var(--ease-fluid);
}
.nav-cta:hover {
  background: #000;
  transform: translateY(-1px);
}
.nav-cta:focus-visible {
  outline: 2px solid var(--color-ink);
  outline-offset: 3px;
}
.nav-name {
  font-weight: 600;
  letter-spacing: -0.01em;
  white-space: nowrap;
}
.nav-links {
  display: flex;
  gap: clamp(1.25rem, 3vw, 2.5rem);
}
.nav-link {
  position: relative;
  display: inline-block;
  padding: 0.4rem 0;
  color: var(--color-muted);
  transition: color 0.3s var(--ease-fluid);
}
.nav-link:hover,
.nav-link.is-active {
  color: var(--color-ink);
}
.nav-link::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0.2rem;
  height: 1px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.4s var(--ease-fluid);
}
.nav-link.is-active::after {
  transform: scaleX(1);
}
/* Sprachumschalter: schlicht als Text, gleiche Größe wie die Navigation */
.nav-lang {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  color: var(--color-muted);
}
.nav-lang button {
  padding: 0.4rem 0;
  cursor: pointer;
  color: var(--color-muted);
  transition: color 0.3s var(--ease-fluid);
}
.nav-lang button:hover,
.nav-lang button.is-active {
  color: var(--color-ink);
}
.skip {
  position: absolute;
  left: 1rem;
  top: -4rem;
  background: var(--color-ink);
  color: var(--color-paper);
  padding: 0.6rem 1rem;
  border-radius: 999px;
  z-index: 60;
}
.skip:focus {
  top: 0.75rem;
}
@media (max-width: 640px) {
  .nav-cta {
    display: none;
  }
}
@media (max-width: 420px) {
  .nav-inner {
    font-size: 0.88rem;
    gap: 0.6rem;
  }
  .nav-links {
    gap: 0.8rem;
  }
}
</style>
