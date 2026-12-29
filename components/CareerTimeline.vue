<template>
  <figure class="timeline" :style="{ '--years': years.length }">
    <div class="timeline__axis" aria-hidden="true">
      <span v-for="year in years" :key="year">{{ year }}</span>
    </div>
    <section v-for="group in groups" :key="group.label">
      <h3>{{ group.label }}</h3>
      <ul>
        <li v-for="item in group.items" :key="item.name">
          <NuxtLink v-if="item.to" :to="item.to">{{ item.name }}</NuxtLink>
          <a
            v-else-if="item.href"
            :href="item.href"
            target="_blank"
            rel="noopener noreferrer"
            >{{ item.name }} ↗</a
          >
          <span v-else>{{ item.name }}</span>
          <span class="timeline__period">{{ item.period }}</span>
          <span class="timeline__track" aria-hidden="true">
            <i
              :class="[group.kind, { 'is-open': item.open }]"
              :style="{
                gridColumn: `${item.start - years[0] + 1} / ${item.end - years[0] + 2}`,
              }"
            />
          </span>
        </li>
      </ul>
    </section>
    <figcaption>
      Drawn in whole years. The dates beside each name show what’s still going.
      <template v-if="undated.length"
        >Also in progress:
        <NuxtLink
          v-for="project in undated"
          :key="project.slug"
          :to="'/work/' + project.slug"
          >{{ project.title }}</NuxtLink
        >.</template
      >
    </figcaption>
  </figure>
</template>

<script setup lang="ts">
import { roles } from "~/data/career";
import { projects, afrolabs, smallWorks } from "~/data/work";

const jobs = roles.map((role) => ({ name: role.company, period: role.period }));
const own = projects
  .filter((project) => !roles.some((role) => role.company === project.title))
  .map((project) => ({
    name: project.title,
    period: project.period,
    to: "/work/" + project.slug,
  }));
const small = [...afrolabs, ...smallWorks].flatMap(({ title, period, href }) =>
  period ? [{ name: title, period, href }] : [],
);
const undated = projects.filter((project) => !/\d{4}/.test(project.period));

const yearsIn = (period: string) => (period.match(/\d{4}/g) || []).map(Number);
const all = [...jobs, ...own, ...small].flatMap((item) => yearsIn(item.period));
const first = Math.min(...all);
const last = Math.max(...all);
const years = Array.from({ length: last - first + 1 }, (_, i) => first + i);

const place = (
  items: { name: string; period: string; to?: string; href?: string }[],
) =>
  items
    .filter((item) => yearsIn(item.period).length)
    .map((item) => {
      const [start, end = start] = yearsIn(item.period);
      const open = item.period.includes("present");
      return { ...item, start, end: open ? last : end, open };
    })
    .sort((a, b) => a.start - b.start || b.end - a.end);

const groups = [
  { label: "Companies", kind: "is-job", items: place(jobs) },
  { label: "My own projects", kind: "is-own", items: place([...own, ...small]) },
];
</script>

<style scoped>
.timeline {
  --label: 180px;
  --period: 130px;
  margin: 0;
}

.timeline__axis,
.timeline__track {
  display: grid;
  grid-template-columns: repeat(var(--years), minmax(0, 1fr));
}

.timeline__axis {
  margin-left: calc(var(--label) + var(--period));
  padding-bottom: var(--space-2);
  font-size: var(--text-1);
  color: var(--muted);
  font-variant-numeric: tabular-nums;
}

h3 {
  padding: var(--space-3) 0 var(--space-1);
  border-top: 1px solid var(--border);
  font-size: var(--text-2);
  font-weight: 600;
}

section + section {
  margin-top: var(--space-3);
}

ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

li {
  display: grid;
  grid-template-columns: var(--label) var(--period) minmax(0, 1fr);
  align-items: center;
  min-height: 44px;
  font-size: var(--text-2);
}

li a,
figcaption a {
  font-weight: 500;
  color: var(--accent);
}

li a {
  justify-self: start;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
}

li a:hover,
figcaption a:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}

.timeline__period {
  color: var(--muted);
  font-variant-numeric: tabular-nums;
}

.timeline__track {
  align-self: stretch;
  align-items: center;
  background: linear-gradient(
      to right,
      var(--border-subtle) 1px,
      transparent 1px
    )
    0 0 / calc(100% / var(--years)) 100%;
}

i {
  height: 14px;
  margin-right: 2px;
  border-radius: 4px;
}

i.is-open {
  margin-right: 0;
  border-radius: 4px 0 0 4px;
}

i.is-job {
  background: var(--foreground);
}

i.is-own {
  background: var(--brand);
}

figcaption {
  margin-top: var(--space-3);
  font-size: var(--text-2);
  color: var(--muted);
}

@media (max-width: 720px) {
  .timeline__axis {
    margin-left: 0;
  }
  .timeline__axis span:nth-child(even) {
    visibility: hidden;
  }
  li {
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-rows: 44px 24px;
    padding-bottom: var(--space-2);
  }
  .timeline__track {
    grid-column: 1 / -1;
    height: 24px;
  }
}
</style>
