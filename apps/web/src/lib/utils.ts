import { notFound } from '@tanstack/react-router'

export { cn } from '@portfolio/content/cn'

/** Unwraps a lookup result inside a route loader, or throws a 404. */
export function orNotFound<T>(value: T | undefined): T {
  if (value === undefined) throw notFound()
  return value
}
