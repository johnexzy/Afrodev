<template>
  <svg class="settling-flower" viewBox="0 0 400 400" aria-hidden="true">
    <path :d="positive" fill="currentColor" />
    <path :d="negative" fill="none" stroke="currentColor" />
  </svg>
</template>

<script setup lang="ts">
// A toy version of the sampling in stochastic coupled cluster theory. Signed
// walkers spawn outwards from one reference point, die, and cancel their
// opposites. Any single step is noisy; the running average settles into the
// flower. Filled dots are positive, rings are negative.
const spacing = 13;
const radius = 186;
const steps = 90;
const stepMs = 50;
const population = 12;
const noise = 1.2;
const rate = 0.3;

type Site = {
  x: number;
  y: number;
  distance: number;
  target: number;
  walkers: number;
  age: number;
  average: number;
};

// One of six rounded petals, like the ones in BrandMark. `turn` shifts them by a
// fraction of a petal, so 0.5 sits in the gaps.
function lobe(
  x: number,
  y: number,
  turn: number,
  from: number,
  to: number,
  halfWidth: number,
) {
  const sector = Math.PI / 3;
  const angle = Math.atan2(x, y) - turn * sector;
  const offAxis = angle - Math.round(angle / sector) * sector;
  const distance = Math.hypot(x, y) / radius;
  const along = distance * Math.cos(offAxis);
  const across = distance * Math.sin(offAxis);
  const gap = Math.hypot(along - Math.min(to, Math.max(from, along)), across);
  return Math.min(1, Math.max(0, (halfWidth - gap) / 0.1));
}

function createSites() {
  const sites: Site[] = [];
  const rowHeight = (spacing * Math.sqrt(3)) / 2;
  const reach = Math.ceil(radius / rowHeight);
  for (let row = -reach; row <= reach; row++) {
    for (let column = -reach * 2; column <= reach * 2; column++) {
      const x = (column + (row % 2) / 2) * spacing;
      const y = row * rowHeight;
      const distance = Math.hypot(x, y) / radius;
      if (distance > 1) continue;
      const reference = Math.exp(-((distance / 0.07) ** 2));
      sites.push({
        x: 200 + x,
        y: 200 + y,
        distance,
        target:
          reference +
          lobe(x, y, 0, 0.4, 0.79, 0.2) -
          0.35 * lobe(x, y, 0.5, 0.62, 0.76, 0.13),
        walkers: 0,
        age: 0,
        average: 0,
      });
    }
  }
  return sites;
}

function poisson(mean: number) {
  const limit = Math.exp(-mean);
  let count = 0;
  for (let p = Math.random(); p > limit; p *= Math.random()) count++;
  return count;
}

function advance(sites: Site[], step: number) {
  const front = step / (steps * 0.4);
  for (const site of sites) {
    if (site.distance > front) continue;
    const sign = Math.sign(site.walkers);
    let deaths = 0;
    for (let i = Math.abs(site.walkers); i > 0; i--)
      if (Math.random() < rate) deaths++;
    site.walkers +=
      poisson(rate * (population * Math.max(site.target, 0) + noise)) -
      poisson(rate * (population * Math.max(-site.target, 0) + noise)) -
      sign * deaths;
    site.average += (site.walkers - site.average) / (1 + site.age * 0.4);
    site.age++;
  }
}

function dot({ x, y }: Site, r: number) {
  return `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(2 * r).toFixed(1)} 0a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(-2 * r).toFixed(1)} 0`;
}

const positive = ref("");
const negative = ref("");

function draw(sites: Site[]) {
  let filled = "";
  let rings = "";
  for (const site of sites) {
    const r = Math.min(5.4, 5 * Math.sqrt(Math.abs(site.average) / population));
    if (r < 1.2) continue;
    if (site.average > 0) filled += dot(site, r);
    else rings += dot(site, r);
  }
  positive.value = filled;
  negative.value = rings;
}

let frame = 0;
onMounted(() => {
  const sites = createSites();
  let step = 0;

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    while (step < steps) advance(sites, step++);
    draw(sites);
    return;
  }

  const start = performance.now();
  const tick = (now: number) => {
    const due = Math.min(steps, Math.floor((now - start) / stepMs));
    if (step < due) {
      while (step < due) advance(sites, step++);
      draw(sites);
    }
    if (step < steps) frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
});
onBeforeUnmount(() => cancelAnimationFrame(frame));
</script>

<style scoped>
.settling-flower {
  display: block;
  width: 100%;
  aspect-ratio: 1;
}
</style>
