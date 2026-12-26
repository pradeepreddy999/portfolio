'use dom'

import '../../global.css'

import { WebApiContent } from '@portfolio/content/tutorials/webapi-content'
import type { TopicProps } from './topic-frame'
import { TopicFrame } from './topic-frame'

export default function WebApiTopic(props: TopicProps) {
  return (
    <TopicFrame {...props}>
      <WebApiContent />
    </TopicFrame>
  )
}
