<template>
  <div class="archive">
    <section v-for="group in groups" :key="group.year" class="archive__year">
      <div>
        <h2>{{ group.year }}</h2>
        <p>
          {{ group.articles.length }}
          {{ group.articles.length === 1 ? "post" : "posts" }}
        </p>
      </div>
      <div class="surface-list">
        <NuxtLink
          v-for="article in group.articles"
          :key="article._path"
          :to="blogSite ? article._path : blogOrigin + article._path"
          class="surface-row"
        >
          <div>
            <h3>{{ article.title }}</h3>
            <p>{{ article.description }}</p>
          </div>
          <span class="surface-row__tag">
            <time :datetime="isoDate(article.date)">{{
              shortDate(article.date)
            }}</time
            ><template v-if="article.read_time"
              >, {{ article.read_time }}</template
            >
          </span>
          <span class="surface-row__arrow" aria-hidden="true">→</span>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { isoDate, shortDate, yearOf } from "~/utils/articles";
import { blogOrigin } from "~/utils/site";

interface Article {
  title?: string;
  date?: string;
  read_time?: string;
  _path?: string;
  description?: string;
}

// Expects articles newest first.
const props = defineProps<{ data: Article[] }>();
const blogSite = useRuntimeConfig().public.blogSite;

const groups = computed(() => {
  const years = new Map<string, Article[]>();
  for (const article of props.data) {
    const year = yearOf(article.date);
    years.set(year, [...(years.get(year) || []), article]);
  }
  return Array.from(years, ([year, articles]) => ({ year, articles }));
});
</script>

<style scoped>
.archive {
  display: grid;
  margin-top: var(--space-3);
  gap: var(--space-6);
}

.archive__year {
  display: grid;
  grid-template-columns: 140px minmax(0, 1fr);
  gap: var(--space-3) var(--space-5);
}

h2 {
  font: 600 var(--text-5) / 1.2 var(--display);
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}

.archive__year > div:first-child p {
  font-size: var(--text-2);
  color: var(--muted);
}

@media (max-width: 860px) {
  .archive__year {
    grid-template-columns: minmax(0, 1fr);
  }
  .archive__year > div:first-child {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
  }
}
</style>
