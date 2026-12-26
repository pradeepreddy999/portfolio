import { topicRouteOptions } from '#/lib/tutorials/route-options'
import { WebDevContent } from '@portfolio/content/tutorials/webdev-content'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/tutorials/web-development/$topicId')(
  topicRouteOptions({
    slug: 'web-development',
    Content: WebDevContent,
    headTitle: 'Modern Web Development',
  }),
)
