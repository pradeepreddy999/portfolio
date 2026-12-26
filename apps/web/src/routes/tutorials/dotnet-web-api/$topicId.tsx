import { topicRouteOptions } from '#/lib/tutorials/route-options'
import { WebApiContent } from '@portfolio/content/tutorials/webapi-content'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/tutorials/dotnet-web-api/$topicId')(
  topicRouteOptions({
    slug: 'dotnet-web-api',
    renamedTopics: {
      whatsnew11: 'start',
      csharp14misc: 'spans',
      efcore10: 'efjson',
      efcore11: 'efqueries',
    },
    Content: WebApiContent,
    headTitle: '.NET 11 Web API Field Guide',
  }),
)
