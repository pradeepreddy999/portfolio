import type { NavGroup } from '../nav'

export const reactNativeNav: Array<NavGroup> = [
  {
    title: 'Part 1 — Foundations',
    items: [
      { id: 'what-why', label: 'What & Why' },
      { id: 'setup', label: 'Setup & Project Structure' },
      { id: 'core-components', label: 'Core Components' },
      { id: 'styling', label: 'Styling with StyleSheet' },
      { id: 'flexbox-layout', label: 'Flexbox Layout' },
      { id: 'touch-input', label: 'Touch & Text Input' },
      { id: 'lists', label: 'Lists with FlatList' },
      { id: 'images-fonts', label: 'Images, Fonts & Icons' },
    ],
  },
  {
    title: 'Part 2 — Platform-Aware UI',
    items: [
      { id: 'safe-areas', label: 'Safe Areas & Edge-to-Edge' },
      { id: 'keyboard-forms', label: 'Forms & the Keyboard' },
      { id: 'dark-mode', label: 'Dark Mode & Theming' },
      { id: 'platform-code', label: 'Platform-Specific Code' },
      { id: 'responsive', label: 'Phones, Tablets & Rotation' },
      { id: 'accessibility', label: 'Accessibility' },
    ],
  },
  {
    title: 'Part 3 — Navigation with Expo Router',
    items: [
      { id: 'file-routing', label: 'File-Based Routing' },
      { id: 'stack-params', label: 'Stacks, Links & Params' },
      { id: 'native-tabs', label: 'Native Tabs' },
      { id: 'modals-sheets', label: 'Modals & Sheets' },
      { id: 'protected-routes', label: 'Auth & Protected Routes' },
      { id: 'deep-links', label: 'Deep Links & Error Screens' },
    ],
  },
  {
    title: 'Part 4 — Data & Storage',
    items: [
      { id: 'fetching', label: 'Fetching from an API' },
      { id: 'tanstack-query', label: 'TanStack Query on Mobile' },
      { id: 'local-storage', label: 'Key-Value & Secure Storage' },
      { id: 'sqlite', label: 'SQLite on the Device' },
      { id: 'offline-first', label: 'Offline-First & Sync' },
      { id: 'files', label: 'Files & Sharing' },
    ],
  },
  {
    title: 'Part 5 — Device Features',
    items: [
      { id: 'camera-permissions', label: 'Permissions & the Camera' },
      { id: 'image-picker', label: 'Picking & Uploading Photos' },
      { id: 'notifications', label: 'Notifications' },
      { id: 'background-tasks', label: 'Background Tasks' },
      { id: 'expo-ui', label: 'Native UI with Expo UI' },
      { id: 'dom-components', label: 'DOM Components' },
    ],
  },
  {
    title: 'Part 6 — Motion & Performance',
    items: [
      { id: 'animations', label: 'Animations with Reanimated' },
      { id: 'gestures', label: 'Gestures & Haptics' },
      { id: 'performance', label: 'Performance' },
      { id: 'debugging', label: 'Debugging' },
    ],
  },
  {
    title: 'Part 7 — Testing',
    items: [
      { id: 'unit-testing', label: 'Component Tests with Jest' },
      { id: 'router-testing', label: 'Testing Navigation' },
      { id: 'e2e-testing', label: 'End-to-End with Maestro' },
    ],
  },
  {
    title: 'Part 8 — Shipping',
    items: [
      { id: 'dev-builds', label: 'Development Builds & Prebuild' },
      { id: 'env-config', label: 'App Config & Environments' },
      { id: 'native-modules', label: 'Writing a Native Module' },
      { id: 'eas-build-submit', label: 'Building & Submitting' },
      { id: 'eas-update', label: 'Over-the-Air Updates' },
      { id: 'ci-workflows', label: 'CI with EAS Workflows' },
      { id: 'pitfalls-upgrades', label: 'Pitfalls & Upgrades' },
    ],
  },
]
