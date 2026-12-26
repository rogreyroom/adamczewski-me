<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import { siteConfig } from '~/config/site'

const featuredWork = siteConfig.work.filter((item) => item.featured)
const secondaryWork = siteConfig.work.filter((item) => !item.featured)
</script>

<template>
  <section id="work" class="hairline-t py-14 sm:py-18">
    <h2 class="text-2xl leading-[1.2] font-semibold tracking-[-0.015em] text-ink">
      Selected work
    </h2>

    <div class="mt-7 space-y-4">
      <article
        v-for="item in featuredWork"
        :key="item.id"
        class="surface-raised rounded-xl p-6 sm:p-7"
      >
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 class="text-lg leading-[1.25] font-semibold tracking-[-0.01em] text-ink">
              {{ item.name }}
            </h3>
            <p class="mt-0.5 text-sm text-ink-muted">
              {{ item.role }}
            </p>
          </div>
          <span
            class="shrink-0 rounded-md px-2.5 py-1 font-mono text-[11px] font-medium whitespace-nowrap select-none"
            :class="
              item.category === 'Commercial'
                ? 'bg-accent-soft text-accent-ink'
                : 'bg-subtle text-ink-secondary'
            "
          >
            {{ item.category }}
          </span>
        </div>

        <p class="mt-4 max-w-[65ch] text-sm leading-[1.6] text-ink-secondary">
          {{ item.summary }}
        </p>

        <ul
          v-if="item.highlights.length"
          class="mt-4 max-w-[65ch] space-y-1.5 text-sm leading-[1.55] text-ink-secondary"
        >
          <li
            v-for="highlight in item.highlights"
            :key="highlight"
            class="flex items-start gap-2.5"
          >
            <span
              class="pointer-events-none mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
              aria-hidden="true"
            />
            <span>{{ highlight }}</span>
          </li>
        </ul>

        <div
          class="hairline-t mt-6 flex flex-col gap-4 pt-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div class="flex flex-wrap gap-1.5">
            <span
              v-for="tag in item.tags"
              :key="tag"
              class="rounded bg-subtle px-2 py-0.5 font-mono text-xs text-ink-secondary whitespace-nowrap"
            >
              {{ tag }}
            </span>
          </div>

          <div class="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              v-for="link in item.links"
              :key="link.href"
              :href="link.href"
              target="_blank"
              rel="noopener noreferrer"
              class="prose-link inline-flex min-h-11 items-center gap-1 text-sm font-medium whitespace-nowrap"
            >
              <span>{{ link.label }}</span>
              <ArrowUpRight class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
    </div>

    <div class="mt-4 grid gap-4 md:grid-cols-2">
      <article
        v-for="item in secondaryWork"
        :key="item.id"
        class="surface-raised flex flex-col justify-between rounded-xl p-5 sm:p-6"
      >
        <div>
          <div class="flex items-start justify-between gap-3">
            <div>
              <h3 class="text-base leading-[1.3] font-semibold tracking-[-0.01em] text-ink">
                {{ item.name }}
              </h3>
              <p class="mt-0.5 text-xs text-ink-muted">
                {{ item.role }}
              </p>
            </div>
            <span
              class="shrink-0 rounded-md bg-subtle px-2 py-0.5 font-mono text-[11px] font-medium text-ink-secondary whitespace-nowrap select-none"
            >
              {{ item.category }}
            </span>
          </div>

          <p class="mt-3 text-sm leading-[1.6] text-ink-secondary">
            {{ item.summary }}
          </p>
        </div>

        <div class="hairline-t mt-5 flex flex-wrap items-center justify-between gap-3 pt-3.5">
          <div class="flex flex-wrap gap-1.5">
            <span
              v-for="tag in item.tags"
              :key="tag"
              class="rounded bg-subtle px-2 py-0.5 font-mono text-xs text-ink-secondary whitespace-nowrap"
            >
              {{ tag }}
            </span>
          </div>

          <div class="flex flex-wrap items-center gap-x-4">
            <a
              v-for="link in item.links"
              :key="link.href"
              :href="link.href"
              target="_blank"
              rel="noopener noreferrer"
              class="prose-link inline-flex min-h-11 items-center gap-1 text-sm font-medium whitespace-nowrap"
            >
              <span>{{ link.label }}</span>
              <ArrowUpRight class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>
