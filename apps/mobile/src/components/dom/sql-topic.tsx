'use dom'

import '../../global.css'

import { SqlContent } from '@portfolio/content/tutorials/sql-content'
import type { TopicProps } from './topic-frame'
import { TopicFrame } from './topic-frame'

export default function SqlTopic(props: TopicProps) {
  return (
    <TopicFrame {...props}>
      <SqlContent />
    </TopicFrame>
  )
}
