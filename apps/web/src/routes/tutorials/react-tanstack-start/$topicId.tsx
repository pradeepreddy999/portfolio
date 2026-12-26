import { createFileRoute } from '@tanstack/react-router'
import { ReactStartContent } from '@portfolio/content/tutorials/reactstart-content'
import { topicRouteOptions } from '#/lib/tutorials/route-options'

export const Route = createFileRoute(
  '/tutorials/react-tanstack-start/$topicId',
)(
  topicRouteOptions({
    slug: 'react-tanstack-start',
    Content: ReactStartContent,
    headTitle: 'React & TanStack Start',
  }),
)
