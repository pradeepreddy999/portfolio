import { EfCoreContent, efCoreNav } from '#/lib/tutorials/efcore-content'
import { topicRouteOptions } from '#/lib/tutorials/route-options'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/tutorials/efcore/$topicId')(
  topicRouteOptions({
    slug: 'efcore',
    nav: efCoreNav,
    Content: EfCoreContent,
    eyebrow: 'EF Core 11 · Maple Street Library',
    title: 'EF Core — Basics → Advanced',
    headTitle: 'EF Core 11 Basics to Advanced',
  }),
)
