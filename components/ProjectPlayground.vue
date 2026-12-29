<template>
  <section aria-labelledby="demo-heading">
    <h2 id="demo-heading">Try it</h2>
    <div class="playground-inner">
      <template v-if="project === 'now'">
        <div class="sample-clips" role="group" aria-label="Sample clips">
          <button
            v-for="(clip, index) in clips"
            :key="clip"
            type="button"
            :aria-pressed="selected === index"
            @click="selected = index"
            @keydown.right.prevent="moveClip(index + 1, $event)"
            @keydown.left.prevent="moveClip(index - 1, $event)"
          >
            <span>{{ index + 1 }}</span>
            <span>{{ clip }}</span>
          </button>
        </div>
        <p class="demo-feedback" role="status">
          Selected: <strong>{{ clips[selected] }}</strong>
          <span>Just a preview. Nothing is copied to your clipboard.</span>
        </p>
      </template>

      <template v-else>
        <div class="playback-demo">
          <div v-for="person in ['You', 'Friend']" :key="person">
            <div class="playback-demo__head">
              <span>{{ person }}</span>
              <output>
                {{ Math.floor((position * 2.58) / 60) }}:{{
                  String(Math.floor((position * 2.58) % 60)).padStart(2, "0")
                }}
              </output>
            </div>
            <div class="playback-track">
              <i :style="{ width: position + '%' }" />
            </div>
          </div>
        </div>
        <label class="range-label" for="playback-position">
          <span>Playback position</span>
          <output>{{ position }}%</output>
        </label>
        <input
          id="playback-position"
          v-model.number="position"
          type="range"
          min="0"
          max="100"
        />
        <p class="demo-footnote">
          Drag the slider to scrub both players together. In the real app, seek
          events sync over WebSockets.
        </p>
      </template>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ project: string }>();
const selected = ref(1);
const position = ref(33);
const clips = [
  "API key",
  "GitHub URL",
  "Screenshot",
  "invoice.pdf",
  "#ff4d00",
  "SQL query",
  "Draft text",
];

function moveClip(index: number, event: KeyboardEvent) {
  selected.value = (index + clips.length) % clips.length;
  const parent = (event.currentTarget as HTMLElement).parentElement;
  (
    parent?.querySelectorAll("button")[selected.value] as HTMLButtonElement
  )?.focus();
}
</script>

<style scoped>
.playground-inner {
  margin-top: var(--space-3);
}

.range-label {
  display: flex;
  justify-content: space-between;
  font: 500 var(--text-2) var(--sans);
  color: var(--muted);
  margin: 8px 0 10px;
}

input[type="range"] {
  width: 100%;
  accent-color: var(--accent);
  height: 44px;
  cursor: ew-resize;
}

.sample-clips {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 7px;
}

.sample-clips button {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  text-align: left;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  padding: 10px 8px;
  min-height: 82px;
  background: var(--surface);
  font-size: var(--text-2);
  font-weight: 500;
  color: var(--foreground);
  transition:
    transform 180ms var(--ease-out),
    border-color 150ms ease,
    background-color 150ms ease;
}

.sample-clips button > span:first-child {
  font: 500 var(--text-2) var(--sans);
  color: var(--faint);
}

.sample-clips [aria-pressed="true"] {
  border-color: var(--accent);
  background: var(--accent-soft);
  color: var(--accent);
  transform: translateY(-2px);
}

.sample-clips [aria-pressed="true"] > span:first-child {
  color: inherit;
}

.demo-feedback {
  font-size: var(--text-2);
  margin-top: 16px;
  line-height: 1.6;
}

.demo-feedback > span {
  display: block;
  font-size: var(--text-2);
  color: var(--muted);
  margin-top: 3px;
}

.playback-demo {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
  margin-bottom: 22px;
}

.playback-demo > div {
  padding: 14px;
  border-radius: var(--radius-sm);
  background: var(--surface);
  border: 1px solid var(--border-subtle);
  font: 500 var(--text-2) var(--sans);
}

.playback-demo__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.playback-demo__head output {
  color: var(--muted);
}

.playback-track {
  height: 6px;
  border-radius: var(--radius-md);
  background: var(--border);
  overflow: hidden;
}

.playback-track i {
  display: block;
  height: 100%;
  border-radius: var(--radius-md);
  background: var(--accent);
}

.demo-footnote {
  font-size: var(--text-2);
  color: var(--muted);
  line-height: 1.65;
  margin-top: 10px;
}

@media (max-width: 600px) {
  .sample-clips {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .playback-demo {
    grid-template-columns: 1fr;
  }
}
</style>
