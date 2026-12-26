import { overviewRouteOptions } from '#/lib/tutorials/route-options'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/tutorials/react-native-expo/')(
  overviewRouteOptions({
    slug: 'react-native-expo',
    headTitle: 'React Native & Expo — Basics to Advanced',
    description:
      'Learn React Native with Expo SDK 58, from your first screen to navigation, offline data, native features, testing and store releases — 46 topics built around one small library app.',
  }),
)
