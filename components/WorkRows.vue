<template>
  <div class="surface-list">
    <component
      :is="work.href ? 'a' : 'div'"
      v-for="work in items"
      :key="work.title"
      :href="work.href"
      :target="work.href ? '_blank' : undefined"
      :rel="work.href ? 'noopener noreferrer' : undefined"
      :class="['surface-row', { 'surface-row--static': !work.href }]"
    >
      <div>
        <div class="surface-row__title-row">
          <h3>{{ work.title }}</h3>
          <span v-if="work.status" class="surface-row__status">{{
            work.status
          }}</span>
        </div>
        <p>{{ work.description }}</p>
      </div>
      <span class="surface-row__tag">{{ work.discipline }}</span>
      <span v-if="work.href" class="surface-row__arrow" aria-hidden="true"
        >↗</span
      >
    </component>
  </div>
</template>

<script setup lang="ts">
import type { WorkRow } from "~/data/work";

defineProps<{ items: WorkRow[] }>();
</script>
