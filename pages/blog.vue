<template>
  <main id="main-content" tabindex="-1">
    <header class="page-hero">
      <h1>Writing.</h1>
      <p>
        I write about the problems I run into building software, from keeping
        video playback in sync to fine-tuning a model for Bible narration. {{ data.length }} posts, {{ years }}.
      </p>

      <div class="blog-controls">
        <div class="search-box">
          <label for="writing-search" class="sr-only">Search posts</label>
          <svg class="search-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path
              d="m13.5 13.5 4 4M15 9A6 6 0 1 1 3 9a6 6 0 0 1 12 0Z"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
            />
          </svg>
          <input
            id="writing-search"
            v-model="search"
            type="search"
            placeholder="Search posts by title or topic…"
            autocomplete="off"
          />
          <button
            v-if="search"
            type="button"
            class="search-clear"
            aria-label="Clear search"
            @click="search = ''"
          >
            ×
          </button>
        </div>

        <div class="blog-filters-row">
          <nav aria-label="Filter writing by type" class="reading-pills">
            <NuxtLink
              v-for="filter in readingFilters"
              :key="filter.value"
              :to="readingLink(filter.value)"
              :aria-current="reading === filter.value ? 'page' : undefined"
              :class="['reading-pill', { 'is-active': reading === filter.value }]"
              >{{ filter.label }}</NuxtLink
            >
          </nav>

          <div class="topic-select-wrap">
            <label for="writing-topic" class="sr-only">Filter by topic</label>
            <select id="writing-topic" :value="topic" @change="changeTopic">
              <option value="">All topics</option>
              <option v-for="item in topics" :key="item" :value="item">
                {{ tagLabel(item) }}
              </option>
            </select>
          </div>
        </div>
      </div>
    </header>

    <p v-if="search || reading || topic" class="search-count" role="status">
      {{ filtered.length }} {{ filtered.length === 1 ? "post" : "posts" }}
    </p>

    <div class="archive-wrap">
      <ListArticles v-if="filtered.length" :data="filtered" />
      <div v-else class="empty-search">
        <h2>Nothing matched.</h2>
        <p>Try another keyword or clear your filters to see everything.</p>
        <button type="button" class="btn-primary" @click="clearFilters">
          Show all posts
        </button>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { articleTime, yearOf } from "~/utils/articles";
import { isReadingTag, tagLabel, tagLabels } from "~/utils/articleTags";

const route = useRoute();
const data = (
  await queryContent("/")
    .where({ draft: false })
    .only([
      "title",
      "description",
      "date",
      "read_time",
      "_path",
      "category",
      "tags",
    ])
    .find()
).sort((a, b) => articleTime(b.date) - articleTime(a.date));

const search = computed({
  get: () => (typeof route.query.q === "string" ? route.query.q : ""),
  set: (value: string) => {
    navigateTo(
      { path: route.path, query: { ...route.query, q: value || undefined } },
      { replace: true },
    );
  },
});

const readingFilters = [
  { value: "", label: "All" },
  { value: "technical", label: "Technical" },
  { value: "less-technical", label: "Less technical" },
];

const topics = [...new Set(data.flatMap((article) => article.tags || []))]
  .filter((tag) => !isReadingTag(tag))
  .sort((a, b) => tagLabel(a).localeCompare(tagLabel(b)));

const reading = computed(() =>
  typeof route.query.reading === "string" &&
  readingFilters.some((filter) => filter.value === route.query.reading)
    ? route.query.reading
    : "",
);

const topic = computed(() =>
  typeof route.query.topic === "string" && topics.includes(route.query.topic)
    ? route.query.topic
    : "",
);

const readingLink = (value: string) => ({
  path: route.path,
  query: {
    ...(value ? { reading: value } : {}),
    ...(topic.value ? { topic: topic.value } : {}),
    ...(search.value ? { q: search.value } : {}),
  },
});

function changeTopic(event: Event) {
  const value = (event.target as HTMLSelectElement).value;
  navigateTo({
    path: route.path,
    query: {
      ...(reading.value ? { reading: reading.value } : {}),
      ...(value ? { topic: value } : {}),
      ...(search.value ? { q: search.value } : {}),
    },
  });
}

function clearFilters() {
  navigateTo({ path: route.path });
}

const filtered = computed(() =>
  data.filter((article) => {
    if (reading.value && !article.tags?.includes(reading.value)) return false;
    if (topic.value && !article.tags?.includes(topic.value)) return false;
    return [
      article.title,
      article.description,
      article.category,
      article._path?.replace(/[-/]/g, " "),
      ...(article.tags || []).map((tag) => tagLabels[tag] || tag),
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.value.trim().toLowerCase());
  }),
);

const years = data.length
  ? yearOf(data[data.length - 1].date) + "–" + yearOf(data[0].date)
  : "";

useSeoMeta({
  title: "Writing | John Oba",
  description:
    "John Oba (Afrodev) on the problems behind real projects, from syncing video playback to fine-tuning a model for Bible narration.",
});
</script>

<style scoped>
.blog-controls {
  margin-top: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.search-box {
  display: flex;
  align-items: center;
  gap: 10px;
  max-width: 560px;
  min-height: 48px;
  padding: 0 12px 0 16px;
  border-radius: var(--radius-sm);
  background: var(--card);
  border: 1px solid var(--control-border);
}

.search-box:focus-within {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.search-icon {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  color: var(--faint);
}

.search-box input {
  width: 100%;
  min-width: 0;
  border: 0;
  background: transparent;
  color: var(--foreground);
  font-size: var(--text-2);
  outline: none;
}

.search-box input::placeholder {
  color: var(--faint);
}

.search-clear {
  width: 44px;
  height: 44px;
  margin-right: -10px;
  border: 0;
  background: transparent;
  color: var(--muted);
  font-size: var(--text-3);
  flex-shrink: 0;
}

.blog-filters-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.reading-pills {
  display: inline-flex;
  gap: 4px;
  padding: 4px;
  border-radius: var(--radius-sm);
  background: var(--card);
  border: 1px solid var(--border);
}

.reading-pill {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 13px;
  border-radius: var(--radius-sm);
  font-size: var(--text-2);
  font-weight: 500;
  color: var(--muted);
  transition:
    background-color 150ms ease,
    color 150ms ease;
}

.reading-pill:hover {
  color: var(--foreground);
}

.reading-pill.is-active {
  background: var(--foreground);
  color: var(--background);
  font-weight: 600;
}

.topic-select-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.topic-select-wrap::after {
  content: "";
  position: absolute;
  right: 14px;
  top: 50%;
  width: 7px;
  height: 7px;
  border-right: 1.6px solid var(--muted);
  border-bottom: 1.6px solid var(--muted);
  transform: translateY(-65%) rotate(45deg);
  pointer-events: none;
}

.topic-select-wrap select {
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  height: 44px;
  padding: 10px 36px 10px 14px;
  border-radius: var(--radius-sm);
  background-color: var(--card);
  background-image: none;
  border: 1px solid var(--control-border);
  color: var(--foreground);
  font-size: var(--text-2);
  font-weight: 500;
  line-height: 22px;
  cursor: pointer;
}

.search-count {
  margin-bottom: var(--space-4);
  font: 500 var(--text-2) var(--sans);
  color: var(--muted);
}

.empty-search {
  padding: var(--space-5) 0;
  border-top: 1px solid var(--border);
}

.empty-search h2 {
  font: 600 var(--text-5)/1.2 var(--display);
  letter-spacing: -0.03em;
}

.empty-search p {
  margin: 10px 0 22px;
  color: var(--muted);
  font-size: var(--text-2);
}
</style>
