import { overviewRouteOptions } from '#/lib/tutorials/route-options'
import { webApiNav } from '#/lib/tutorials/webapi-content'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/tutorials/dotnet-web-api/')(
  overviewRouteOptions({
    slug: 'dotnet-web-api',
    nav: webApiNav,
    eyebrow: '.NET 11 Web API Field Guide',
    headTitle: 'The .NET 11 Web API Field Guide',
    description:
      'From HTTP basics to a production-ready, AI-ready service — 64 topics built around one running Library API, covering everything new in .NET 11, C# 15, and EF Core 11.',
  }),
)
