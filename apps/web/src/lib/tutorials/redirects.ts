import type { TutorialSlug } from '@portfolio/content/tutorials'
import { redirect } from '@tanstack/react-router'

/** Throws a permanent redirect if `topicId` was renamed; otherwise does nothing. */
export function redirectRenamedTopic(
  slug: TutorialSlug,
  topicId: string,
  renamedTopics: Record<string, string>,
) {
  const renamed = renamedTopics[topicId]
  if (renamed) {
    throw redirect({ href: `/tutorials/${slug}/${renamed}`, statusCode: 301 })
  }
}

/**
 * Route options for a tutorial's old URL prefix: permanently redirects
 * `/tutorials/<old>/<rest>` to the same `<rest>` under the tutorial's new slug.
 */
export function legacySlugRouteOptions(slug: TutorialSlug) {
  return {
    beforeLoad: ({ params }: { params: { _splat?: string } }) => {
      const rest = params._splat ? `/${params._splat}` : ''
      throw redirect({ href: `/tutorials/${slug}${rest}`, statusCode: 301 })
    },
  }
}
