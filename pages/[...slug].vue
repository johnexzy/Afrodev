<template>
  <main
    v-if="data"
    id="main-content"
    class="article-page reading-column"
    tabindex="-1"
  >
    <header class="article-header">
      <NuxtLink :to="writingHome" class="back-pill">← All writing</NuxtLink>
      <h1>{{ data.title }}</h1>
      <p v-if="data.description" class="article-lead">{{ data.description }}</p>
      <div class="article-meta">
        <span
          ><time :datetime="isoDate(data.date)">{{ data.date }}</time
          >, {{ data.read_time }} read</span
        >
        <nav v-if="data.tags?.length" aria-label="Article tags">
          <NuxtLink v-for="tag in data.tags" :key="tag" :to="tagLink(tag)">{{
            tagLabel(tag)
          }}</NuxtLink>
        </nav>
      </div>
    </header>

    <figure v-if="data.featured_image" class="article-cover">
      <img :src="data.featured_image" :alt="data.title" decoding="async" />
    </figure>

    <details v-if="outline.length" class="article-outline">
      <summary>
        <span>In this article</span>
        <span class="outline-plus" aria-hidden="true">+</span>
      </summary>
      <nav aria-label="Table of contents">
        <a
          v-for="heading in outline"
          :key="heading.id"
          :href="'#' + heading.id"
          >{{ heading.text }}</a
        >
      </nav>
    </details>

    <article class="article-content">
      <ContentRenderer :value="data" class="prose" />
    </article>

    <section
      id="commentSection"
      class="article-comments"
      aria-labelledby="responses-heading"
    >
      <h2 id="responses-heading">Comments</h2>
      <template v-if="!commentsOpen">
        <p>Got a question, correction, or thought to add?</p>
        <button type="button" class="btn-primary" @click="commentsOpen = true">
          Load comments
        </button>
        <small
          >Powered by utteranc.es. You’ll need a GitHub account to
          comment.</small
        >
      </template>
      <ClientOnly v-else>
        <Comments :key="colorMode.value" :is-dark="colorMode.value === 'dark'" />
      </ClientOnly>
    </section>

    <section v-if="moreArticles.length" class="more-stories">
      <div class="section-header">
        <h2>More posts</h2>
        <NuxtLink :to="writingHome" class="text-link">All posts →</NuxtLink>
      </div>
      <ArticleRows :articles="moreArticles" />
    </section>
  </main>
</template>

<script setup lang="ts">
import { blogOrigin, mainOrigin } from "~/utils/site";
import { withBase } from "ufo";
import { articleTime, isoDate } from "~/utils/articles";
import { isReadingTag, tagLabel } from "~/utils/articleTags";

const { path } = useRoute();
const writingHome = useRuntimeConfig().public.blogSite ? "/" : blogOrigin;
const tagLink = (tag: string) =>
  `${writingHome}?${isReadingTag(tag) ? "reading" : "topic"}=${encodeURIComponent(tag)}`;

const colorMode = useColorMode();
const commentsOpen = ref(false);

const { data } = await useAsyncData(`content-${path}`, () =>
  queryContent().where({ _path: path, draft: false }).findOne(),
);

if (!data.value)
  throw createError({
    statusCode: 404,
    statusMessage: "Writing not found",
    fatal: true,
  });

const { data: articles } = await useAsyncData("reading-index", () =>
  queryContent("/")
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
    .find(),
);

const moreArticles = computed(() =>
  (articles.value || [])
    .filter((article) => article._path !== path)
    .sort((a, b) => articleTime(b.date) - articleTime(a.date))
    .slice(0, 3),
);

const outline = computed(() => data.value?.body?.toc?.links || []);
const ogImage = computed(() =>
  data.value?.og_image ? withBase(data.value.og_image, mainOrigin) : undefined,
);

useSeoMeta({
  title: () => data.value?.title,
  ogTitle: () => data.value?.title,
  description: () => data.value?.description,
  ogDescription: () => data.value?.description,
  ogImage,
  author: () => data.value?.author,
  ogType: "article",
  twitterCard: "summary_large_image",
});
</script>

<style scoped>
.article-header {
  padding: var(--space-4) 0 var(--space-5);
}

.article-header h1 {
  margin-top: var(--space-4);
  font: 600 var(--text-6) / 1.15 var(--display);
  letter-spacing: -0.025em;
  text-wrap: balance;
}

.article-lead {
  margin-top: var(--space-3);
  font-size: var(--text-4);
  line-height: 1.5;
  color: var(--muted);
}

.article-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0 var(--space-4);
  margin-top: var(--space-3);
  font-size: var(--text-2);
  color: var(--muted);
}

.article-meta nav {
  display: flex;
  gap: var(--space-3);
}

.article-meta a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-weight: 500;
  color: var(--accent);
}

.article-meta a:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}

.article-cover {
  margin: 0 0 var(--space-5);
}

.article-cover img {
  display: block;
  width: 100%;
  max-height: 440px;
  object-fit: cover;
  border-radius: var(--radius-md);
}

.article-outline {
  margin: var(--space-5) 0;
  border-block: 1px solid var(--border);
}

.article-outline summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 56px;
  cursor: pointer;
  list-style: none;
  font-weight: 600;
}

.article-outline summary::-webkit-details-marker {
  display: none;
}

.outline-plus {
  font-size: var(--text-5);
  line-height: 1;
  color: var(--accent);
  transition: transform 180ms var(--ease-out);
}

.article-outline[open] .outline-plus {
  transform: rotate(45deg);
}

.article-outline nav {
  display: grid;
  padding-bottom: var(--space-3);
}

.article-outline nav a {
  padding: var(--space-2) 0;
  color: var(--muted);
}

.article-outline nav a:hover {
  color: var(--accent);
}

.article-comments {
  margin-top: var(--space-6);
  padding-top: var(--space-4);
  border-top: 1px solid var(--border);
}

.article-comments h2 {
  font: 600 var(--text-5) / 1.25 var(--display);
  letter-spacing: -0.02em;
}

.article-comments > p {
  margin: var(--space-2) 0 var(--space-3);
  color: var(--muted);
}

.article-comments > small {
  display: block;
  margin-top: var(--space-3);
  font-size: var(--text-2);
  color: var(--muted);
}

.more-stories {
  margin-top: var(--space-6);
}
</style>
