import { reverseArray } from '@/helpers/array';

export type Format =
  | 'read'
  | 'watch'
  | 'listen'
  | 'browse'
  | 'use'
  | 'build'
  | 'learn'
  | 'join'
  | 'follow'
  | 'apply';

export const formats: Array<Format> = [
  'read',
  'watch',
  'listen',
  'browse',
  'use',
  'build',
  'learn',
  'join',
  'follow',
  'apply',
];

export const emojis: Record<Format, string> = {
  apply: '💰',
  browse: '🔎',
  build: '🛠️',
  follow: '👀',
  join: '🌍',
  learn: '🎓',
  listen: '🎧',
  read: '📖',
  use: '💻',
  watch: '📽️',
};

export const colors: Record<Format, string> = {
  apply: '#fbbf24',
  browse: '#ef4444',
  build: '#f97316',
  follow: '#a3e635',
  join: '#4ade80',
  learn: '#2dd4bf',
  listen: '#22d3ee',
  read: '#8b5cf6',
  use: '#6366f1',
  watch: '#f472b6',
};

export const labels: Record<Format, string> = {
  apply: 'Apply',
  browse: 'Browse',
  build: 'Build',
  follow: 'Follow',
  join: 'Join',
  learn: 'Learn',
  listen: 'Listen',
  read: 'Read',
  use: 'Use',
  watch: 'Watch',
};

export interface Resource {
  date: string;
  description?: string;
  format: Format;
  id: string;
  title: string;
  url: string;
}

export type Resources = Array<Resource>;

/**
 * OLD to NEW
 *
 * Date Format: YYYY-MM-DD
 */

const _resources: Resources = [
  {
    date: '2026-03-04',
    description: 'Learn what Design Engineers are and what they do at Vercel.',
    format: 'read',
    id: '',
    title: 'Design Engineering at Vercel',
    url: 'https://vercel.com/blog/design-engineering-at-vercel',
  },
  {
    date: '2026-03-05',
    description: 'Why taste matters and how to develop it.',
    format: 'read',
    id: '',
    title: 'Developing Taste',
    url: 'https://emilkowal.ski/ui/developing-taste',
  },
  {
    date: '2026-03-05',
    description: 'A guide to the foundational principles of animation.',
    format: 'read',
    id: '',
    title: '12 Principles of Animation',
    url: 'https://www.raphaelsalaja.com/library/12-principles-of-animation',
  },
  {
    date: '2026-03-06',
    description: 'Animations on the Web',
    format: 'learn',
    id: '',
    title: 'animations.dev',
    url: 'https://animations.dev',
  },
  {
    date: '2026-03-06',
    description: 'Design engineer working at Linear.',
    format: 'follow',
    id: '',
    title: 'Emil Kowalski',
    url: 'https://emilkowal.ski/',
  },
  {
    date: '2026-03-06',
    description: 'An opinionated toast component for React.',
    format: 'build',
    id: '',
    title: 'Sonner',
    url: 'https://sonner.emilkowal.ski/',
  },
  {
    date: '2026-03-07',
    description: 'Staff Design Engineer at Vercel',
    format: 'follow',
    id: '',
    title: 'Rauno Freiberg',
    url: 'https://rauno.me/',
  },
  {
    date: '2026-03-07',
    description:
      'Practical guide to the jobs and skills of the design engineer in tech',
    format: 'read',
    id: '',
    title: 'Design Engineering 101',
    url: 'https://www.designdisciplin.com/p/design-engineering-101',
  },
  {
    date: '2026-03-07',
    description: 'Haptic feedback for the mobile web.',
    format: 'build',
    id: '',
    title: 'WebHaptics',
    url: 'https://haptics.lochie.me',
  },
  {
    date: '2026-03-08',
    description: 'Design Engineering Community',
    format: 'join',
    id: '',
    title: 'Design Engineering Club',
    url: 'https://designeng.club/',
  },
  {
    date: '2026-03-08',
    description:
      'Finding my dream role blending code, design, and product thinking',
    format: 'read',
    id: '',
    title: 'Design Engineering: A State of Mind',
    url: 'https://blog.designeng.club/p/design-engineering-a-state-of-mind',
  },
  {
    date: '2026-03-08',
    description: '700+ curated UI sound effects for modern web apps.',
    format: 'build',
    id: '',
    title: 'soundcn',
    url: 'https://soundcn.xyz/',
  },
  {
    date: '2026-03-08',
    description:
      'Find a design engineering job in a next generation software company.',
    format: 'browse',
    id: '',
    title: 'Design Engineer Jobs',
    url: 'https://designengineer.io/',
  },
  {
    date: '2026-03-09',
    description:
      'A non-exhaustive list of details that make a good web interface.',
    format: 'read',
    id: '',
    title: 'Web Interface Guidelines',
    url: 'https://interfaces.rauno.me/',
  },
  {
    date: '2026-03-09',
    description: 'Fast, unstyled command menu React component.',
    format: 'build',
    id: '',
    title: '⌘K',
    url: 'https://github.com/dip/cmdk',
  },
  {
    date: '2026-03-09',
    description: 'The documented collection of UI components.',
    format: 'browse',
    id: '',
    title: 'UI Playbook',
    url: 'https://uiplaybook.dev/',
  },
  {
    date: '2026-03-09',
    description:
      'An interactive reference manual for interaction-curious designers.',
    format: 'learn',
    id: '',
    title: 'Devouring Details',
    url: 'https://devouringdetails.com/',
  },
  {
    date: '2026-03-09',
    description: 'What makes Family, Family.',
    format: 'read',
    id: '',
    title: 'Family Values',
    url: 'https://benji.org/family-values',
  },
  {
    date: '2026-03-09',
    description: 'Real-time animated line chart for React.',
    format: 'build',
    id: '',
    title: 'Liveline',
    url: 'https://github.com/benjitaylor/liveline',
  },
  {
    date: '2026-03-10',
    description:
      'An interactive mini-course on creating SVG animations by Nanda Syahrasyad.',
    format: 'learn',
    id: '',
    title: 'Interactive SVG Animations',
    url: 'https://www.svg.guide/',
  },
  {
    date: '2026-03-10',
    description: 'What makes great interactions feel right?',
    format: 'read',
    id: '',
    title: 'Invisible Details of Interaction Design',
    url: 'https://rauno.me/craft/interaction-design',
  },
  {
    date: '2026-03-10',
    description:
      'A working library for those committed to designing with uncommon care.',
    format: 'learn',
    id: '',
    title: 'Interface Craft',
    url: 'https://www.interfacecraft.dev/',
  },
  {
    date: '2026-03-10',
    description:
      'An up-to-date repository of interface components based on examples from the world of design systems, designed to be a reference for anyone building user interfaces.',
    format: 'browse',
    id: '',
    title: 'The Component Gallery',
    url: 'https://component.gallery/',
  },
  {
    date: '2026-03-11',
    description:
      'Convert, generate and explore OKLCH colors – a powerful tool to build unique and uniform color palettes.',
    format: 'use',
    id: '',
    title: 'OKLCH.fyi',
    url: 'https://oklch.fyi/',
  },
  {
    date: '2026-03-14',
    description:
      'A living manual for better interfaces. Learn design principles, motion, typography, and more.',
    format: 'browse',
    id: '',
    title: 'userinterface.wiki',
    url: 'https://userinterface.wiki/',
  },
  {
    date: '2026-03-14',
    description: 'A list of useful tools for web-focused design engineers.',
    format: 'browse',
    id: '',
    title: 'Design Engineer Tools',
    url: 'https://designengineer.tools/',
  },
  {
    date: '2026-03-15',
    description:
      'Learn what Design Engineers do, why they matter to modern tech companies, and how they differ from vibe coders.',
    format: 'read',
    id: '',
    title: 'Design Engineering',
    url: 'https://www.designengineer.xyz/design-engineering',
  },
  {
    date: '2026-03-15',
    description:
      'Thoughts about design, code, technology and everything in between.',
    format: 'read',
    id: '',
    title: 'Becoming a Design Engineer',
    url: 'https://marcel.io/posts/becoming-a-design-engineer',
  },
  {
    date: '2026-03-15',
    description: 'Links and observations on design engineering',
    format: 'browse',
    id: '',
    title: 'Design Engineering',
    url: 'https://www.floguo.com/notes/design-engineering',
  },
  {
    date: '2026-03-15',
    description: 'Founding design engineer at Paradigm',
    format: 'follow',
    id: '',
    title: 'floguo',
    url: 'https://www.floguo.com/',
  },
  {
    date: '2026-03-15',
    description: 'A curated collection of easing graphs',
    format: 'use',
    id: '',
    title: 'Easing Graphs',
    url: 'https://www.easing.dev/',
  },
  {
    date: '2026-03-16',
    description:
      'My definition of design engineering after building the practice at DoorDash.',
    format: 'read',
    id: '',
    title: 'The Attributes of a Design Engineer',
    url: 'https://www.ryngonzalez.com/blog/the-attributes-of-a-design-engineer',
  },
  {
    date: '2026-03-16',
    description: 'Fluid text transitions powered by Motion',
    format: 'build',
    id: '',
    title: 'Calligraph',
    url: 'https://calligraph.raphaelsalaja.com/',
  },
  {
    date: '2026-03-16',
    description:
      'A collection of details that make your interfaces feel better.',
    format: 'read',
    id: '',
    title: 'Details That Make Interfaces Feel Better',
    url: 'https://jakub.kr/writing/details-that-make-interfaces-feel-better',
  },
  {
    date: '2026-03-17',
    description:
      'A floating control panel for React: sliders, toggles, color pickers, spring editors, and action buttons wired directly to your UI values.',
    format: 'build',
    id: '',
    title: 'DialKit',
    url: 'https://joshpuckett.me/dialkit',
  },
  {
    date: '2026-03-17',
    description:
      '1 skill, 20 commands, and curated anti-patterns for impeccable frontend design. Works with Cursor, Claude Code, Gemini CLI, and Codex CLI.',
    format: 'use',
    id: '',
    title: 'Impeccable',
    url: 'https://impeccable.style/',
  },
  {
    date: '2026-03-17',
    description:
      'Laws of UX is a collection of best practices that designers can consider when building user interfaces.',
    format: 'browse',
    id: '',
    title: 'Laws of UX',
    url: 'https://lawsofux.com/',
  },
  {
    date: '2026-03-17',
    description:
      'An open-source checklist to help you plan, build and grow your design system.',
    format: 'use',
    id: '',
    title: 'Design System Checklist',
    url: 'https://www.designsystemchecklist.com/',
  },
  {
    date: '2026-03-18',
    description:
      'Ready to use, fancy React components to make the web fun again. Free & Open Source.',
    format: 'build',
    id: '',
    title: 'Fancy Components',
    url: 'https://www.fancycomponents.dev/',
  },
  {
    date: '2026-03-18',
    description:
      'A curated collection of design principles used as decision-making frameworks. Practical examples and guidance for teams building products.',
    format: 'browse',
    id: '',
    title: 'Design Principles',
    url: 'https://principles.design/',
  },
  {
    date: '2026-03-21',
    description:
      'Automated design reviews for AI-generated code. Catches accessibility issues and visual bugs in React, Vue, Svelte, and more.',
    format: 'use',
    id: '',
    title: 'rams',
    url: 'https://www.rams.ai/',
  },
  {
    date: '2026-03-24',
    description:
      'Collecting people I know who work at the intersection of design and engineering, in an attempt to figure out what a design engineer is',
    format: 'browse',
    id: '',
    title: 'A Collection of Design Engineers',
    url: 'https://maggieappleton.com/design-engineers',
  },
  {
    date: '2026-03-24',
    description: 'A set of skills to polish interfaces built by agents.',
    format: 'use',
    id: '',
    title: 'UI Skills',
    url: 'https://www.ui-skills.com/',
  },
  {
    date: '2026-03-27',
    description:
      'A playground for creating box shadows for web and React Native.',
    format: 'use',
    id: '',
    title: 'shadowLab',
    url: 'https://shadowlab.mocarski.design/',
  },
  {
    date: '2026-04-03',
    description: 'Dependency-free animated text component.',
    format: 'build',
    id: '',
    title: 'Torph',
    url: 'https://torph.lochie.me/',
  },
  {
    date: '2026-04-05',
    description: 'How I use AI as a design engineer on a daily basis.',
    format: 'read',
    id: '',
    title: 'Using AI as a Design Engineer',
    url: 'https://jakub.kr/work/using-ai-as-a-design-engineer',
  },
  {
    date: '2026-04-16',
    description: 'The Digital Library for Designers and Engineers.',
    format: 'browse',
    id: '',
    title: 'ui.land',
    url: 'https://ui.land/',
  },
  {
    date: '2026-04-27',
    description:
      'Two years of UI experiments. 159+ components built on coss-ui, all on the shadcn registry.',
    format: 'build',
    id: '',
    title: 'devl.dev',
    url: 'https://devl.dev/',
  },
  {
    date: '2026-05-02',
    description:
      'Collection of the most essential transitions for web apps that you can just copy and paste into any project.',
    format: 'browse',
    id: '',
    title: 'Transitions.dev',
    url: 'https://transitions.dev/',
  },
  {
    date: '2026-05-04',
    description:
      'Capture screenshots, video, voice notes, and annotations from users as in-app feedback. One React component, one server helper. Routes to Slack, Linear, GitHub, email, or webhooks. MIT licensed.',
    format: 'build',
    id: '',
    title: 'Remediate',
    url: 'https://www.remediate.ski/',
  },
  {
    date: '2026-05-13',
    description:
      'Generate deterministic, unique avatars from wallet addresses, usernames, or any string. Zero dependencies. Gradient & dither modes. React & vanilla JS.',
    format: 'build',
    id: '',
    title: 'Hashvatar',
    url: 'https://www.hashvatar.com/',
  },
  {
    date: '2026-05-13',
    description: 'Design Engineering Magazine',
    format: 'browse',
    id: '',
    title: 'Interfaces',
    url: 'https://interfaces.dev/',
  },
  {
    date: '2026-05-13',
    description: 'Founding Design Engineer at Interfere',
    format: 'follow',
    id: '',
    title: 'Jakub Krehel',
    url: 'https://jakub.kr/',
  },
  {
    date: '2026-05-13',
    description:
      'Design and code work hand-in-hand to produce memorable digital products.',
    format: 'browse',
    id: '',
    title: 'Design for Engineers',
    url: 'https://didoesdigital.com/project/design-for-engineers/',
  },
  {
    date: '2026-05-13',
    description:
      'An exploration of aesthetic taste in art, design, and creative fields.',
    format: 'read',
    id: '',
    title: 'The Concept of Taste',
    url: 'https://www.raphaelsalaja.com/library/the-concept-of-taste',
  },
  {
    date: '2026-05-14',
    description:
      'Taste Skill gives your AI coding agent good taste. Open-source skill files that stop Cursor, Claude Code, Codex & more from generating generic, boring frontends. Install in one command.',
    format: 'use',
    id: '',
    title: 'Taste Skill',
    url: 'https://www.tasteskill.dev/',
  },
  {
    date: '2026-05-15',
    description: '',
    format: 'read',
    id: '',
    title: 'Front-of-the-front-end and back-of-the-front-end web development',
    url: 'https://bradfrost.com/blog/post/front-of-the-front-end-and-back-of-the-front-end-web-development/',
  },
  {
    date: '2026-05-15',
    description:
      "A simple Tailwind CSS plugin for beautiful gradient borders using mask-composite. Mirrors Tailwind's gradient utilities with from / via / to color stops, configurable widths, and an animated variant.",
    format: 'build',
    id: '',
    title: 'Gradient Border Plugin',
    url: 'https://gradient-border.floriankiem.com/',
  },
  {
    date: '2026-05-16',
    description: 'Declarative audio synthesis for the web.',
    format: 'build',
    id: '',
    title: '@web-kits/audio',
    url: 'https://audio.raphaelsalaja.com/',
  },
  {
    date: '2026-05-16',
    description:
      'Best-in-class Design Systems collection with a repository of Components and Foundations references from top-tier tech companies and leading UI teams.',
    format: 'browse',
    id: '',
    title: 'Design Systems Surf',
    url: 'https://designsystems.surf/',
  },
  {
    date: '2026-05-18',
    description:
      'Discover micro-interactions, easter eggs, and other seemingly extra design details that infuse life, personality, and fun back into the web.',
    format: 'browse',
    id: '',
    title: 'Design Spells',
    url: 'https://designspells.com',
  },
  {
    date: '2026-07-01',
    description:
      'Beautiful UI components and templates to make your landing page look stunning.',
    format: 'build',
    id: '',
    title: 'Magic UI',
    url: 'https://magicui.design/',
  },
  {
    date: '2026-07-08',
    description: 'Why you are animating more often than you should.',
    format: 'read',
    id: '',
    title: "You Don't Need Animations",
    url: 'https://emilkowal.ski/ui/you-dont-need-animations',
  },
  {
    date: '2026-07-08',
    description: 'Design Engineer / Rockstar New York',
    format: 'apply',
    id: '',
    title: 'Rockstar Games',
    url: 'https://www.rockstargames.com/careers/openings/position/7767935003',
  },
  {
    date: '2026-07-08',
    description: 'Product Engineer / Americas / Remote',
    format: 'apply',
    id: '',
    title: 'Resend',
    url: 'https://resend.com/careers/9b68ba51-3895-4d29-8fd1-364bdf8956e7',
  },
  {
    date: '2026-07-09',
    description:
      'A React component to animate numbers. Dependency-free. Accessible. Customizable.',
    format: 'build',
    id: '',
    title: 'NumberFlow',
    url: 'https://number-flow.barvian.me/',
  },
  {
    date: '2026-07-09',
    description:
      'A curated reading list for product, interaction, and visual designers studying usability, systems, typography, research, and the craft of making useful things.',
    format: 'browse',
    id: '',
    title: 'Design Books',
    url: 'https://designbooks.org/',
  },
  {
    date: '2026-07-12',
    description: 'Skills for Design Engineers.',
    format: 'use',
    id: '',
    title: 'emilkowalski/skills',
    url: 'https://github.com/emilkowalski/skills',
  },
  {
    date: '2026-07-13',
    description: 'Product Design Engineer / Remote',
    format: 'apply',
    id: '',
    title: 'Zed',
    url: 'https://zed.dev/jobs/product-designer',
  },
  {
    date: '2026-07-13',
    description: 'Founding Design Engineer / Remote, United States',
    format: 'apply',
    id: '',
    title: 'Autumn',
    url: 'https://findautumn.com/careers/design-engineer',
  },
  {
    date: '2026-07-13',
    description: 'The visual feedback tool for agents.',
    format: 'use',
    id: '',
    title: 'Agentation',
    url: 'https://www.agentation.com/',
  },
  {
    date: '2026-07-13',
    description:
      'Curated collection of A/B test results from best-in-class apps',
    format: 'browse',
    id: '',
    title: 'abtest.design',
    url: 'https://abtest.design/',
  },
  {
    date: '2026-07-13',
    description:
      'Composable, dithered charts with a recharts-style children-as-config API.',
    format: 'build',
    id: '',
    title: 'dither-kit',
    url: 'https://www.tripwire.sh/dither-kit',
  },
  {
    date: '2026-07-15',
    description:
      'A set of agent skills that help improve different parts of a product, from animations and typography to layout and colors.',
    format: 'use',
    id: '',
    title: 'jakubkrehel/skills',
    url: 'https://github.com/jakubkrehel/skills',
  },
  {
    date: '2026-07-22',
    description: 'Dotted thought-orb loading indicators for AI and agent UIs.',
    format: 'build',
    id: '',
    title: 'Thinking orbs',
    url: 'https://orbs.jakubantalik.com/',
  },
  {
    date: '2026-08-05',
    description: 'Open Source UI components created by @micka_design',
    format: 'build',
    id: '',
    title: 'Fluid Functionalism',
    url: 'https://www.fluidfunctionalism.com/',
  },
  {
    date: '2026-08-05',
    description:
      'A credit & debit card component for payment forms: live brand detection, 3D flip, themeable variants.',
    format: 'build',
    id: '',
    title: 'crd-ui',
    url: 'https://crd-ui.juanda.co/',
  },
  {
    date: '2026-08-11',
    description: 'Liquid UI effects for React.',
    format: 'build',
    id: '',
    title: 'Liquid Gooey',
    url: 'https://gooey.jakubantalik.com/',
  },
  {
    date: '2026-08-11',
    description: 'A headless React lens that refracts the live page.',
    format: 'build',
    id: '',
    title: 'liquid-glass',
    url: 'https://glass.samasante.com/',
  },
  {
    date: '2026-08-13',
    description:
      'Micro-interactions for react, built for the half-second after a click.',
    format: 'build',
    id: '',
    title: 'interior.dev',
    url: 'https://www.interior.dev/',
  },
  {
    date: '2026-08-16',
    description: 'Morph any SVG icon into any other with spring physics.',
    format: 'build',
    id: '',
    title: 'morphicons',
    url: 'https://www.morphicons.com/',
  },
  {
    date: '2026-08-16',
    description: 'A realistic guide to shipping your own designs.',
    format: 'read',
    id: '',
    title: 'How to become an AI Designer',
    url: 'https://uxdesign.cc/how-to-become-an-ai-designer-ff8ee8aed205',
  },
  {
    date: '2026-08-20',
    description:
      'How icon morphing actually works, in ten parts, ending with enough to go and build it yourself.',
    format: 'learn',
    id: '',
    title: 'Morphrig',
    url: 'https://morphrig.dev',
  },
  {
    date: '2026-08-21',
    description:
      'A list of tips, improvements and best practices that quickly make your interfaces better.',
    format: 'read',
    id: '',
    title: 'Interface Cheat Sheet',
    url: 'https://interfaces.dev/cheat-sheet',
  },
  {
    date: '2026-08-22',
    description:
      'Create beautiful product visuals from your UI. Studio-quality photos and videos of software, right in the browser.',
    format: 'use',
    id: '',
    title: 'UI Camera',
    url: 'https://ui.camera',
  },
  {
    date: '2026-08-24',
    description: "What's changed, and what still matters.",
    format: 'read',
    id: '',
    title: 'Is AI going to steal my job as a design engineer?',
    url: 'https://twilson.net/writing/ai-design-engineer',
  },
  {
    date: '2026-08-26',
    description: '',
    format: 'watch',
    id: '',
    title: 'The Rise of Design Engineering',
    url: 'https://youtu.be/uEMEs499fUs',
  },
  {
    date: '2026-08-26',
    description:
      'Cuelume is a tiny, dependency-free library of carefully designed interaction sounds, synthesized live with Web Audio.',
    format: 'build',
    id: '',
    title: 'Cuelume',
    url: 'https://cuelume.dev',
  },
  {
    date: '2026-08-28',
    description: '',
    format: 'read',
    id: '',
    title: 'On AI, systems, taste and the human filter',
    url: 'https://shedsgns.me/taste',
  },
  {
    date: '2026-08-29',
    description:
      'Beautifully designed, copy-paste UI components for AI agent conversations: thinking states, tool calls, streaming text, citations, tables and more. Ships in React, Vue and Svelte.',
    format: 'build',
    id: '',
    title: 'AICSS',
    url: 'https://aicss.dev',
  },
  {
    date: '2026-08-30',
    description:
      'Dot Matrix is a React component library of dot matrix loaders—expressive loading primitives you install via the shadcn registry and own as local code.',
    format: 'build',
    id: '',
    title: 'Dot Matrix',
    url: 'https://dotmatrix.zzzzshawn.cloud',
  },
  {
    date: '2026-09-01',
    description:
      'A small library of extremely crafted, copy-paste components for chat agents, thinking states, human-in-the-loop approvals, and everything agents need to talk to humans beautifully.',
    format: 'build',
    id: '',
    title: 'Beautiful UI',
    url: 'https://beautifului.dev',
  },
  {
    date: '2026-09-04',
    description:
      'Search shadcn UI blocks, components and templates across the shadcn registries',
    format: 'browse',
    id: '',
    title: 'Shoogle',
    url: 'https://shoogle.dev',
  },
  {
    date: '2026-09-04',
    description:
      'Open-source JS library for displaying independent columns, opposite directions: a continuous animated image pattern for the web.',
    format: 'build',
    id: '',
    title: 'Images in motion',
    url: 'https://iim.smartsquad.io',
  },
  {
    date: '2026-09-07',
    description:
      'Splits text into lines, words and characters exactly where the browser already broke it.',
    format: 'build',
    id: '',
    title: 'kugiri',
    url: 'https://edoardolunardi.github.io/kugiri/',
  },
  {
    date: '2026-09-11',
    description:
      'A library of interactive UI blocks you can explore, tweak, and take straight into your projects.',
    format: 'browse',
    id: '',
    title: 'Bencho',
    url: 'https://bencho.dev/',
  },
  {
    date: '2026-09-12',
    description: '',
    format: 'read',
    id: '',
    title: 'A Five-Minute Guide to Better Typography',
    url: 'https://www.pierrickcalvez.com/journal/a-five-minute-guide-to-better-typography',
  },
  {
    date: '2026-09-12',
    description: 'Understanding the structure of an AI input.',
    format: 'read',
    id: '',
    title: 'Anatomy of AI Input',
    url: 'https://ibelick.com/anatomy-ai-input',
  },
  {
    date: '2026-09-12',
    description:
      'Tired of Inter being everywhere? Two real criteria—cap-centered vertical metrics and a tall x-height—for choosing a UI font, plus 10 alternatives from independent foundries.',
    format: 'read',
    id: '',
    title: 'Inter alternatives: How to choose a UI font',
    url: 'https://yeptype.com/article/inter-alternatives',
  },
  {
    date: '2026-09-13',
    description: 'As an engineer who is not a designer and hates slop.',
    format: 'read',
    id: '',
    title: 'How I Design with AI',
    url: 'https://ref.tools/blog/how-i-design-with-ai',
  },
  {
    date: '2026-09-14',
    description:
      'HTML has been gobbling up swathes of what used to be JavaScript’s remit. This page lists a bunch of dynamic functionality that we can now achieve with just HTML.',
    format: 'browse',
    id: '',
    title: 'HTML Can Do That',
    url: 'https://chrisburnell.com/html-can-do-that/',
  },
  {
    date: '2026-09-16',
    description:
      'Paste brand colors or a Figma, Tokens Studio, or DTCG export and get production-ready design tokens: semantic CSS variables with dark mode, a Tailwind v4 @theme, DTCG tokens.json, and rules your AI coding agents can follow.',
    format: 'use',
    id: '',
    title: 'Design Tokens Generator',
    url: 'https://design.dev/ai/design-tokens-generator/',
  },
  {
    date: '2026-09-16',
    description:
      'Every detail asks for attention. Limiting how many we add is what gives us room to make the ones that remain better.',
    format: 'read',
    id: '',
    title: 'Limit the number of details',
    url: 'https://design.lightspark.com/limit-the-number-of-details',
  },
  {
    date: '2026-09-16',
    description: '',
    format: 'learn',
    id: '',
    title: 'Butterick’s Practical Typography',
    url: 'https://practicaltypography.com/',
  },
  {
    date: '2026-09-16',
    description:
      'The musings of a designer on why he designs the way he does and what he’s learned along the journey.',
    format: 'read',
    id: '',
    title: 'Lessons of Design',
    url: 'https://lessons.design/',
  },
  {
    date: '2026-09-20',
    description: 'A tool to calculate perfect nested border radii.',
    format: 'use',
    id: '',
    title: 'Corner Radii',
    url: 'https://corner-radii.xyz/',
  },
  {
    date: '2026-09-29',
    description:
      'Free React components with animation, built with Framer Motion and Tailwind CSS. Preview them, copy the code, and add them to your site.',
    format: 'browse',
    id: '',
    title: 'useLayouts',
    url: 'https://uselayouts.com/',
  },
  {
    date: '2026-10-01',
    description: 'A simple tool for infinite unique outputs.',
    format: 'use',
    id: '',
    title: 'GRADIENTOOL',
    url: 'https://gradientool.com/',
  },
  {
    date: '2026-10-02',
    description:
      'A lightweight library full of beautiful loading indicators for React.',
    format: 'build',
    id: '',
    title: 'loading.dev',
    url: 'https://loading.dev/',
  },
  {
    date: '2026-10-04',
    description:
      'As AI makes it easier to build, how do we keep products from becoming generic “zombie UI”?',
    format: 'watch',
    id: '',
    title: 'How to scale intent, quality, and artistry with Al',
    url: 'https://www.youtube.com/watch?v=GLvFTMtw4Jk',
  },
  {
    date: '2026-10-04',
    description:
      'With AI tooling, code being the source of truth just makes sense.',
    format: 'read',
    id: '',
    title: 'Code as the Source of Truth',
    url: 'https://www.tonyward.dev/articles/code-as-the-source-of-truth',
  },
  {
    date: '2026-10-13',
    description: '',
    format: 'read',
    id: '',
    title: 'The Age of the Soft Skill',
    url: 'https://rudyfaile.com/2026/09/24/the-age-of-the-soft-skill/',
  },
  {
    date: '2026-10-13',
    description: 'A collection of design engineering concepts.',
    format: 'browse',
    id: '',
    title: 'Craft',
    url: 'https://craft.gustavofior.com/',
  },
  {
    date: '2026-10-17',
    description:
      'A curated list of web design inspiration directories, free to explore with no paywall or account, ranked by the people who use them.',
    format: 'browse',
    id: '',
    title: 'mkdir',
    url: 'https://mkdir.directory/',
  },
  {
    date: '2026-10-17',
    description:
      'A curated collection of interface craft, component libraries, AI tools, and resources for builders.',
    format: 'browse',
    id: '',
    title: 'Designeer',
    url: 'https://designeer.xyz/',
  },
  {
    date: '2026-10-20',
    description:
      'What can everyone else learn from designers and design engineers?',
    format: 'watch',
    id: '',
    title: 'Design Engineering with Maggie Appleton',
    url: 'https://www.youtube.com/watch?v=KZSzF0KEFRg',
  },
  {
    date: '2026-10-20',
    description: 'Good design emits as little light as possible.',
    format: 'watch',
    id: '',
    title:
      'In praise of dark mode ft. Mehmet Aydın Baytaş (Attio) | Config 2026',
    url: 'https://www.youtube.com/watch?v=cWggqwauYXQ',
  },
  {
    date: '2026-11-05',
    description:
      'Explore interactive UI microinteractions with live demos, timing notes, accessibility considerations, and copyable HTML, CSS, and JavaScript.',
    format: 'browse',
    id: '',
    title: 'Microinteractions',
    url: 'https://microinteractions.dev',
  },
  {
    date: '2026-11-15',
    description:
      "Software used to be made like a painting, one layer at a time. With agents, it's closer to sculpture, and the hard part is seeing what to keep.",
    format: 'read',
    id: '',
    title: 'By taking away',
    url: 'https://haydenbleasel.com/writing/taking-away',
  },
  {
    date: '2026-12-05',
    description:
      'A few weeks ago, I attended a design critique where a few experienced designers reviewed the work of five finalist teams in a student competition.',
    format: 'read',
    id: '',
    title: 'The discipline of deletion',
    url: 'https://www.gabrielvaldivia.com/notes/the-discipline-of-deletion',
  },
  {
    date: '2026-12-06',
    description: '',
    format: 'browse',
    id: '',
    title: 'Design Manifestos',
    url: 'https://designmanifestos.org/',
  },
  {
    date: '2026-12-07',
    description:
      'A library of every single UI style guide and guideline document',
    format: 'browse',
    id: '',
    title: 'UI style guides',
    url: 'https://aresluna.org/ui-style-guides/',
  },
  {
    date: '2026-12-10',
    description: 'Things that work well, and things that kind of failed.',
    format: 'read',
    id: '',
    title: 'How I use AI as a solo designer',
    url: 'https://uxdesign.cc/how-do-i-use-ai-as-a-solo-designer-956a3954614e',
  },
  {
    date: '2026-12-14',
    description: 'A collection of our favorite designers.',
    format: 'browse',
    id: '',
    title: 'Deimos',
    url: 'https://deimos.evilrabbit.com/',
  },
  {
    date: '2026-12-26',
    description: '',
    format: 'read',
    id: '',
    title: 'Absorbing Friction For Others',
    url: 'https://blog.jim-nielsen.com/2026/absorbing-friction/',
  },
  {
    date: '2026-12-26',
    description: 'Generative SVG patterns for designers.',
    format: 'use',
    id: '',
    title: 'Book of Shapes',
    url: 'https://bookofshapes.com/',
  },
  {
    date: '2026-12-27',
    description: 'Animated SVG avatars, generated from any name.',
    format: 'build',
    id: '',
    title: 'Winkfold',
    url: 'https://winkfold.dev/',
  },
  {
    date: '2026-12-30',
    description:
      'Icons, sounds and haptics that move together, ready to drop into your app.',
    format: 'build',
    id: '',
    title: 'Flourishes',
    url: 'https://flourishes.dev/',
  },
];

export const resources = reverseArray(_resources);
