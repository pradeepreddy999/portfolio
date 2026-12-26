import { topicRouteOptions } from '#/lib/tutorials/route-options'
import { StorybookContent } from '@portfolio/content/tutorials/storybook-content'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/tutorials/react-storybook/$topicId')(
  topicRouteOptions({
    slug: 'react-storybook',
    Content: StorybookContent,
    headTitle: 'React Storybook',
  }),
)
