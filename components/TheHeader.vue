<template>
  <header class="site-header">
    <div class="site-width site-header__inner">
      <NuxtLink
        :to="blogSite ? mainOrigin : '/'"
        :external="blogSite"
        class="brand"
        aria-label="John Oba, home"
      >
        <BrandMark />
        <span class="brand__name">John Oba</span>
      </NuxtLink>

      <nav aria-label="Primary navigation">
        <NuxtLink
          v-for="item in navigation"
          :key="item.to"
          :to="item.to"
          :external="item.to.startsWith('https://')"
          :aria-current="isActive(item.label) ? 'page' : undefined"
          class="nav-item"
          >{{ item.label }}</NuxtLink
        >
      </nav>

      <button
        class="theme-btn"
        type="button"
        aria-label="Switch between light and dark"
        title="Light or dark"
        @click="toggleTheme"
      >
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <circle
            cx="10"
            cy="10"
            r="7.2"
            stroke="currentColor"
            stroke-width="1.6"
          />
          <path d="M10 2.8A7.2 7.2 0 0 1 10 17.2Z" fill="currentColor" />
        </svg>
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
import { blogOrigin, mainOrigin } from "~/utils/site";

const route = useRoute();
const error = useError();
const colorMode = useColorMode();
const blogSite = useRuntimeConfig().public.blogSite;

const isDark = computed(() => colorMode.value === "dark");

const navigation = [
  { label: "Projects", to: blogSite ? mainOrigin + "/portfolio" : "/portfolio" },
  { label: "Writing", to: blogSite ? "/" : blogOrigin },
  { label: "About", to: blogSite ? mainOrigin + "/about" : "/about" },
];

const isActive = (label: string) => {
  if (error.value) return false;
  if (label === "Writing")
    return (
      blogSite ||
      route.path === "/blog" ||
      (!["/", "/about", "/portfolio"].includes(route.path) &&
        !route.path.startsWith("/work/"))
    );
  if (blogSite) return false;
  if (label === "Projects")
    return route.path === "/portfolio" || route.path.startsWith("/work/");
  if (label === "About") return route.path === "/about";
  return false;
};

const toggleTheme = () => {
  colorMode.preference = isDark.value ? "light" : "dark";
};
</script>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 60;
  background: var(--background);
  border-bottom: 1px solid var(--border-subtle);
}

.site-header__inner {
  display: flex;
  align-items: center;
  height: 68px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-width: 44px;
  min-height: 44px;
  margin-right: auto;
  font-size: var(--text-3);
  font-weight: 600;
  letter-spacing: -0.015em;
  white-space: nowrap;
}

nav {
  display: flex;
}

.nav-item {
  position: relative;
  display: inline-flex;
  align-items: center;
  height: 68px;
  padding: 0 var(--space-3);
  font-size: var(--text-2);
  font-weight: 500;
  color: var(--muted);
  transition: color 150ms ease;
}

.nav-item:hover,
.nav-item[aria-current] {
  color: var(--foreground);
}

.nav-item[aria-current]::after {
  content: "";
  position: absolute;
  inset: auto var(--space-3) -1px;
  height: 2px;
  background: var(--brand);
}

.nav-item:focus-visible {
  outline-offset: -6px;
}

.theme-btn {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  margin-right: -13px;
  color: var(--muted);
}

.theme-btn:hover {
  color: var(--foreground);
}

.theme-btn svg {
  width: 18px;
  height: 18px;
}

@media (max-width: 480px) {
  .nav-item {
    padding: 0 8px;
  }
  .nav-item[aria-current]::after {
    inset-inline: 8px;
  }
}

@media (max-width: 384px) {
  .brand__name {
    display: none;
  }
}
</style>
