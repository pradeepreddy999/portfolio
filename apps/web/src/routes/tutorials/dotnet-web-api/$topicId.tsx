import { topicRouteOptions } from '#/lib/tutorials/route-options'
import { WebApiContent, webApiNav } from '#/lib/tutorials/webapi-content'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/tutorials/dotnet-web-api/$topicId')(
  topicRouteOptions({
    slug: 'dotnet-web-api',
    nav: webApiNav,
    renamedTopics: {
      whatsnew11: 'start',
      csharp14misc: 'spans',
      efcore10: 'efjson',
      efcore11: 'efqueries',
    },
    Content: WebApiContent,
    eyebrow: '.NET 11 Web API Field Guide',
    title: '.NET 11 Web API — Basics → Advanced',
    headTitle: '.NET 11 Web API Field Guide',
  }),
)
