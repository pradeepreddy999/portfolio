import type { NavGroup } from '../nav'

export const csharpNav: Array<NavGroup> = [
  {
    title: '1 · Foundations',
    items: [
      { id: 'start', label: 'Start here: what’s new in C# 15' },
      { id: 't1', label: 'Hello World & CLI' },
      { id: 't2', label: 'Variables & Types' },
      { id: 't3', label: 'Control Flow' },
      { id: 't4', label: 'Methods & Params' },
    ],
  },
  {
    title: '2 · Core OOP',
    items: [
      { id: 't5', label: 'Classes, Structs, Records' },
      { id: 't6', label: 'Constructors & Properties' },
      { id: 't7', label: 'Inheritance & Interfaces' },
      { id: 't8', label: 'Encapsulation' },
    ],
  },
  {
    title: '3 · Type System Depth',
    items: [
      { id: 't9', label: 'Generics' },
      { id: 't10', label: 'Collections & LINQ Basics' },
      { id: 'collexpr', label: 'Collection Expressions' },
      { id: 't11', label: 'Nullable Reference Types' },
      { id: 't12', label: 'Enums & Pattern Matching' },
    ],
  },
  {
    title: '4 · Intermediate Tools',
    items: [
      { id: 't13', label: 'Delegates & Events' },
      { id: 't14', label: 'Exception Handling' },
      { id: 't15', label: 'LINQ Deep Dive' },
      { id: 't16', label: 'Extension Methods (classic)' },
    ],
  },
  {
    title: '5 · Async & Memory',
    items: [
      { id: 't17', label: 'async / await & Async Streams' },
      { id: 't18', label: 'Span<T> & Memory' },
      { id: 't19', label: 'IDisposable & GC' },
    ],
  },
  {
    title: '6 · Advanced Language',
    items: [
      { id: 't20', label: 'Reflection & Attributes' },
      { id: 't21', label: 'Source Generators' },
      { id: 't22', label: 'Advanced Pattern Matching' },
      { id: 't23', label: 'Threading & Parallelism' },
    ],
  },
  {
    title: '7 · C# 14 — Recent Additions',
    items: [
      { id: 't24', label: 'Extension Members' },
      { id: 't25', label: 'Null-Conditional Assignment' },
      { id: 't26', label: 'field Keyword' },
      { id: 't27', label: 'Partial Events & Ctors' },
      { id: 't28', label: 'User-Defined Compound Ops' },
      { id: 't29', label: 'Span Conversions & More' },
    ],
  },
  {
    title: "8 · C# 15 — What's New",
    items: [
      { id: 'unions', label: 'Union Types' },
      { id: 'closed', label: 'Closed Hierarchies' },
      { id: 'collargs', label: 'Collection Expression Arguments' },
      { id: 'extindexers', label: 'Extension Indexers' },
      { id: 'labeled', label: 'Labeled break & continue' },
      {
        id: 'staticmembers',
        label: 'Static Interface Members & Memory Safety',
      },
      { id: 'upgrade', label: 'Upgrading to C# 15' },
    ],
  },
  {
    title: '9 · Rounding Out the Language',
    items: [
      { id: 't30', label: 'Arrays' },
      { id: 't31', label: 'Strings Deep Dive' },
      { id: 't32', label: 'Tuples & Deconstruction' },
      { id: 't33', label: 'Operator Overloading & Equality' },
      { id: 't34', label: 'Indexers' },
      { id: 't35', label: 'Iterators (yield return)' },
      { id: 't36', label: 'Boxing, Checked/Unchecked' },
      { id: 't37', label: 'Namespaces & Usings' },
      { id: 't38', label: 'Closures & Anonymous Types' },
      { id: 't39', label: 'required, raw strings, generic math' },
    ],
  },
  {
    title: '10 · Practical C#',
    items: [
      { id: 'json', label: 'Files & JSON' },
      { id: 'testing', label: 'Unit Testing with xUnit v3' },
      { id: 'perf', label: 'Measuring Performance' },
    ],
  },
  {
    title: '11 · Capstone',
    items: [{ id: 't40', label: 'Build Something Fun' }],
  },
]
