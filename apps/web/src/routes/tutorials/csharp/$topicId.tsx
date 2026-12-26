import { createFileRoute } from '@tanstack/react-router'
import { CsharpContent } from '@portfolio/content/tutorials/csharp-content'
import { topicRouteOptions } from '#/lib/tutorials/route-options'

export const Route = createFileRoute('/tutorials/csharp/$topicId')(
  topicRouteOptions({
    slug: 'csharp',
    renamedTopics: { cs15more: 'staticmembers', upgrade15: 'upgrade' },
    Content: CsharpContent,
    headTitle: 'C# Basics to Advanced',
  }),
)
