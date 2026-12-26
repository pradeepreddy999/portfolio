import { topicRouteOptions } from '#/lib/tutorials/route-options'
import { SqlContent } from '@portfolio/content/tutorials/sql-content'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/tutorials/sql-nova-pizza/$topicId')(
  topicRouteOptions({
    slug: 'sql-nova-pizza',
    Content: SqlContent,
    headTitle: 'SQL Basics to Advanced',
  }),
)
