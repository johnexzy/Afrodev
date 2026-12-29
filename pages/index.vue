<template>
  <main id="main-content" tabindex="-1">
    <section class="intro">
      <div>
        <h1>
          I’m John Oba. I build backends, and fix small things that annoy me.
        </h1>
        <p class="intro__lead">
          Software engineer in Lagos. I <span class="whitespace-nowrap">co-founded</span>{{ " " }}
          <a href="https://www.startuplist.africa" target="_blank" rel="noopener"
            >StartupList Africa</a
          >
          in 2020 and architected the data engine behind it. When I kept losing
          things I’d copied, I built a clipboard app. When I got tired of
          placing pixels by hand in Figma, I built a plugin.
        </p>
        <div class="intro__actions">
          <a class="btn-primary" href="#work">See my work</a>
          <button type="button" class="btn-pill" @click="copyEmail">
            {{ copied ? "Email copied" : "Copy my email" }}
          </button>
          <span class="sr-only" role="status">{{
            copied ? email + " copied" : ""
          }}</span>
        </div>
      </div>
      <PixelMark class="intro__mark" />
    </section>

    <section id="work" class="section-block" aria-labelledby="work-heading">
      <div class="section-header">
        <h2 id="work-heading">Selected work</h2>
        <NuxtLink to="/portfolio" class="text-link">All projects →</NuxtLink>
      </div>

      <NuxtLink :to="'/work/' + lead.slug" class="bento-card lead">
        <WorkExhibit
          :variant="lead.visual"
          class="bento-card__visual lead__visual"
        />
        <div class="lead__body">
          <div>
            <div class="bento-card__meta">{{ lead.role }}, {{ lead.period }}</div>
            <h3 class="bento-card__title">
              {{ lead.title }}
              <span class="bento-card__arrow" aria-hidden="true">→</span>
            </h3>
          </div>
          <p>{{ lead.description }}</p>
        </div>
      </NuxtLink>

      <div class="pair">
        <NuxtLink
          v-for="project in pair"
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
              <h3 class="bento-card__title">{{ project.title }}</h3>
              <p class="bento-card__summary">{{ project.summary }}</p>
            </div>
            <span class="bento-card__arrow" aria-hidden="true">→</span>
          </div>
        </NuxtLink>
      </div>

      <div class="surface-list rest">
        <NuxtLink
          v-for="project in rest"
          :key="project.slug"
          :to="'/work/' + project.slug"
          class="surface-row"
        >
          <div>
            <h3>{{ project.title }}</h3>
            <p>{{ project.summary }}</p>
          </div>
          <span class="surface-row__tag">{{ project.period }}</span>
          <span class="surface-row__arrow" aria-hidden="true">→</span>
        </NuxtLink>
      </div>
    </section>

    <section class="section-block" aria-labelledby="path-heading">
      <div class="section-header">
        <div>
          <h2 id="path-heading">How I got here</h2>
          <p>
            It started with a campus news site in 2016. StartupList Africa has
            run alongside every job since 2020.
          </p>
        </div>
        <NuxtLink to="/about" class="text-link">More about me →</NuxtLink>
      </div>
      <CareerList :stops="path" />
    </section>

    <section class="section-block" aria-labelledby="writing-heading">
      <div class="section-header">
        <div>
          <h2 id="writing-heading">Latest writing</h2>
          <p>
            {{ articles.length }} posts since {{ firstYear }}, about problems
            I ran into while building.
          </p>
        </div>
        <NuxtLink :to="blogOrigin" class="text-link">All posts →</NuxtLink>
      </div>
      <ArticleRows :articles="articles.slice(0, 4)" />
    </section>
  </main>
</template>

<script setup lang="ts">
import { roles } from "~/data/career";
import { projects } from "~/data/work";
import { articleTime, yearOf } from "~/utils/articles";
import { blogOrigin, email } from "~/utils/site";

const copied = ref(false);
async function copyEmail() {
  await navigator.clipboard.writeText(email);
  copied.value = true;
  setTimeout(() => (copied.value = false), 2000);
}

const featured = ["startuplist-africa", "now", "oystack"];
const [lead, ...pair] = featured.map(
  (slug) => projects.find((project) => project.slug === slug)!,
);
const rest = projects.filter((project) => !featured.includes(project.slug));

const path = [
  ...[...roles].reverse(),
  {
    period: "2026",
    company: "Now and UseUI",
    title: "Creator, open source",
    description:
      "A clipboard manager that keeps your last 7 clips, and a server that lets AI agents use Mac apps while you keep working.",
  },
];

const articles = (
  await queryContent("/")
    .where({ draft: false })
    .only(["title", "date", "_path"])
    .find()
).sort((a, b) => articleTime(b.date) - articleTime(a.date));
const firstYear = yearOf(articles.at(-1)?.date);

useSeoMeta({
  title: "John Oba (Afrodev) | Software Engineer",
  description:
    "Software engineer in Lagos. Co-founder of StartupList Africa, and maker of Now, UseUI, and Pixelator.",
  ogTitle: "John Oba (Afrodev) | Software Engineer",
  ogDescription:
    "Projects, open-source tools, and writing by John Oba (Afrodev).",
  twitterCard: "summary",
});
</script>

<style scoped>
.intro {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 340px);
  align-items: center;
  gap: clamp(40px, 8vw, 112px);
  padding-top: var(--space-6);
}

.intro h1 {
  font: 600 var(--text-7) / 1.05 var(--display);
  letter-spacing: -0.035em;
  text-wrap: balance;
}

.intro__lead {
  margin-top: var(--space-4);
  max-width: 52ch;
  font-size: var(--text-4);
  line-height: 1.5;
  color: var(--muted);
}

.intro__lead a {
  color: var(--foreground);
  text-decoration: underline;
  text-decoration-color: var(--accent);
  text-decoration-thickness: 1px;
  text-underline-offset: 4px;
}

.intro__lead a:hover {
  color: var(--accent);
}

.intro__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-5);
}

.lead__visual {
  height: clamp(300px, 44vw, 520px);
}

.lead__body {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-3) var(--space-5);
  padding-top: var(--space-4);
}

.lead__body > p {
  color: var(--muted);
}

.pair {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-5);
  margin-top: var(--space-6);
}

.rest {
  margin-top: var(--space-6);
}

@media (max-width: 860px) {
  .intro {
    grid-template-columns: minmax(0, 1fr);
    padding-top: var(--space-5);
  }
  .intro__mark {
    max-width: 300px;
  }
  .lead__body,
  .pair {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
