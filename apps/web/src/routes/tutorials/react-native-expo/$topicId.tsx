import { topicRouteOptions } from '#/lib/tutorials/route-options'
import { ReactNativeContent } from '@portfolio/content/tutorials/reactnative-content'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/tutorials/react-native-expo/$topicId')(
  topicRouteOptions({
    slug: 'react-native-expo',
    Content: ReactNativeContent,
    headTitle: 'React Native & Expo',
  }),
)
