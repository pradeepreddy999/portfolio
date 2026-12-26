import type { NavGroup } from '../nav'

export const reactStartNav: Array<NavGroup> = [
  {
    title: 'Part 1 — React Fundamentals',
    items: [
      { id: 'jsx-rendering', label: 'JSX & Rendering' },
      { id: 'components-props', label: 'Components & Props' },
      { id: 'state-usestate', label: 'State — useState' },
      { id: 'events-conditionals', label: 'Events & Conditionals' },
      { id: 'lists-keys', label: 'Lists & Keys' },
    ],
  },
  {
    title: 'Part 2 — Core Hooks',
    items: [
      { id: 'useeffect', label: 'useEffect' },
      { id: 'useref', label: 'useRef' },
      { id: 'usecontext', label: 'useContext' },
      { id: 'usereducer', label: 'useReducer' },
      { id: 'custom-hooks', label: 'Custom Hooks' },
    ],
  },
  {
    title: 'Part 3 — Intermediate React',
    items: [
      { id: 'composition-children', label: 'Composition & Children' },
      { id: 'lifting-state', label: 'Lifting State / Drilling' },
      { id: 'performance-hooks', label: 'Performance Hooks' },
      { id: 'portals-refs', label: 'Portals & DOM Refs' },
      { id: 'error-boundaries', label: 'Error Boundaries' },
    ],
  },
  {
    title: 'Part 4 — Advanced React',
    items: [
      { id: 'render-props-compound', label: 'Render Props & Compound' },
      { id: 'context-reducer', label: 'Context + Reducer' },
      { id: 'suspense-concurrency', label: 'Suspense & Concurrency' },
      {
        id: 'transition-deferred',
        label: 'useTransition / useDeferredValue',
      },
    ],
  },
  {
    title: 'Part 5 — React 19',
    items: [
      { id: 'actions-useactionstate', label: 'Actions & useActionState' },
      { id: 'useoptimistic', label: 'useOptimistic' },
      { id: 'use-api', label: 'The use() API' },
      { id: 'server-components', label: 'Server Components' },
      { id: 'ref-as-prop', label: 'ref as a prop' },
    ],
  },
  {
    title: 'Part 6 — TanStack Start: Basics',
    items: [
      { id: 'what-why', label: 'What & Why' },
      { id: 'setup-structure', label: 'Setup & File Structure' },
      { id: 'file-routing', label: 'File-Based Routing' },
      { id: 'loaders', label: 'Loaders & useLoaderData' },
    ],
  },
  {
    title: 'Part 7 — TanStack Start: Intermediate',
    items: [
      { id: 'server-functions', label: 'Server Functions' },
      { id: 'mutations', label: 'Data Mutations' },
      { id: 'query-integration', label: 'TanStack Query Integration' },
      { id: 'search-params', label: 'Search Params as State' },
    ],
  },
  {
    title: 'Part 8 — TanStack Start: Advanced',
    items: [
      { id: 'ssr-streaming', label: 'SSR Streaming' },
      { id: 'middleware', label: 'Middleware' },
      { id: 'auth-patterns', label: 'Auth Patterns' },
      { id: 'deployment', label: 'Deployment' },
    ],
  },
]
