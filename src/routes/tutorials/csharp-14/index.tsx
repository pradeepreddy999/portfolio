import { createFileRoute } from '@tanstack/react-router'
import { csharpNav } from '#/lib/tutorials/csharp-content'
import { overviewRouteOptions } from '#/lib/tutorials/route-options'

export const Route = createFileRoute('/tutorials/csharp-14/')(
  overviewRouteOptions({
    slug: 'csharp-14',
    nav: csharpNav,
    eyebrow: 'C# Tutorial',
    headTitle: 'C# — Basics to Advanced (C# 15 / .NET 11)',
    description:
      'A full self-paced roadmap from C# fundamentals through async, memory, and every new language feature in C# 15 with .NET 11 — unions, closed hierarchies, and more.',
  }),
)
