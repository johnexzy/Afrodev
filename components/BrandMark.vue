<template>
  <svg class="brand-mark" viewBox="0 0 28 28" aria-hidden="true">
    <mask :id="id">
      <rect width="28" height="28" fill="#fff" />
      <circle cx="14" cy="14" r="2.7" fill="#000" />
    </mask>
    <g fill="currentColor" :mask="`url(#${id})`">
      <rect
        v-for="angle in [0, 60, 120, 180, 240, 300]"
        :key="angle"
        x="11.2"
        y="2.2"
        width="5.6"
        height="10.2"
        rx="2.8"
        :transform="`rotate(${angle} 14 14)`"
      />
    </g>
  </svg>
</template>

<script setup lang="ts">
const id = useId();
</script>

<style scoped>
.brand-mark {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
  color: var(--brand);
}
</style>
