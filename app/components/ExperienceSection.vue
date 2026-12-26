<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import { siteConfig } from '~/config/site'
</script>

<template>
  <section id="experience" class="hairline-t py-14 sm:py-18">
    <h2 class="text-2xl leading-[1.2] font-semibold tracking-[-0.015em] text-ink">
      Experience
    </h2>

    <ol class="hairline-l relative mt-7 space-y-8 pl-6">
      <li
        v-for="item in siteConfig.experience"
        :key="`${item.period}-${item.role}`"
        class="relative"
      >
        <span
          class="pointer-events-none absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-[var(--surface-page)]"
          :class="item.current ? 'bg-accent' : 'bg-[var(--border-rule-strong)]'"
          aria-hidden="true"
        />

        <div class="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <h3 class="text-base leading-[1.3] font-semibold text-ink">
              {{ item.role }}
            </h3>
            <p class="mt-0.5 text-sm text-ink-secondary">
              <a
                v-if="item.organizationUrl"
                :href="item.organizationUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="prose-link inline-flex items-center gap-1 font-medium"
              >
                <span>{{ item.organization }}</span>
                <ArrowUpRight class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
              <span v-else class="font-medium text-ink">
                {{ item.organization }}
              </span>
            </p>
          </div>
          <span class="font-mono text-xs text-ink-muted tabular-nums whitespace-nowrap">
            {{ item.period }}
          </span>
        </div>

        <p class="mt-2.5 max-w-[65ch] text-sm leading-[1.6] text-ink-secondary">
          {{ item.description }}
        </p>
      </li>
    </ol>

    <div class="mt-12">
      <h2 class="text-lg leading-[1.25] font-semibold tracking-[-0.01em] text-ink">
        Education
      </h2>

      <div class="mt-4 grid gap-3 sm:grid-cols-2">
        <div
          v-for="edu in siteConfig.education"
          :key="edu.institution"
          class="surface-raised rounded-xl px-5 py-4"
        >
          <p class="text-sm font-semibold text-ink">
            {{ edu.degree }} in {{ edu.field }}
          </p>
          <p class="mt-1 text-xs text-ink-muted">
            {{ edu.institution }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
