import { legacySlugRouteOptions } from '#/lib/tutorials/redirects'
import { createFileRoute } from '@tanstack/react-router'

// Old URL prefix, kept so bookmarks and search results still land on the tutorial.
export const Route = createFileRoute('/tutorials/csharp-14/$')(
  legacySlugRouteOptions('csharp'),
)
