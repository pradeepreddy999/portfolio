import { createFileRoute } from '@tanstack/react-router'
import { CsharpContent, csharpNav } from '#/lib/tutorials/csharp-content'
import { topicRouteOptions } from '#/lib/tutorials/route-options'

export const Route = createFileRoute('/tutorials/csharp/$topicId')(
  topicRouteOptions({
    slug: 'csharp',
    nav: csharpNav,
    renamedTopics: { cs15more: 'staticmembers', upgrade15: 'upgrade' },
    Content: CsharpContent,
    eyebrow: 'C# Tutorial',
    title: 'C# — Basics → Advanced',
    headTitle: 'C# Basics to Advanced',
  }),
)
