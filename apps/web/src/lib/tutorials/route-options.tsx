import { redirectRenamedTopic } from '#/lib/tutorials/redirects'
import { TutorialOverview, TutorialTopicPage } from '#/lib/tutorials/shared'
import { orNotFound } from '#/lib/utils'
import type { TutorialSlug } from '@portfolio/content/tutorials'
import { getTutorial } from '@portfolio/content/tutorials'
import { flattenTopics } from '@portfolio/content/tutorials/nav'
import { tutorialMeta } from '@portfolio/content/tutorials/registry'
import { useParams } from '@tanstack/react-router'
import type { ComponentType } from 'react'

interface TutorialRouteConfig {
  slug: TutorialSlug
  headTitle: string
}

export function topicRouteOptions({
  slug,
  headTitle,
  Content,
  renamedTopics = {},
}: TutorialRouteConfig & {
  Content: ComponentType
  /** Old topic id → current id, so links to renamed topics keep working. */
  renamedTopics?: Record<string, string>
}) {
  const { nav, eyebrow, title } = tutorialMeta[slug]
  const basePath = `/tutorials/${slug}` as const
  const flatTopics = flattenTopics(nav)

  return {
    loader: ({ params }: { params: { topicId: string } }) => {
      redirectRenamedTopic(slug, params.topicId, renamedTopics)
      return orNotFound(flatTopics.find((t) => t.id === params.topicId))
    },
    head: ({ loaderData }: { loaderData?: { label: string } }) => ({
      meta: [
        {
          title: loaderData
            ? `${loaderData.label} — ${headTitle} | Tutorials`
            : 'Tutorials',
        },
      ],
    }),
    component: function TopicPage() {
      const { topicId } = useParams({ strict: false })

      return (
        <TutorialTopicPage
          basePath={basePath}
          nav={nav}
          activeId={topicId ?? ''}
          eyebrow={eyebrow}
          title={title}
        >
          <Content />
        </TutorialTopicPage>
      )
    },
  }
}

export function overviewRouteOptions({
  slug,
  headTitle,
  description,
}: TutorialRouteConfig & { description: string }) {
  const { nav, eyebrow } = tutorialMeta[slug]
  const basePath = `/tutorials/${slug}` as const

  return {
    head: () => ({
      meta: [
        { title: `${headTitle} | Tutorials` },
        { name: 'description', content: description },
      ],
    }),
    component: function OverviewPage() {
      const tutorial = getTutorial(slug)!

      return (
        <TutorialOverview
          basePath={basePath}
          nav={nav}
          eyebrow={eyebrow}
          title={tutorial.title}
          description={tutorial.excerpt}
          date={tutorial.date}
          readTime={tutorial.readTime}
          difficulty={tutorial.difficulty}
          stack={tutorial.stack}
        />
      )
    },
  }
}
