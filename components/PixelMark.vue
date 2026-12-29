<template>
  <figure class="pixel-mark">
    <svg viewBox="0 0 320 320" aria-hidden="true" shape-rendering="crispEdges">
      <rect
        v-for="block in blocks"
        :key="block.x + '-' + block.y"
        :x="block.x"
        :y="block.y"
        :width="cell"
        :height="cell"
        :opacity="block.coverage"
      />
    </svg>
    <figcaption>
      <label for="mark-size">Pixel size</label>
      <input
        id="mark-size"
        v-model.number="step"
        type="range"
        min="0"
        :max="cells.length - 1"
        :aria-valuetext="cell + ' pixels'"
      />
      <p>
        <slot>
          My mark, redrawn the way my Figma plugin would.
          <NuxtLink to="/work/pixelator">See Pixelator →</NuxtLink>
        </slot>
      </p>
    </figcaption>
  </figure>
</template>

<script setup lang="ts">
// Every size divides 320, so the grid always lands on the edges of the mark.
const cells = [5, 8, 10, 16, 20, 32, 40];
const step = ref(4);
const cell = computed(() => cells[step.value]);

// Each petal is a 32-unit-radius capsule from 54 to 108 units off centre.
const petals = [0, 60, 120, 180, 240, 300].map((degrees) => {
  const angle = (degrees * Math.PI) / 180;
  return { x: Math.sin(angle), y: -Math.cos(angle) };
});

function inMark(x: number, y: number) {
  const dx = x - 160;
  const dy = y - 160;
  if (Math.hypot(dx, dy) < 32) return false;
  return petals.some((petal) => {
    const along = Math.min(108, Math.max(54, dx * petal.x + dy * petal.y));
    return Math.hypot(dx - petal.x * along, dy - petal.y * along) < 32;
  });
}

// Like the plugin, average each block instead of sampling one point.
const samples = [0.125, 0.375, 0.625, 0.875];
const blocks = computed(() => {
  const size = cell.value;
  const result: { x: number; y: number; coverage: number }[] = [];
  for (let y = 0; y < 320; y += size)
    for (let x = 0; x < 320; x += size) {
      let hits = 0;
      for (const sy of samples)
        for (const sx of samples)
          if (inMark(x + sx * size, y + sy * size)) hits++;
      if (hits) result.push({ x, y, coverage: hits / 16 });
    }
  return result;
});
</script>

<style scoped>
.pixel-mark {
  margin: 0;
}

svg {
  display: block;
  width: 100%;
  fill: var(--brand);
}

figcaption {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  column-gap: var(--space-3);
  margin-top: var(--space-3);
  font-size: var(--text-2);
}

label {
  font-weight: 600;
}

input {
  width: 100%;
  height: 44px;
  accent-color: var(--accent);
  cursor: pointer;
}

input:focus-visible {
  outline-offset: -6px;
}

p {
  grid-column: 1 / -1;
  color: var(--muted);
}

a {
  font-weight: 600;
  color: var(--accent);
  white-space: nowrap;
}

a:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
</style>
