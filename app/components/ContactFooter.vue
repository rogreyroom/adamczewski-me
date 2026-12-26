<script setup lang="ts">
import { ArrowUpRight, Mail } from '@lucide/vue'
import { siteConfig } from '~/config/site'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer
    id="contact"
    class="hairline-t pt-14 sm:pt-18"
    style="padding-bottom: max(3rem, env(safe-area-inset-bottom))"
  >
    <div class="surface-raised rounded-xl p-7 sm:p-9">
      <div class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div class="max-w-md">
          <h2 class="text-2xl leading-[1.2] font-semibold tracking-[-0.015em] text-ink">
            {{ siteConfig.contact.heading }}
          </h2>
          <p class="mt-3 max-w-[60ch] text-sm leading-[1.6] text-ink-secondary">
            {{ siteConfig.contact.description }}
          </p>
          <p class="mt-3 font-mono text-xs text-ink-muted">
            {{ siteConfig.contact.note }}
          </p>
        </div>

        <div class="flex shrink-0 flex-wrap items-center gap-3">
          <a
            v-if="siteConfig.links.email"
            :href="`mailto:${siteConfig.links.email}`"
            class="control-primary inline-flex min-h-11 items-center gap-2 rounded-lg py-2.5 pr-4 pl-3.5 text-sm font-medium whitespace-nowrap select-none"
          >
            <Mail class="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Email me</span>
          </a>

          <a
            :href="siteConfig.links.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-11 items-center gap-2 rounded-lg py-2.5 pr-3.5 pl-4 text-sm font-medium whitespace-nowrap select-none"
            :class="siteConfig.links.email ? 'control-secondary' : 'control-primary'"
          >
            <span>Connect on LinkedIn</span>
            <ArrowUpRight class="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>

          <a
            :href="siteConfig.links.github"
            target="_blank"
            rel="noopener noreferrer"
            class="control-secondary inline-flex min-h-11 items-center gap-2 rounded-lg py-2.5 pr-3.5 pl-4 text-sm font-medium whitespace-nowrap select-none"
          >
            <span>GitHub</span>
            <ArrowUpRight class="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
          </a>

          <a
            :href="siteConfig.links.x"
            target="_blank"
            rel="noopener noreferrer"
            class="control-secondary inline-flex min-h-11 items-center gap-2 rounded-lg py-2.5 pr-3.5 pl-4 text-sm font-medium whitespace-nowrap select-none"
          >
            <span>X</span>
            <ArrowUpRight class="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>

    <div
      class="hairline-t mt-10 flex flex-col items-start justify-between gap-2 pt-5 text-xs text-ink-muted sm:flex-row sm:items-center"
    >
      <p class="font-mono tabular-nums">
        © {{ currentYear }} {{ siteConfig.person.name }} · {{ siteConfig.person.domain }}
      </p>
      <div class="flex items-center gap-5">
        <a
          :href="siteConfig.links.github"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex min-h-11 items-center transition-colors duration-150 ease-[var(--ease-out)] hover-fine:hover:text-ink"
        >
          GitHub
        </a>
        <a
          :href="siteConfig.links.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex min-h-11 items-center transition-colors duration-150 ease-[var(--ease-out)] hover-fine:hover:text-ink"
        >
          LinkedIn
        </a>
        <a
          :href="siteConfig.links.x"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex min-h-11 items-center transition-colors duration-150 ease-[var(--ease-out)] hover-fine:hover:text-ink"
        >
          X
        </a>
        <a
          :href="siteConfig.links.skillctlDocs"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex min-h-11 items-center transition-colors duration-150 ease-[var(--ease-out)] hover-fine:hover:text-ink"
        >
          skillctl
        </a>
      </div>
    </div>
  </footer>
</template>
