'use dom'

import '../../global.css'

import { WebDevContent } from '@portfolio/content/tutorials/webdev-content'
import type { TopicProps } from './topic-frame'
import { TopicFrame } from './topic-frame'

export default function WebDevTopic(props: TopicProps) {
  return (
    <TopicFrame {...props}>
      <WebDevContent />
    </TopicFrame>
  )
}
