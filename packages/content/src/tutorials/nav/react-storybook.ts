import type { NavGroup } from '../nav'

export const storybookNav: Array<NavGroup> = [
  {
    title: 'Part 1 — Foundations',
    items: [
      { id: 'what-why', label: 'What & Why' },
      { id: 'setup', label: 'Setup & File Structure' },
      { id: 'first-story', label: 'Your First Story (CSF)' },
      { id: 'args', label: 'Args' },
      { id: 'controls-argtypes', label: 'Controls & argTypes' },
      { id: 'actions', label: 'Actions & fn()' },
    ],
  },
  {
    title: 'Part 2 — Writing Better Stories',
    items: [
      { id: 'story-reuse', label: 'Reusing Stories & Render' },
      { id: 'decorators', label: 'Decorators' },
      { id: 'parameters', label: 'Parameters' },
      { id: 'globals-toolbars', label: 'Globals & Toolbars' },
      { id: 'loaders', label: 'Loaders' },
      { id: 'tags-organization', label: 'Naming, Hierarchy & Tags' },
    ],
  },
  {
    title: 'Part 3 — Documentation',
    items: [
      { id: 'autodocs', label: 'Autodocs' },
      { id: 'mdx-docs', label: 'MDX & Doc Blocks' },
    ],
  },
  {
    title: 'Part 4 — Real-World Components',
    items: [
      { id: 'styling-theming', label: 'Styling, Assets & Fonts' },
      { id: 'providers-routing', label: 'Providers & Routing' },
      { id: 'msw', label: 'Mocking the Network (MSW)' },
      { id: 'module-mocking', label: 'Mocking Modules' },
      { id: 'composite-pages', label: 'Page & Screen Stories' },
    ],
  },
  {
    title: 'Part 5 — Testing: Basics',
    items: [
      { id: 'testing-overview', label: 'Stories as Tests' },
      { id: 'vitest-addon', label: 'The Vitest Addon' },
      { id: 'play-functions', label: 'Play Functions' },
      { id: 'queries-assertions', label: 'Queries, userEvent & expect' },
      { id: 'async-steps', label: 'Async, Steps & Portals' },
    ],
  },
  {
    title: 'Part 6 — Testing: Intermediate',
    items: [
      { id: 'lifecycle-hooks', label: 'beforeEach & mount' },
      { id: 'a11y-testing', label: 'Accessibility Testing' },
      { id: 'portable-stories', label: 'Portable Stories' },
      { id: 'visual-testing', label: 'Visual Regression' },
      { id: 'coverage', label: 'Coverage' },
      { id: 'testing-strategy', label: 'Strategy & Anti-patterns' },
    ],
  },
  {
    title: 'Part 7 — Advanced',
    items: [
      { id: 'ci-pipeline', label: 'CI Pipeline' },
      { id: 'csf-factories', label: 'CSF Factories' },
      { id: 'custom-addon', label: 'Custom Addons & Theming' },
      { id: 'publish-composition', label: 'Publishing & Composition' },
      { id: 'performance-scale', label: 'Performance at Scale' },
      { id: 'pitfalls-migration', label: 'Pitfalls & Upgrades' },
    ],
  },
]
