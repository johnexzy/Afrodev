<template>
  <div class="surface-list">
    <NuxtLink
      v-for="article in articles"
      :key="article._path"
      :to="blogSite ? article._path : blogOrigin + article._path"
      class="surface-row"
    >
      <h3>{{ article.title }}</h3>
      <time class="surface-row__tag" :datetime="isoDate(article.date)"
        >{{ shortDate(article.date) }}, {{ yearOf(article.date) }}</time
      >
      <span class="surface-row__arrow" aria-hidden="true">→</span>
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { isoDate, shortDate, yearOf } from "~/utils/articles";
import { blogOrigin } from "~/utils/site";

defineProps<{ articles: { title?: string; date?: string; _path?: string }[] }>();
const blogSite = useRuntimeConfig().public.blogSite;
</script>
