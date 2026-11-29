type NavItem = {
  label: string;
  href: string;
};

/**
 * astro-theme-config.ts
 *
 * Central configuration for the Tone theme.
 * Most site-level customization should happen in this file.
 */

const config = {
  site: {
    /** Production origin, used for canonical links, sitemap, and Open Graph metadata. */
    url: 'https://sbpatil022.github.io',
    /** Subpath such as '/repo-name'. Keep empty when deploying at a domain root. */
    base: '',
    lang: 'en',
    locale: 'en_US',
    dateLocale: 'en-US',
    title: 'First Principles Photonics',
    logoLabel: 'FPP',
    description:
      'Understanding photonics from first principles. Exploring waves, photonic crystals, spectral filters, and fabrication.',
    author: 'Saurabh Patil',
    /** Optional absolute or root-relative image URL for homepage/search/about social previews. */
    defaultOgImage: '/og.png',
  },

  // The logo already links to `/`. Add items here if you want visible header links.
  // Example: [{ label: 'Posts', href: '/posts' }, { label: 'About', href: '/about' }]
  nav: [
    { label: 'Articles', href: '/posts/' },
    { label: 'About', href: '/about/' },
  ] as NavItem[],

  // Footer links stay visible by default so readers have a stable way to move around.
  footerNav: [
    { label: 'Articles', href: '/posts' },
    { label: 'About', href: '/about' },
    { label: 'Search', href: '/search' },
  ] as NavItem[],

  content: {
    categoryOrder: [
      'Foundations',
      'Photonic Crystals',
      'Spectral Filters',
      'Computational Photonics',
      'Fabrication',
      'Research Notes',
    ],
  },

  home: {
    title: ['Understanding photonics', 'from first principles.'],
    introduction:
      'Breaking down complex topics in photonics to make them easier to imagine and understand.',
    upcomingTitle: 'Bloch’s theorem: why waves repeat differently.',
    upcomingDescription:
      'Start with a repeating structure and a phase shift. Build the intuition for Bloch waves, then connect it to photonic crystals.',
  },

  behavior: {
    smoothScroll: true,
  },

  comments: {
    // One-line switch after you fill the giscus values:
    // mode: 'off'           -> no comments
    // mode: 'giscus'        -> original giscus theme
    // mode: 'giscus-custom' -> Tone custom giscus theme
    // Local preview can also use PUBLIC_GISCUS_MODE and PUBLIC_GISCUS_* in .env.local.
    mode: 'off',
    provider: 'giscus',
    giscus: {
      repo: '',
      repoId: '',
      category: '',
      categoryId: '',
      mapping: 'pathname',
      strict: '0',
      reactionsEnabled: '0',
      emitMetadata: '0',
      inputPosition: 'bottom',
      theme: 'preferred_color_scheme',
      customLightTheme: '/giscus-light.css',
      customDarkTheme: '/giscus-dark.css',
      lang: 'en',
      loading: 'eager',
    },
  },

  social: {
    website: 'https://sbpatil022.github.io/first-principles-photonics/',
    email: '', // e.g. 'hello@your-site.com'
    linkedin: '', // e.g. 'https://www.linkedin.com/in/yourhandle'
    github: 'https://github.com/sbpatil022/first-principles-photonics',
  },

  about: {
    /** Profile image URL. Leave empty to use the text-only About layout. */
    profileImage: '',
    name: 'Saurabh Patil',
    role: 'Creator of First Principles Photonics.',
    location: '',
    focus: 'Waves, photonic crystals, spectral devices, and fabrication.',
    lead: 'First Principles Photonics is an independent learning notebook connecting the physics of light with the design and fabrication of photonic devices.',
    headline: ['Start with', 'the physics.'],
    statementLabel: 'Purpose',
    statementTitle: 'Understanding before implementation.',
    statement:
      'FPP is a place to work through ideas carefully: build the physical intuition, make the assumptions explicit, and connect the explanation to a calculation, a simulation, or a device. It is written and maintained by Saurabh Patil.',
    careerLabel: 'Approach',
    career: [
      {
        period: 'Physics',
        title: 'Build from the foundations',
        description:
          'Start with waves, boundary conditions, symmetry, and conservation. Ask what the mathematics says about the physical system.',
      },
      {
        period: 'Models',
        title: 'Connect intuition to computation',
        description:
          'Use calculations and simulations to explore an idea, check a limiting case, and understand where a model stops being useful.',
      },
      {
        period: 'Devices',
        title: 'Keep fabrication in view',
        description:
          'Follow a design toward materials, fabrication constraints, and tolerances. A device has to work beyond the ideal model.',
      },
    ],
    interests: [
      'Photonic crystals and wave propagation in periodic media',
      'Resonances, spectral filters, and computational photonics',
      'The connection between device design and fabrication',
    ],
    interestsLabel: 'Topics',
    interestsHeading: 'The questions behind the notebook',
  },
};

export default config;
