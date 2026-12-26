import { Stack, router } from 'expo-router'
import { Button, Screen, Txt } from './ui'

export function NotFound() {
  return (
    <Screen>
      <Stack.Screen options={{ title: 'Not found' }} />
      <Txt variant="heading">This page doesn’t exist</Txt>
      <Button label="Go to Home" onPress={() => router.dismissTo('/')} />
    </Screen>
  )
}
