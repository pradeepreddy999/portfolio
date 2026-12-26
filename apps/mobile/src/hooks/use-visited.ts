import type { TutorialSlug } from '@portfolio/content/tutorials'
import { flattenTopics } from '@portfolio/content/tutorials/nav'
import { useTutorialProgress } from '@portfolio/content/tutorials/progress'
import { tutorialMeta } from '@portfolio/content/tutorials/registry'
import { progressKey } from '@/lib/tutorials'

export function useVisited(slug: TutorialSlug) {
  const visited = new Set(useTutorialProgress(progressKey(slug)).visited)
  const topics = flattenTopics(tutorialMeta[slug].nav)
  // Count current topics only: a saved id may since have been removed.
  const done = topics.filter((topic) => visited.has(topic.id)).length
  return { visited, done, total: topics.length }
}
