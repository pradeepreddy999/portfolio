import { useTheme } from '@/lib/theme'
import type { TutorialSlug } from '@portfolio/content/tutorials'
import type { ComponentType } from 'react'
import CsharpTopic from './dom/csharp-topic'
import EfCoreTopic from './dom/efcore-topic'
import ReactNativeTopic from './dom/reactnative-topic'
import ReactStartTopic from './dom/reactstart-topic'
import SqlTopic from './dom/sql-topic'
import StorybookTopic from './dom/storybook-topic'
import type { TopicProps } from './dom/topic-frame'
import WebApiTopic from './dom/webapi-topic'
import WebDevTopic from './dom/webdev-topic'

// Each entry is its own web bundle, loaded only when that tutorial is opened.
const topicComponents: Record<TutorialSlug, ComponentType<TopicProps>> = {
  csharp: CsharpTopic,
  efcore: EfCoreTopic,
  'react-tanstack-start': ReactStartTopic,
  'sql-nova-pizza': SqlTopic,
  'react-native-expo': ReactNativeTopic,
  'react-storybook': StorybookTopic,
  'dotnet-web-api': WebApiTopic,
  'web-development': WebDevTopic,
}

export function TopicBody({
  slug,
  topicId,
}: {
  slug: TutorialSlug
  topicId: string
}) {
  const { scheme, colors } = useTheme()
  const Topic = topicComponents[slug]
  return (
    <Topic
      topicId={topicId}
      theme={scheme}
      dom={{ style: { flex: 1, backgroundColor: colors.background } }}
    />
  )
}
