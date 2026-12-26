import { createFileRoute } from '@tanstack/react-router'
import { WebDevContent } from '@portfolio/content/tutorials/webdev-content'
import { topicRouteOptions } from '#/lib/tutorials/route-options'

export const Route = createFileRoute('/tutorials/web-development/$topicId')(
  topicRouteOptions({
    slug: 'web-development',
    Content: WebDevContent,
    headTitle: 'Modern Web Development',
  }),
)
