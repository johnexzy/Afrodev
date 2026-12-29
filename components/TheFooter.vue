<template>
  <footer class="site-footer">
    <div class="site-width">
      <div class="footer-main">
        <div class="footer-about">
          <h2>Want to talk?</h2>
          <p>
            If you’re building something similar, or one of my projects broke on
            you, email me.
          </p>
          <a :href="'mailto:' + email" class="footer-email">{{ email }}</a>
        </div>

        <nav aria-label="Footer" class="footer-links">
          <a href="https://github.com/johnexzy" target="_blank" rel="noopener"
            >GitHub ↗</a
          >
          <a
            href="https://linkedin.com/in/johnoba"
            target="_blank"
            rel="noopener"
            >LinkedIn ↗</a
          >
          <a href="#top">Back to top ↑</a>
        </nav>
      </div>

      <div class="footer-sign">
        <span class="signature" role="img" aria-label="Afrodev, signed" />
        <p>© {{ new Date().getFullYear() }} John Oba. Lagos, Nigeria.</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { email } from "~/utils/site";
</script>

<style scoped>
.site-footer {
  margin-top: var(--space-7);
  padding: var(--space-6) 0 var(--space-5);
  border-top: 1px solid var(--border);
}

.footer-main {
  display: flex;
  justify-content: space-between;
  gap: var(--space-5);
}

.footer-about h2 {
  font: 600 var(--text-6) / 1.15 var(--display);
  letter-spacing: -0.025em;
}

.footer-about p {
  margin-top: var(--space-2);
  max-width: 46ch;
  color: var(--muted);
}

.footer-email {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  margin-top: var(--space-2);
  font-size: var(--text-4);
  font-weight: 600;
  color: var(--accent);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 5px;
}

.footer-email:hover {
  color: var(--accent-hover);
}

.footer-links {
  display: flex;
  flex-direction: column;
}

.footer-links a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: var(--text-2);
  font-weight: 500;
  color: var(--muted);
}

.footer-links a:hover {
  color: var(--foreground);
}

.footer-sign {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-4);
  margin-top: var(--space-6);
}

.signature {
  width: 176px;
  height: 68px;
  background: var(--foreground);
  mask: url("/afrodev-signature.svg") left bottom / contain no-repeat;
  -webkit-mask: url("/afrodev-signature.svg") left bottom / contain no-repeat;
}

.footer-sign p {
  font-size: var(--text-2);
  color: var(--muted);
}

@media (max-width: 640px) {
  .footer-main,
  .footer-sign {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
