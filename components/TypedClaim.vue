<script setup lang="ts">
import { site } from "~/content/site";

/* „Always searching for [ … ]“ – Wörter werden Buchstabe für Buchstabe getippt und wieder gelöscht */
const { t } = useLang();
const words = site.home.claimWords;
const typed = ref(words[0]);
const typing = ref(false);
let alive = false;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function typeLoop() {
  let i = 0;
  while (alive) {
    await sleep(2400); // Wort stehen lassen
    if (!alive) return;
    typing.value = true;
    while (alive && typed.value.length) {
      typed.value = typed.value.slice(0, -1);
      await sleep(35);
    }
    i = (i + 1) % words.length;
    await sleep(280);
    for (const ch of words[i]) {
      if (!alive) return;
      typed.value += ch;
      await sleep(60 + Math.random() * 60);
    }
    typing.value = false;
  }
}

onMounted(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  alive = true;
  typeLoop();
});
onBeforeUnmount(() => {
  alive = false;
});
</script>

<template>
  <p class="claim">
    <span class="claim-lead">{{ t(site.home.claimLead) }}</span>
    <span class="claim-word">
      <span class="sr-only">{{ words.join(", ") }}</span>
      <span class="claim-bracket" aria-hidden="true">[</span>
      <span class="claim-inner serif-i" aria-hidden="true">{{ typed || "​" }}<span class="claim-caret" :class="{ 'is-typing': typing }" /></span>
      <span class="claim-bracket" aria-hidden="true">]</span>
    </span>
  </p>
</template>

<style scoped>
.claim {
  display: grid;
  gap: 0.15em;
  justify-items: center;
  text-align: center;
}
.claim-lead {
  font-size: 0.5em;
  font-weight: 500;
  letter-spacing: -0.01em;
  opacity: 0.85;
}
.claim-word {
  white-space: nowrap;
  line-height: 1.1;
}
.claim-bracket {
  font-weight: 400;
}
.claim-inner {
  margin: 0 0.12em;
  color: var(--claim-accent, var(--color-accent));
}
/* blinkender Cursor hinter dem getippten Wort */
.claim-caret {
  display: inline-block;
  width: 0.05em;
  min-width: 1.5px;
  height: 0.85em;
  margin-left: 0.06em;
  background: currentColor;
  vertical-align: -0.08em;
  animation: claim-caret 1.05s steps(1) infinite;
}
.claim-caret.is-typing {
  animation: none;
}
@keyframes claim-caret {
  50% {
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .claim-caret {
    display: none;
  }
}
</style>
