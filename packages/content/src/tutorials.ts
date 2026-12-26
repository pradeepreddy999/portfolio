export type TutorialSlug =
  | 'csharp'
  | 'sql-nova-pizza'
  | 'efcore'
  | 'web-development'
  | 'react-tanstack-start'
  | 'dotnet-web-api'
  | 'react-storybook'
  | 'react-native-expo'

export interface Tutorial {
  slug: TutorialSlug
  title: string
  excerpt: string
  date: string
  readTime: string
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  stack: Array<string>
}

export const tutorials: Tutorial[] = [
  {
    slug: 'csharp',
    title: 'C# — Basics to Advanced (C# 15 / .NET 11)',
    excerpt:
      'A self-paced roadmap from your first Console.WriteLine to everything new in C# 15 — union types, closed hierarchies, collection expression arguments, extension indexers, and labeled break/continue — plus C# 14, async streams, testing with xUnit v3, and performance measurement. 52 topics tagged Beginner to Advanced, each explaining the “why,” with exercises throughout.',
    date: '2026-11-15',
    readTime: '85 min read',
    difficulty: 'Intermediate',
    stack: ['C# 15', '.NET 11'],
  },
  {
    slug: 'sql-nova-pizza',
    title: 'SQL — Basics to Advanced (Maple Street Library)',
    excerpt:
      'Learn SQL from SELECT to window functions, CTEs, ROLLUP/CUBE, transactions, JSON, indexing, and security — every example queries the same small library schema — books, members, and loans — so it all clicks together.',
    date: '2026-09-12',
    readTime: '65 min read',
    difficulty: 'Beginner',
    stack: ['SQL', 'PostgreSQL'],
  },
  {
    slug: 'efcore',
    title: 'EF Core — Basics to Advanced (EF Core 11 / .NET 11)',
    excerpt:
      'A complete walk from your first DbContext to bulk operations, multi-tenancy, and Native AOT — including everything new in EF Core 11: FullJoin and MaxBy, full-text search, complex-type indexes, leaner SQL, one-step migrations, and an EF Core 10 → 11 upgrade guide. 28 topics tagged Beginner to Advanced, with exercises throughout, all taught against one running schema: the Maple Street Library.',
    date: '2026-11-16',
    readTime: '80 min read',
    difficulty: 'Intermediate',
    stack: ['EF Core 11', '.NET 11', 'C# 15'],
  },
  {
    slug: 'web-development',
    title: 'Modern Web Development — Fundamentals to Advanced',
    excerpt:
      'A complete self-paced roadmap: how the web actually works, then HTML, CSS, and JavaScript from first principles through the newest browser features — container queries, :has(), signals, Web Components, and more.',
    date: '2026-09-19',
    readTime: '90 min read',
    difficulty: 'Beginner',
    stack: ['HTML', 'CSS', 'JavaScript', 'TypeScript'],
  },
  {
    slug: 'react-tanstack-start',
    title: 'React & TanStack Start — Field Notes',
    excerpt:
      'A working reference for going from component basics to a fully-routed, server-rendered TanStack Start app — 36 modules covering hooks, React 19, and file-based routing, loaders, server functions, and deployment.',
    date: '2026-09-19',
    readTime: '75 min read',
    difficulty: 'Intermediate',
    stack: ['React 19', 'TanStack Start', 'TypeScript'],
  },
  {
    slug: 'dotnet-web-api',
    title: 'The .NET 11 Web API Field Guide',
    excerpt:
      'From your first HTTP request to a containerized, observable, AI-ready service — 64 topics for novices and professionals alike, including everything new in .NET 11: C# 15 unions and closed hierarchies, async validation, OpenAPI 3.2, Zstandard, EF Core 11, SignalR auth refresh, MCP servers, and a .NET 10 → 11 upgrade guide. Every concept is built into one running Library API (Maple Street Library), with exercises along the way.',
    date: '2026-11-15',
    readTime: '150 min read',
    difficulty: 'Intermediate',
    stack: ['.NET 11', 'C# 15', 'EF Core 11', 'xUnit v3'],
  },
  {
    slug: 'react-storybook',
    title: 'React Storybook — Basics to Advanced, with Testing',
    excerpt:
      'Build, document, and test components in isolation — 36 topics from your first CSF story through decorators, MSW and module mocking, then a full testing track: play functions, the Vitest addon, accessibility, portable stories, visual regression, coverage, and CI. Every example builds on the same Maple Street Library app used across these tutorials.',
    date: '2026-09-25',
    readTime: '80 min read',
    difficulty: 'Intermediate',
    stack: ['Storybook 10', 'React 19', 'Vitest'],
  },
  {
    slug: 'react-native-expo',
    title: 'React Native & Expo — Basics to Advanced',
    excerpt:
      'Build a real Android and iOS app with the React you already know — 46 topics from your first <View> through Expo Router, offline SQLite, camera and notifications, Reanimated 4 gestures, testing, and shipping with EAS. Written for Expo SDK 58 and React Native 0.88, tagged Beginner to Advanced with exercises throughout, and built around one app: Maple Street Library in your pocket.',
    date: '2026-12-26',
    readTime: '95 min read',
    difficulty: 'Intermediate',
    stack: ['Expo SDK 58', 'React Native 0.88', 'React 19', 'TypeScript'],
  },
]

export function getTutorial(slug: TutorialSlug) {
  return tutorials.find((tutorial) => tutorial.slug === slug)
}
