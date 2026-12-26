import { overviewRouteOptions } from '#/lib/tutorials/route-options'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/tutorials/csharp/')(
  overviewRouteOptions({
    slug: 'csharp',
    headTitle: 'C# — Basics to Advanced (C# 15 / .NET 11)',
    description:
      'A full self-paced roadmap from C# fundamentals through async, memory, and every new language feature in C# 15 with .NET 11 — unions, closed hierarchies, and more.',
  }),
)
