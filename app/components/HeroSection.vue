<script setup lang="ts">
import { ArrowRight, ArrowUpRight, MapPin } from '@lucide/vue'
import { siteConfig } from '~/config/site'
</script>

<template>
  <section id="top" class="pt-14 pb-14 sm:pt-24 sm:pb-20">
    <div class="max-w-2xl">
      <p
        class="inline-flex items-center gap-2 font-mono text-xs font-medium text-accent-ink"
      >
        <span
          class="pointer-events-none h-2 w-2 rounded-full bg-accent"
          aria-hidden="true"
        />
        <span>{{ siteConfig.person.status }}</span>
      </p>

      <div class="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h1
          class="text-3xl leading-[1.15] font-bold tracking-[-0.025em] text-ink sm:text-[2.75rem]"
        >
          {{ siteConfig.person.name }}
        </h1>
        <span class="font-mono text-sm text-ink-muted">
          @{{ siteConfig.person.handle }}
        </span>
      </div>

      <p class="mt-3 flex flex-wrap items-baseline gap-x-2 text-lg leading-[1.4] font-medium text-ink-secondary">
        <span>{{ siteConfig.person.role }}</span>
        <span class="text-ink-muted" aria-hidden="true">·</span>
        <span class="font-mono text-[0.95em] text-ink">{{ siteConfig.person.businessModel }}</span>
      </p>

      <p class="mt-5 max-w-[65ch] text-base leading-[1.6] text-ink-secondary">
        I build Vue, Nuxt, and TypeScript web applications and open-source AI developer tools.
        Over the past four years I have shipped production frontends with F24 Group, currently
        contracting on
        <a
          :href="siteConfig.links.farm24"
          target="_blank"
          rel="noopener noreferrer"
          class="prose-link font-medium"
        >
          farm24.io
        </a>
        for international AgTech and IoT operations.
      </p>

      <div class="mt-7 flex flex-wrap items-center gap-3">
        <a
          href="#contact"
          class="control-primary inline-flex min-h-11 items-center gap-2 rounded-lg py-2.5 pr-3.5 pl-4 text-sm font-medium whitespace-nowrap select-none"
        >
          <span>Contact for B2B</span>
          <ArrowRight class="h-4 w-4" aria-hidden="true" />
        </a>

        <a
          :href="siteConfig.links.github"
          target="_blank"
          rel="noopener noreferrer"
          class="control-secondary inline-flex min-h-11 items-center gap-2 rounded-lg py-2.5 pr-3.5 pl-4 text-sm font-medium whitespace-nowrap select-none"
        >
          <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path
              d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
            />
          </svg>
          <span>GitHub</span>
          <ArrowUpRight class="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
        </a>

        <a
          :href="siteConfig.links.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          class="control-secondary inline-flex min-h-11 items-center gap-2 rounded-lg py-2.5 pr-3.5 pl-4 text-sm font-medium whitespace-nowrap select-none"
        >
          <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path
              d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
            />
          </svg>
          <span>LinkedIn</span>
          <ArrowUpRight class="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
        </a>

        <a
          :href="siteConfig.links.x"
          target="_blank"
          rel="noopener noreferrer"
          class="control-secondary inline-flex min-h-11 items-center gap-2 rounded-lg py-2.5 pr-3.5 pl-4 text-sm font-medium whitespace-nowrap select-none"
        >
          <svg class="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path
              d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
            />
          </svg>
          <span>X</span>
          <ArrowUpRight class="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
        </a>
      </div>

      <p
        class="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-ink-muted"
      >
        <span class="inline-flex items-center gap-1.5">
          <MapPin class="h-3.5 w-3.5 text-accent-ink" aria-hidden="true" />
          {{ siteConfig.person.location }} (CET/CEST)
        </span>
        <span aria-hidden="true">·</span>
        <span>{{ siteConfig.person.experienceSummary }}</span>
        <span aria-hidden="true">·</span>
        <span>Vue, Nuxt, TypeScript, MCP</span>
      </p>
    </div>
  </section>
</template>
