'use dom'

import '../../global.css'

import { ReactStartContent } from '@portfolio/content/tutorials/reactstart-content'
import type { TopicProps } from './topic-frame'
import { TopicFrame } from './topic-frame'

export default function ReactStartTopic(props: TopicProps) {
  return (
    <TopicFrame {...props}>
      <ReactStartContent />
    </TopicFrame>
  )
}
