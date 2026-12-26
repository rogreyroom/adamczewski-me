<script setup lang="ts">
import { siteConfig } from '~/config/site'
</script>

<template>
  <section id="stack" class="hairline-t py-14 sm:py-18">
    <h2 class="text-2xl leading-[1.2] font-semibold tracking-[-0.015em] text-ink">
      Stack and approach
    </h2>

    <div class="mt-7 grid gap-10 lg:grid-cols-12">
      <div class="space-y-6 lg:col-span-5">
        <div v-for="group in siteConfig.stack" :key="group.label">
          <h3 class="font-mono text-xs font-medium tracking-[0.04em] text-ink-muted uppercase">
            {{ group.label }}
          </h3>
          <div class="mt-2.5 flex flex-wrap gap-2">
            <span
              v-for="item in group.items"
              :key="item"
              class="surface-raised rounded-md px-2.5 py-1 font-mono text-xs font-medium text-ink whitespace-nowrap"
            >
              {{ item }}
            </span>
          </div>
        </div>
      </div>

      <dl class="space-y-6 lg:col-span-7">
        <div
          v-for="principle in siteConfig.approach"
          :key="principle.title"
          class="hairline-l pl-5"
        >
          <dt class="text-sm font-semibold text-ink">
            {{ principle.title }}
          </dt>
          <dd class="mt-1.5 max-w-[60ch] text-sm leading-[1.6] text-ink-secondary">
            {{ principle.description }}
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>
