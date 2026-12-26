import type { TutorialSlug } from '@portfolio/content/tutorials'
import { getTutorial } from '@portfolio/content/tutorials'
import { flattenTopics } from '@portfolio/content/tutorials/nav'
import { tutorialMeta } from '@portfolio/content/tutorials/registry'

/** Same progress keys as the website. */
export function progressKey(slug: TutorialSlug) {
  return `/tutorials/${slug}`
}

export function findTutorial(slug: string | undefined) {
  const tutorial = getTutorial(slug as TutorialSlug)
  if (!tutorial) return undefined
  const meta = tutorialMeta[tutorial.slug]
  return { tutorial, meta, topics: flattenTopics(meta.nav) }
}
