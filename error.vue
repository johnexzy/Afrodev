<template>
  <NuxtLayout>
    <main id="main-content" tabindex="-1">
      <section class="page-hero">
        <h1>
          {{
            error.statusCode === 404 ? "Page not found." : "Something broke."
          }}
        </h1>
        <p>
          {{
            error.statusCode === 404
              ? "There’s nothing at this address. Projects and writing are in the menu above."
              : "This page didn’t load. Try reloading it."
          }}
        </p>
        <p class="error-code">Error {{ error.statusCode }}</p>
        <div class="error-actions">
          <button
            type="button"
            class="btn-primary"
            @click="clearError({ redirect: '/' })"
          >
            Back home
          </button>
        </div>
      </section>
    </main>
  </NuxtLayout>
</template>

<script setup lang="ts">
import type { NuxtError } from "#app";
defineProps<{ error: NuxtError }>();
useSeoMeta({ title: "Page unavailable | John Oba", robots: "noindex" });
</script>

<style scoped>
.page-hero .error-code {
  margin-top: var(--space-2);
  font-size: var(--text-2);
}

.error-actions {
  margin-top: var(--space-4);
}
</style>
