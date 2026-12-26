import { overviewRouteOptions } from '#/lib/tutorials/route-options'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/tutorials/sql-nova-pizza/')(
  overviewRouteOptions({
    slug: 'sql-nova-pizza',
    headTitle: 'SQL — Basics to Advanced (Maple Street Library)',
    description:
      'Learn SQL from SELECT to window functions, CTEs, and indexing — every example queries the same small library schema — books, members, and loans — so it all clicks together.',
  }),
)
