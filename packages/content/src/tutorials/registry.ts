import type { TutorialSlug } from '../tutorials'
import type { NavGroup } from './nav'
import { csharpNav } from './nav/csharp'
import { webApiNav } from './nav/dotnet-web-api'
import { efCoreNav } from './nav/efcore'
import { reactNativeNav } from './nav/react-native-expo'
import { storybookNav } from './nav/react-storybook'
import { reactStartNav } from './nav/react-tanstack-start'
import { sqlNovaPizzaNav } from './nav/sql-nova-pizza'
import { webDevNav } from './nav/web-development'

export interface TutorialMeta {
  nav: Array<NavGroup>
  eyebrow: string
  /** Short title used while reading; `Tutorial.title` is the full one. */
  title: string
}

/** Navigation and headings per tutorial. Doesn't load the tutorial bodies. */
export const tutorialMeta: Record<TutorialSlug, TutorialMeta> = {
  csharp: {
    nav: csharpNav,
    eyebrow: 'C# Tutorial',
    title: 'C# — Basics → Advanced',
  },
  'dotnet-web-api': {
    nav: webApiNav,
    eyebrow: '.NET 11 Web API Field Guide',
    title: '.NET 11 Web API — Basics → Advanced',
  },
  efcore: {
    nav: efCoreNav,
    eyebrow: 'EF Core 11 · Maple Street Library',
    title: 'EF Core — Basics → Advanced',
  },
  'react-native-expo': {
    nav: reactNativeNav,
    eyebrow: 'React Native & Expo',
    title: 'React Native & Expo — Basics → Advanced',
  },
  'react-storybook': {
    nav: storybookNav,
    eyebrow: 'React Storybook',
    title: 'React Storybook — Basics to Advanced',
  },
  'react-tanstack-start': {
    nav: reactStartNav,
    eyebrow: 'React & TanStack Start',
    title: 'React & TanStack Start — Field Notes',
  },
  'sql-nova-pizza': {
    nav: sqlNovaPizzaNav,
    eyebrow: 'SQL · Maple Street Library',
    title: 'SQL — Basics → Advanced',
  },
  'web-development': {
    nav: webDevNav,
    eyebrow: 'Web Dev Roadmap',
    title: 'Web Development — Basics → Advanced',
  },
}
