<template>
  <main id="main-content" tabindex="-1">
    <header class="page-hero detail-hero">
      <NuxtLink to="/portfolio" class="back-pill">← All projects</NuxtLink>
      <h1>{{ project.title }}</h1>
      <p>{{ project.summary }}</p>
      <div class="detail-links">
        <NuxtLink
          v-for="(link, index) in project.links"
          :key="link.href"
          :to="link.href"
          :external="!link.href.startsWith('/')"
          :target="
            link.href.startsWith('https://') &&
            !link.href.startsWith(blogOrigin)
              ? '_blank'
              : undefined
          "
          rel="noopener noreferrer"
          :class="index === 0 ? 'btn-primary' : 'btn-pill'"
        >
          <span>{{ link.label }}</span>
          <span v-if="!link.href.startsWith('mailto:')" aria-hidden="true">{{
            link.href.startsWith(blogOrigin) ? "→" : "↗"
          }}</span>
        </NuxtLink>
      </div>
    </header>

    <figure class="detail-figure">
      <WorkExhibit :variant="project.visual" class="detail-exhibit" />
      <figcaption>
        {{ captions[project.visual] || "An illustration, not a screenshot." }}
      </figcaption>
    </figure>

    <div class="detail-body">
      <dl class="facts">
        <div>
          <dt>Role</dt>
          <dd>{{ project.role }}</dd>
        </div>
        <div>
          <dt>When</dt>
          <dd>{{ project.period }}</dd>
        </div>
        <div>
          <dt>What it is</dt>
          <dd>{{ project.category }}</dd>
        </div>
        <div>
          <dt>Built with</dt>
          <dd v-for="tech in project.stack" :key="tech">{{ tech }}</dd>
        </div>
      </dl>

      <div class="detail-story">
        <p class="detail-introduction">{{ project.description }}</p>

        <section v-if="project.slug === 'pixelator'" class="detail-demo">
          <h2>Try it</h2>
          <PixelMark
            >This redraws my mark in your browser, averaging the colour in each
            block like the plugin does.</PixelMark
          >
        </section>
        <ProjectPlayground
          v-else-if="project.slug === 'now' || project.slug === 'peerplay'"
          :project="project.slug"
          class="detail-demo"
        />

        <section v-for="section in project.details" :key="section.title">
          <h2>{{ section.title }}</h2>
          <p>{{ section.text }}</p>
        </section>
      </div>
    </div>

    <NuxtLink :to="'/work/' + nextProject.slug" class="next-work">
      <span class="eyebrow">Next project</span>
      <h2>{{ nextProject.title }} <span aria-hidden="true">→</span></h2>
      <p>{{ nextProject.summary }}</p>
    </NuxtLink>
  </main>
</template>

<script setup lang="ts">
import { projects } from "~/data/work";
import { blogOrigin } from "~/utils/site";

const route = useRoute();
const project = projects.find((p) => p.slug === route.params.slug);
if (!project)
  throw createError({ statusCode: 404, statusMessage: "Project not found" });

const nextProject = projects[(projects.indexOf(project) + 1) % projects.length];

const captions: Partial<Record<typeof project.visual, string>> = {
  atlas: "Pages from startuplist.africa.",
  tools: "A page from box.tools.",
  voice: "A real spectrogram from the evaluation, in an illustrated player.",
};

useSeoMeta({
  title: project.title + " | John Oba",
  description: project.summary,
  ogTitle: project.title + " | John Oba",
  ogDescription: project.summary,
});
</script>

<style scoped>
.detail-hero {
  padding-top: var(--space-4);
}

.detail-hero h1 {
  margin-top: var(--space-4);
}

.detail-links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-4);
}

.detail-figure {
  margin: 0;
}

.detail-exhibit {
  height: clamp(300px, 44vw, 520px);
  border-radius: var(--radius-md);
}

figcaption {
  margin-top: var(--space-2);
  font-size: var(--text-2);
  color: var(--muted);
}

.detail-body {
  display: grid;
  grid-template-columns: 220px minmax(0, 640px);
  gap: var(--space-6);
  margin-top: var(--space-6);
}

.facts {
  display: grid;
  align-content: start;
  gap: var(--space-4);
  margin: 0;
  font-size: var(--text-2);
}

dt {
  color: var(--muted);
}

dd {
  margin: 0;
  font-weight: 500;
}

.detail-introduction {
  font-size: var(--text-4);
  line-height: 1.55;
}

.detail-story > section {
  margin-top: var(--space-5);
}

.detail-story :deep(h2) {
  font: 600 var(--text-5) / 1.25 var(--display);
  letter-spacing: -0.02em;
}

.detail-story section > p {
  margin-top: var(--space-2);
  color: var(--fg);
}

.detail-story > .detail-demo {
  padding: var(--space-4) 0;
  border-block: 1px solid var(--border);
}

.detail-demo .pixel-mark {
  max-width: 340px;
  margin-top: var(--space-3);
}

.next-work {
  display: block;
  margin-top: var(--space-7);
  padding-top: var(--space-4);
  border-top: 1px solid var(--border);
}

.next-work h2 {
  margin-top: var(--space-1);
  font: 600 var(--text-6) / 1.15 var(--display);
  letter-spacing: -0.025em;
}

.next-work h2 span {
  color: var(--accent);
}

.next-work p {
  margin-top: var(--space-2);
  color: var(--muted);
}

.next-work:hover h2 {
  color: var(--accent);
}

@media (max-width: 860px) {
  .detail-body {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-5);
    margin-top: var(--space-5);
  }
  .facts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    order: 2;
    padding-top: var(--space-4);
    border-top: 1px solid var(--border);
  }
}
</style>
