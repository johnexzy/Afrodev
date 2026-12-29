<template>
  <main id="main-content" tabindex="-1">
    <header class="page-hero">
      <h1>Things I’ve built.</h1>
      <p>
        StartupList Africa has been running since 2020. Some of the others took
        a few days.
      </p>

      <div class="filter-bar" role="group" aria-label="Filter projects">
        <button
          v-for="filter in filters"
          :key="filter"
          type="button"
          :class="['filter-pill', { 'is-active': activeFilter === filter }]"
          :aria-pressed="activeFilter === filter"
          @click="activeFilter = filter"
        >
          <span>{{ filter }}</span>
          <span class="filter-pill__count">{{ countFor(filter) }}</span>
        </button>
      </div>
    </header>

    <p class="sr-only" role="status">
      {{ visibleProjects.length }}
      {{ visibleProjects.length === 1 ? "project" : "projects" }} shown
    </p>

    <section class="portfolio-grid-wrap">
      <div class="portfolio-grid">
        <NuxtLink
          v-for="project in visibleProjects"
          :key="project.slug"
          :to="'/work/' + project.slug"
          class="bento-card"
        >
          <WorkExhibit :variant="project.visual" class="bento-card__visual" />
          <div class="bento-card__body">
            <div>
              <div class="bento-card__meta">
                {{ project.category }}, {{ project.period.toLowerCase() }}
              </div>
              <h2 class="bento-card__title">{{ project.title }}</h2>
              <p class="bento-card__summary">{{ project.summary }}</p>
            </div>
            <span class="bento-card__arrow" aria-hidden="true">→</span>
          </div>
        </NuxtLink>
      </div>
    </section>

    <section class="section-block">
      <div class="section-header">
        <div>
          <h2>AfroLabs</h2>
          <p>The web3 team I co-founded. We built these between 2021 and 2023.</p>
        </div>
        <a
          href="https://github.com/AfroLabsInc"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-pill"
          >AfroLabs on GitHub ↗</a
        >
      </div>
      <WorkRows :items="afrolabs" />
    </section>

    <section class="section-block">
      <div class="section-header">
        <div>
          <h2>Smaller repos &amp; older experiments</h2>
        </div>
        <a
          href="https://github.com/johnexzy"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-pill"
          >GitHub ↗</a
        >
      </div>
      <WorkRows :items="smallWorks" />
    </section>

    <section class="section-block">
      <div class="section-header">
        <div>
          <h2>Client &amp; team work</h2>
        </div>
        <NuxtLink to="/about" class="btn-pill">Work history →</NuxtLink>
      </div>
      <WorkRows :items="collaborations" />
    </section>
  </main>
</template>

<script setup lang="ts">
import { projects, afrolabs, smallWorks, collaborations } from "~/data/work";

const filters = ["All", "Products", "Open source", "Experiments"];
const activeFilter = ref("All");
const kinds: Record<string, string> = {
  Products: "Product",
  "Open source": "Open source",
  Experiments: "Experiment",
};

const countFor = (filter: string) =>
  filter === "All"
    ? projects.length
    : projects.filter((p) => p.kind === kinds[filter]).length;

const visibleProjects = computed(() =>
  activeFilter.value === "All"
    ? projects
    : projects.filter((p) => p.kind === kinds[activeFilter.value]),
);

useSeoMeta({
  title: "Projects | John Oba",
  description:
    "StartupList Africa, Now, Oystack, Pixelator, and everything else John Oba (Afrodev) has built.",
  ogTitle: "Projects | John Oba",
});
</script>

<style scoped>
.filter-bar {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: var(--space-4);
  padding: 5px;
  border-radius: var(--radius-sm);
  background: var(--card);
  border: 1px solid var(--border);
}

.filter-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 14px;
  border-radius: var(--radius-sm);
  border: 0;
  background: transparent;
  font-size: var(--text-2);
  font-weight: 500;
  color: var(--muted);
  transition:
    background-color 150ms ease,
    color 150ms ease;
}

.filter-pill:hover {
  color: var(--foreground);
}

.filter-pill.is-active {
  background: var(--foreground);
  color: var(--background);
  font-weight: 600;
}

.filter-pill__count {
  font: 500 var(--text-2)/1 var(--sans);
}

.portfolio-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-6) var(--space-5);
}

@media (max-width: 720px) {
  .portfolio-grid {
    grid-template-columns: 1fr;
  }
}
</style>
