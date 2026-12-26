'use dom'

import '../../global.css'

import { ReactNativeContent } from '@portfolio/content/tutorials/reactnative-content'
import type { TopicProps } from './topic-frame'
import { TopicFrame } from './topic-frame'

export default function ReactNativeTopic(props: TopicProps) {
  return (
    <TopicFrame {...props}>
      <ReactNativeContent />
    </TopicFrame>
  )
}
