<script setup lang="ts">
import { Moon, Sun } from '@lucide/vue'
import { siteConfig } from '~/config/site'

const { isDark, toggleTheme } = useTheme()
</script>

<template>
  <header
    class="hairline-b sticky top-0 z-[var(--z-header)] backdrop-blur-md"
    style="background-color: var(--surface-header)"
  >
    <div class="mx-auto flex h-16 max-w-4xl items-center justify-between px-6">
      <a
        href="#top"
        class="inline-flex min-h-11 items-center gap-2.5 text-sm font-semibold tracking-tight text-ink select-none"
      >
        <BrandMark class="pointer-events-none h-7 w-7 shrink-0" />
        <span class="font-mono text-sm font-medium">{{ siteConfig.person.domain }}</span>
      </a>

      <div class="flex items-center gap-2">
        <nav aria-label="Primary navigation" class="hidden items-center gap-1 sm:flex">
          <a
            v-for="item in siteConfig.navigation"
            :key="item.href"
            :href="item.href"
            class="inline-flex min-h-10 items-center rounded-md px-3 text-sm font-medium text-ink-secondary transition-colors duration-150 ease-[var(--ease-out)] select-none hover-fine:hover:bg-subtle hover-fine:hover:text-ink"
          >
            {{ item.label }}
          </a>
        </nav>

        <button
          type="button"
          class="control-secondary relative inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink-secondary select-none before:absolute before:-inset-1 hover-fine:hover:text-ink"
          :aria-label="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
          :title="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
          @click="toggleTheme"
        >
          <Sun v-if="isDark" class="h-4 w-4" aria-hidden="true" />
          <Moon v-else class="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  </header>
</template>
