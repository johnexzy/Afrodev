<template>
  <ol class="career">
    <li v-for="stop in stops" :key="stop.company">
      <span class="career__period">{{ stop.period }}</span>
      <div>
        <h3>{{ stop.company }}</h3>
        <p>{{ stop.title }}</p>
      </div>
      <p>{{ stop.description }}</p>
    </li>
  </ol>
</template>

<script setup lang="ts">
import type { Role } from "~/data/career";
defineProps<{ stops: Role[] }>();
</script>

<style scoped>
.career {
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--border);
}

li {
  display: grid;
  grid-template-columns: 140px minmax(0, 1fr) minmax(0, 1.6fr);
  gap: var(--space-2) var(--space-5);
  padding: 20px 0;
  border-bottom: 1px solid var(--border-subtle);
}

h3 {
  font: 600 var(--text-4) / 1.35 var(--display);
  letter-spacing: -0.012em;
}

p,
.career__period {
  color: var(--muted);
}

.career__period {
  font-variant-numeric: tabular-nums;
}

@media (max-width: 860px) {
  li {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
