import type { NavGroup } from '../nav'

export const efCoreNav: Array<NavGroup> = [
  {
    title: '1 · Start here',
    items: [
      { id: 'start', label: 'Start here: what’s new in EF Core 11' },
      { id: 'setup', label: 'Setup & DbContext' },
    ],
  },
  {
    title: '2 · Modeling the schema',
    items: [
      { id: 'modeling', label: 'Modeling entities' },
      { id: 'relationships', label: 'Relationships' },
      { id: 'migrations', label: 'Migrations' },
      { id: 'keys', label: 'Keys, indexes & keyless types' },
      { id: 'inheritance', label: 'Inheritance mapping' },
      { id: 'shadow', label: 'Shadow properties & backing fields' },
    ],
  },
  {
    title: '3 · Reading & writing data',
    items: [
      { id: 'querying', label: 'Querying & LINQ translation' },
      { id: 'joins', label: 'Joins, MaxBy & GroupBy' },
      { id: 'tracking', label: 'Tracking, loading & N+1' },
      { id: 'writing', label: 'Writing data' },
      { id: 'owned', label: 'Complex types, JSON & converters' },
      { id: 'bulk', label: 'Bulk operations' },
      { id: 'rawsql', label: 'Raw SQL, procs & functions' },
      { id: 'search', label: 'Full-text, JSON & vector search' },
      { id: 'disconnected', label: 'Disconnected entities' },
    ],
  },
  {
    title: '4 · Cross-cutting concerns',
    items: [
      { id: 'advanced', label: 'Filters, interceptors & compiled queries' },
      { id: 'pooling', label: 'Pooling & connection resiliency' },
      { id: 'logging', label: 'Logging & diagnostics' },
      { id: 'tenancy', label: 'Multi-tenancy patterns' },
    ],
  },
  {
    title: '5 · Ecosystem & practice',
    items: [
      { id: 'whatsnew', label: 'Version history: EF Core 8 → 11' },
      { id: 'testing', label: 'Testing' },
      { id: 'performance', label: 'Performance checklist & pitfalls' },
      { id: 'aot', label: 'Compiled models & Native AOT' },
      { id: 'tooling', label: 'Seeding & design-time tooling' },
      { id: 'providers', label: 'Provider landscape' },
      { id: 'upgrade', label: 'Upgrading from EF Core 10 to 11' },
    ],
  },
]
