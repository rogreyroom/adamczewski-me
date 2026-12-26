import tailwindcss from '@tailwindcss/vite'
import { siteConfig } from './app/config/site'

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${siteConfig.links.website}/#person`,
  name: siteConfig.person.name,
  alternateName: siteConfig.person.handle,
  url: siteConfig.links.website,
  jobTitle: siteConfig.person.role,
  description: siteConfig.seo.description,
  worksFor: {
    '@type': 'Organization',
    name: 'farm24 (F24 Group)',
    url: siteConfig.links.farm24,
  },
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'PL',
  },
  alumniOf: siteConfig.education.map((edu) => ({
    '@type': 'CollegeOrUniversity',
    name: edu.institution,
  })),
  knowsAbout: [
    'TypeScript',
    'Vue.js',
    'Nuxt',
    'React',
    'Node.js',
    'Vitest',
    'CI/CD',
    'Model Context Protocol (MCP)',
    'AI Developer Tooling',
    'Frontend Architecture',
  ],
  sameAs: [
    siteConfig.links.github,
    siteConfig.links.linkedin,
    siteConfig.links.x,
    siteConfig.links.skillctlDocs,
  ],
}

const themeInitScript = `(function(){try{var s=localStorage.getItem('theme');var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d);}catch(e){}})();`

export default defineNuxtConfig({
  compatibilityDate: '2026-01-01',
  devtools: { enabled: true },

  ssr: true,

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/'],
    },
  },

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
      title: siteConfig.seo.title,
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: siteConfig.seo.description },
        { name: 'author', content: siteConfig.person.name },
        { name: 'robots', content: 'index, follow' },
        { name: 'theme-color', content: '#0c0d0e', media: '(prefers-color-scheme: dark)' },
        { name: 'theme-color', content: '#f9faf9', media: '(prefers-color-scheme: light)' },
        // Open Graph
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: siteConfig.links.website },
        { property: 'og:site_name', content: siteConfig.person.domain },
        { property: 'og:locale', content: siteConfig.seo.locale },
        { property: 'og:title', content: siteConfig.seo.title },
        { property: 'og:description', content: siteConfig.seo.description },
        { property: 'og:image', content: `${siteConfig.links.website}${siteConfig.seo.ogImage}` },
        { property: 'og:image:type', content: 'image/png' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: siteConfig.seo.ogImageAlt },
        // Twitter / X
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:creator', content: `@${siteConfig.person.handle}` },
        { name: 'twitter:title', content: siteConfig.seo.title },
        { name: 'twitter:description', content: siteConfig.seo.description },
        { name: 'twitter:image', content: `${siteConfig.links.website}${siteConfig.seo.ogImage}` },
        { name: 'twitter:image:alt', content: siteConfig.seo.ogImageAlt },
      ],
      link: [
        { rel: 'canonical', href: siteConfig.links.website },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap',
        },
      ],
      script: [
        {
          innerHTML: themeInitScript,
          tagPosition: 'head',
        },
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify(personSchema),
        },
      ],
    },
  },
})
