import { efCoreNav } from '#/lib/tutorials/efcore-content'
import { overviewRouteOptions } from '#/lib/tutorials/route-options'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/tutorials/efcore/')(
  overviewRouteOptions({
    slug: 'efcore',
    nav: efCoreNav,
    eyebrow: 'EF Core 11 · Maple Street Library',
    headTitle: 'EF Core — Basics to Advanced (EF Core 11 / .NET 11)',
    description:
      'A complete walk from first DbContext to bulk operations, full-text search, multi-tenancy, and Native AOT — 28 topics covering everything new in EF Core 11, all taught against one running schema: a small lending library.',
  }),
)
