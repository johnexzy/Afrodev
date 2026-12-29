<template>
  <main id="main-content" tabindex="-1">
    <header class="page-hero about-hero">
      <div>
        <h1>Hey, I’m John Oba.</h1>
        <p>I’m a product engineer. Most people online know me as Afrodev.</p>
      </div>
      <img
        src="/images/john-oba.jpg"
        alt="John Oba smiling, wearing black over-ear headphones"
        width="460"
        height="460"
      />
    </header>

    <div class="story">
      <p>
        I started in 2016 with UNNKONET, a PHP site for students at the
        University of Nigeria, Nsukka. It had campus news and gist, a birthday
        page, and a GP calculator. I was frontend-heavy before I got into
        backends. Now I work across the whole product.
      </p>
      <p>
        In 2020 I <span class="whitespace-nowrap">co-founded</span
        >{{ " " }}StartupList Africa, and I still run its engineering. Around it
        I’ve worked on payments, live classes, smart contracts, and a voice
        model that reads the Bible.
      </p>
      <p>
        I like working with the teams on either side of a service. I want us to
        know who owns it, what happens when a dependency goes down, and what we
        can scale on its own when traffic grows.
      </p>
      <p>
        I also change my mind. I used to say real developers don’t need AI to
        help them, and then
        <NuxtLink :to="blogOrigin + '/rediscovering-ai-assisted-coding'"
          >I wrote about being wrong</NuxtLink
        >. When I took on KP Astro I knew nothing about astrology, and
        <NuxtLink :to="blogOrigin + '/from-zero-knowledge-to-kp-astro'"
          >learning its rules</NuxtLink
        >
        was more work than the software.
      </p>
    </div>

    <section class="section-block" aria-labelledby="years-heading">
      <div class="section-header">
        <div>
          <h2 id="years-heading">How the years overlap</h2>
          <p>
            StartupList Africa has run alongside everything else since 2020.
          </p>
        </div>
      </div>
      <CareerTimeline />
    </section>

    <section class="section-block" aria-labelledby="work-heading">
      <div class="section-header">
        <div>
          <h2 id="work-heading">Where I’ve worked</h2>
        </div>
        <a
          class="btn-pill"
          href="https://docs.google.com/document/d/1nhlf5X-M4HKSYbJ-e0UEuBLLmFAcIyYSc5T9wdHnazg/edit?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          >Resume ↗</a
        >
      </div>
      <CareerList :stops="roles" />
    </section>

    <section class="section-block" aria-labelledby="talks-heading">
      <div class="section-header">
        <div>
          <h2 id="talks-heading">Talks</h2>
          <p>Three years in a row at DevFest Ilorin.</p>
        </div>
      </div>
      <div class="surface-list">
        <a
          v-for="talk in talks"
          :key="talk.title"
          :href="talk.href"
          class="surface-row"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div>
            <h3>{{ talk.title }}</h3>
            <p>{{ talk.event }}</p>
          </div>
          <span class="surface-row__tag">{{ talk.year }}</span>
          <span class="surface-row__arrow" aria-hidden="true">↗</span>
        </a>
      </div>
    </section>

    <section class="section-block" aria-labelledby="enjoy-heading">
      <div class="section-header">
        <div>
          <h2 id="enjoy-heading">Problems I like</h2>
        </div>
      </div>
      <div class="practices">
        <div v-for="practice in practices" :key="practice.title">
          <h3>{{ practice.title }}</h3>
          <p>{{ practice.text }}</p>
          <NuxtLink :to="practice.to" class="text-link"
            >See {{ practice.example }} →</NuxtLink
          >
        </div>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { roles, talks } from "~/data/career";
import { blogOrigin } from "~/utils/site";

const practices = [
  {
    title: "Backend & real-time",
    text: "Keeping two video players in step without them fighting over which one is right.",
    example: "PeerPlay",
    to: "/work/peerplay",
  },
  {
    title: "AI & search",
    text: "Answers you can check. In Oystack, each one links back to the part of the paper it came from.",
    example: "Oystack",
    to: "/work/oystack",
  },
  {
    title: "Frontend & Mac apps",
    text: "Small apps that stay out of the way. Now lives in the menu bar and opens with a shortcut.",
    example: "Now",
    to: "/work/now",
  },
];

useSeoMeta({
  title: "About | John Oba",
  description:
    "John Oba, also known as Afrodev, is a product engineer and co-founder of StartupList Africa. Work history, talks, and projects since 2016.",
});
</script>

<style scoped>
.about-hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-5);
}

.about-hero img {
  flex: none;
  width: clamp(120px, 18vw, 220px);
  height: auto;
  border-radius: var(--radius-md);
}

@media (max-width: 720px) {
  .about-hero {
    flex-direction: column-reverse;
    align-items: flex-start;
  }
}

.story a {
  text-decoration: underline;
  text-decoration-color: var(--accent);
  text-underline-offset: 0.2em;
}

.story {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-3) var(--space-5);
  color: var(--fg);
}

.practices {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-5);
}

.practices > div {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding-top: 20px;
  border-top: 1px solid var(--border);
}

.practices h3 {
  font: 600 var(--text-4) / 1.35 var(--display);
  letter-spacing: -0.012em;
}

.practices p {
  flex: 1;
  margin: var(--space-2) 0;
  color: var(--muted);
}

@media (max-width: 860px) {
  .story,
  .practices {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
