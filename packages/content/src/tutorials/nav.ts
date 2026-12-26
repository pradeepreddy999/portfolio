export interface NavItem {
  id: string
  label: string
}
export interface NavGroup {
  title: string
  items: Array<NavItem>
}

export function flattenTopics(nav: Array<NavGroup>) {
  return nav.flatMap((group) =>
    group.items.map((item) => ({ ...item, groupTitle: group.title })),
  )
}
