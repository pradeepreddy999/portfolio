'use dom'

import '../../global.css'

import { StorybookContent } from '@portfolio/content/tutorials/storybook-content'
import type { TopicProps } from './topic-frame'
import { TopicFrame } from './topic-frame'

export default function StorybookTopic(props: TopicProps) {
  return (
    <TopicFrame {...props}>
      <StorybookContent />
    </TopicFrame>
  )
}
