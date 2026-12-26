import * as WebBrowser from 'expo-web-browser'
import { Alert, Linking } from 'react-native'

const SITE_URL = 'https://pradeepreddy999.github.io/portfolio/'

/** URL of a file in the website's `public/` folder. */
export function siteAsset(path: string) {
  return `${SITE_URL}${path}`
}

export async function openWebPage(url: string) {
  try {
    await WebBrowser.openBrowserAsync(url)
  } catch {
    Alert.alert("Couldn't open the link", url)
  }
}

export async function openEmail({
  to,
  subject = '',
  body = '',
}: {
  to: string
  subject?: string
  body?: string
}) {
  const query = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  try {
    await Linking.openURL(`mailto:${to}?${query}`)
  } catch {
    Alert.alert('No email app found', `You can write to ${to}.`)
  }
}
