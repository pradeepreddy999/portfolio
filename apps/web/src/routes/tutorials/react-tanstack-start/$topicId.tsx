import { topicRouteOptions } from '#/lib/tutorials/route-options'
import { ReactStartContent } from '@portfolio/content/tutorials/reactstart-content'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/tutorials/react-tanstack-start/$topicId',
)(
  topicRouteOptions({
    slug: 'react-tanstack-start',
    Content: ReactStartContent,
    headTitle: 'React & TanStack Start',
  }),
)
