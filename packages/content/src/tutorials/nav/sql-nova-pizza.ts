import type { NavGroup } from '../nav'

export const sqlNovaPizzaNav: Array<NavGroup> = [
  {
    title: 'Start here',
    items: [{ id: 'schema', label: 'The Maple Street Library schema' }],
  },
  {
    title: 'Basics',
    items: [
      { id: 'select', label: 'SELECT & filtering' },
      { id: 'sort', label: 'Sorting & limiting' },
      { id: 'agg', label: 'Aggregations' },
      { id: 'funcs', label: 'Functions & NULLs' },
      { id: 'datatypes', label: 'Data types' },
    ],
  },
  {
    title: 'Intermediate',
    items: [
      { id: 'joins', label: 'Joins' },
      { id: 'subq', label: 'Subqueries' },
      { id: 'setops', label: 'Set operations' },
      { id: 'case', label: 'CASE & conditionals' },
      { id: 'views', label: 'Views' },
      { id: 'ddl', label: 'ALTER, DROP & TRUNCATE' },
      { id: 'upsert', label: 'INSERT...SELECT & upserts' },
    ],
  },
  {
    title: 'Advanced',
    items: [
      { id: 'window', label: 'Window functions' },
      { id: 'cte', label: 'CTEs & recursion' },
      { id: 'grouping', label: 'ROLLUP, CUBE & GROUPING SETS' },
      { id: 'pivot', label: 'Pivoting data' },
      { id: 'dml', label: 'Writes & transactions' },
      { id: 'isolation', label: 'Isolation & locking' },
      { id: 'json', label: 'JSON & semi-structured data' },
      { id: 'design', label: 'Constraints & design' },
      { id: 'index', label: 'Indexes & performance' },
      { id: 'procs', label: 'Procedures, functions & triggers' },
      { id: 'security', label: 'Security & permissions' },
    ],
  },
]
