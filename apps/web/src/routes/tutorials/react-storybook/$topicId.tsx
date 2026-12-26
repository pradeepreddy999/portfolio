import { createFileRoute } from '@tanstack/react-router'
import { StorybookContent } from '@portfolio/content/tutorials/storybook-content'
import { topicRouteOptions } from '#/lib/tutorials/route-options'

export const Route = createFileRoute('/tutorials/react-storybook/$topicId')(
  topicRouteOptions({
    slug: 'react-storybook',
    Content: StorybookContent,
    headTitle: 'React Storybook',
  }),
)
