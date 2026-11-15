import { createFileRoute } from '@tanstack/react-router'
import { CsharpContent, csharpNav } from '#/lib/tutorials/csharp-content'
import { topicRouteOptions } from '#/lib/tutorials/route-options'

export const Route = createFileRoute('/tutorials/csharp-14/$topicId')(
  topicRouteOptions({
    slug: 'csharp-14',
    nav: csharpNav,
    Content: CsharpContent,
    eyebrow: 'C# Tutorial',
    title: 'C# — Basics → Advanced',
    headTitle: 'C# Basics to Advanced',
  }),
)
