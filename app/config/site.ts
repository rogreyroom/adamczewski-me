export interface WorkItem {
  id: string
  name: string
  category: 'Commercial' | 'Open source' | 'Contribution' | 'Starter'
  role: string
  summary: string
  highlights: string[]
  tags: string[]
  links: {
    label: string
    href: string
  }[]
  featured?: boolean
}

export interface StackGroup {
  label: string
  items: string[]
}

export interface ApproachPrinciple {
  title: string
  description: string
}

export interface ExperienceItem {
  period: string
  role: string
  organization: string
  organizationUrl?: string
  description: string
  current?: boolean
}

export interface EducationItem {
  degree: string
  field: string
  institution: string
}

export const siteConfig = {
  // Single source of truth for external links. Update LinkedIn here once customized.
  links: {
    website: 'https://adamczewski.me',
    github: 'https://github.com/rogreyroom',
    linkedin: 'https://www.linkedin.com/in/robert-adamczewski/',
    x: 'https://x.com/rogreyroom',
    farm24: 'https://farm24.io',
    skillctlRepo: 'https://github.com/rogreyroom/skillctl',
    skillctlDocs: 'https://rogreyroom.github.io/skillctl/',
    homebrewTap: 'https://github.com/rogreyroom/homebrew-tap',
    hotkeysMapPr: 'https://github.com/raycast/extensions/pull/33891',
    nuxtStarterRepo: 'https://github.com/rogreyroom/nuxt-pre-config-starter',
    // Optional: set an email address (e.g. 'hello@adamczewski.me') to show direct email CTAs.
    email: '',
  },

  person: {
    name: 'Robert Adamczewski',
    handle: 'rogreyroom',
    domain: 'adamczewski.me',
    role: 'Independent Frontend Developer',
    businessModel: 'B2B/JDG',
    location: 'Poland',
    experienceSummary: '4 years commercial',
    status: 'Contracting with farm24.io · Open to select B2B work',
  },

  seo: {
    title: 'Robert Adamczewski | Independent Frontend Developer (Vue, Nuxt, TypeScript)',
    description:
      'Independent Frontend Developer (B2B) in Poland specializing in Vue, Nuxt, TypeScript, and open-source AI developer tooling. Contracting with farm24.io (F24 Group) and maintaining skillctl.',
    ogImage: '/og-image.png',
    ogImageAlt: 'Robert Adamczewski — Independent Frontend Developer (Vue, Nuxt, TypeScript)',
    locale: 'en_US',
  },

  navigation: [
    { label: 'Work', href: '#work' },
    { label: 'Stack', href: '#stack' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ],

  work: [
    {
      id: 'farm24',
      name: 'farm24.io',
      category: 'Commercial',
      role: 'Frontend Developer, F24 Group',
      summary:
        'Web interfaces for an international AgTech and IoT “from farm to fork” platform. I build data-heavy views, forms, and workflows supporting field operations.',
      highlights: [
        'Vue, Nuxt, and TypeScript UI architecture focused on performance and reliability.',
        'Working with Sat-Tech Sp. z o.o. (F24 Group) since Feb 2023; B2B contract for farm24 since Apr 2026.',
      ],
      tags: ['Vue', 'Nuxt', 'TypeScript', 'AgTech', 'IoT'],
      links: [{ label: 'farm24.io', href: 'https://farm24.io' }],
      featured: true,
    },
    {
      id: 'skillctl',
      name: 'skillctl',
      category: 'Open source',
      role: 'Creator & Maintainer',
      summary:
        'TypeScript CLI and MCP server for managing, security-auditing, and syncing AI agent skills (SKILL.md) across coding tools. Distributed via npm and a Homebrew tap.',
      highlights: [
        'Handles skill linking, version pinning, security audits, and MCP server integration.',
        'Published with standalone documentation and Homebrew formula (rogreyroom/homebrew-tap).',
      ],
      tags: ['TypeScript', 'Node.js', 'MCP', 'CLI', 'Vitest'],
      links: [
        { label: 'GitHub', href: 'https://github.com/rogreyroom/skillctl' },
        { label: 'Docs', href: 'https://rogreyroom.github.io/skillctl/' },
        { label: 'Homebrew tap', href: 'https://github.com/rogreyroom/homebrew-tap' },
      ],
      featured: true,
    },
    {
      id: 'hotkeys-map',
      name: 'hotkeys-map',
      category: 'Contribution',
      role: 'Contributor',
      summary:
        'Keyboard shortcut discovery extension contributed to the official Raycast Extensions repository (raycast/extensions #33891).',
      highlights: [],
      tags: ['TypeScript', 'React', 'Raycast'],
      links: [
        { label: 'PR #33891', href: 'https://github.com/raycast/extensions/pull/33891' },
      ],
    },
    {
      id: 'nuxt-pre-config-starter',
      name: 'nuxt-pre-config-starter',
      category: 'Starter',
      role: 'Author',
      summary:
        'Opinionated Nuxt starter with strict TypeScript, linting, and Vitest already wired up so new projects start with tests and CI passing on day one.',
      highlights: [],
      tags: ['Nuxt', 'Vue', 'TypeScript', 'CI/CD'],
      links: [
        { label: 'GitHub', href: 'https://github.com/rogreyroom/nuxt-pre-config-starter' },
      ],
    },
  ] satisfies WorkItem[],

  stack: [
    {
      label: 'Frontend',
      items: ['TypeScript', 'Vue', 'Nuxt', 'React'],
    },
    {
      label: 'Runtime & delivery',
      items: ['Node.js', 'Vitest', 'CI/CD'],
    },
    {
      label: 'AI developer tooling',
      items: ['MCP', 'CLI tools', 'Agent skills'],
    },
  ] satisfies StackGroup[],

  approach: [
    {
      title: 'Strict types and automated checks',
      description:
        'I rely on strict TypeScript, Vitest, and CI pipelines so refactors fail fast in the terminal instead of in production.',
    },
    {
      title: '14 years of industrial operations',
      description:
        'Before moving into software, I spent over 14 years in production planning. That background helps me translate messy operational rules into clear interfaces.',
    },
    {
      title: 'Tooling that removes friction',
      description:
        'When a workflow repeats across projects, I turn it into a CLI, starter template, or MCP server rather than copying instructions by hand.',
    },
  ] satisfies ApproachPrinciple[],

  experience: [
    {
      period: 'Apr 2026–Present',
      role: 'Independent Frontend Developer (B2B)',
      organization: 'farm24 · F24 Group',
      organizationUrl: 'https://farm24.io',
      description:
        'Contracting on the farm24 AgTech and IoT platform. I develop and maintain Vue, Nuxt, and TypeScript interfaces for international farm-to-fork operations.',
      current: true,
    },
    {
      period: 'Feb 2023–Mar 2026',
      role: 'Frontend Developer',
      organization: 'Sat-Tech Sp. z o.o. (F24 Group)',
      organizationUrl: 'https://farm24.io',
      description:
        'Built and maintained production web applications across the F24 Group ecosystem using Vue, Nuxt, TypeScript, Vitest, and automated CI/CD.',
    },
    {
      period: '2008–2023',
      role: 'Production Planning & Operations',
      organization: 'Rafako S.A. (2008–2022) · ICHEMAD-Profarb (2022–2023)',
      description:
        'More than 14 years coordinating industrial manufacturing schedules and engineering dependencies. That experience gives me a practical view of how business constraints shape software.',
    },
  ] satisfies ExperienceItem[],

  education: [
    {
      degree: 'M.Sc.',
      field: 'Computer Science',
      institution: 'Politechnika Opolska',
    },
    {
      degree: 'B.Eng.',
      field: 'Computer Science',
      institution: 'WSIZ Bielsko-Biała',
    },
  ] satisfies EducationItem[],

  contact: {
    heading: 'Get in touch',
    description:
      'I’m open to select B2B frontend contracts in Vue, Nuxt, and TypeScript, as well as developer tooling collaborations.',
    note: 'Based in Poland (CET/CEST) · B2B / JDG invoicing',
  },
} as const
