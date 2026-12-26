import { EfCoreContent } from '@portfolio/content/tutorials/efcore-content'
import { topicRouteOptions } from '#/lib/tutorials/route-options'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/tutorials/efcore/$topicId')(
  topicRouteOptions({
    slug: 'efcore',
    Content: EfCoreContent,
    headTitle: 'EF Core 11 Basics to Advanced',
  }),
)
