import * as React from 'react'
import { cn } from '../cn'

/** Topic id to show; `null` renders every topic. */
export const TopicFilterContext = React.createContext<string | null>(null)

export function Code({ html }: { html: string }) {
  return (
    <pre className="tut-code my-4 overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950 p-4 text-[13px] leading-relaxed">
      <code dangerouslySetInnerHTML={{ __html: html }} />
    </pre>
  )
}

export function Callout({
  variant = 'default',
  children,
}: {
  variant?: 'default' | 'new' | 'warn'
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        'my-4 rounded-r-md border-l-4 bg-muted/50 p-4 text-[0.92rem]',
        variant === 'new' && 'border-l-emerald-500',
        variant === 'warn' && 'border-l-amber-500',
        variant === 'default' && 'border-l-primary',
      )}
    >
      {children}
    </div>
  )
}

export function Deepdive({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-4 rounded-r-md border-l-4 border-l-orange-500 bg-orange-500/10 p-4 text-[0.92rem]">
      {children}
    </div>
  )
}

export function RefTable({
  caption,
  headers,
  rows,
}: {
  caption?: React.ReactNode
  headers: Array<string>
  rows: Array<Array<React.ReactNode>>
}) {
  return (
    <div className="my-4 overflow-x-auto">
      {caption && (
        <div className="mb-1 font-mono text-xs text-muted-foreground">
          {caption}
        </div>
      )}
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th
                key={i}
                className="border border-border bg-muted p-2 text-left font-medium text-foreground"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td
                  key={j}
                  className="border border-border p-2 align-top text-muted-foreground"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function ModuleTitle({ children }: { children: React.ReactNode }) {
  const activeId = React.useContext(TopicFilterContext)
  if (activeId !== null) return null

  return (
    <h3 className="mt-20 mb-2 border-b border-border pb-3 text-base font-semibold text-emerald-600 first:mt-0 dark:text-emerald-400">
      {children}
    </h3>
  )
}

export function Topic({
  id,
  no,
  title,
  children,
}: {
  id: string
  no: string
  title: React.ReactNode
  children: React.ReactNode
}) {
  const activeId = React.useContext(TopicFilterContext)
  if (activeId !== null && activeId !== id) return null

  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="flex items-baseline gap-2 text-2xl font-semibold tracking-tight">
        <span className="font-mono text-sm text-primary">{no}</span>
        {title}
      </h2>
      <div
        className={cn(
          'mt-2 space-y-3 text-[15px] leading-relaxed text-muted-foreground',
          '[&_h4]:mt-6 [&_h4]:mb-1 [&_h4]:text-[0.95rem] [&_h4]:font-semibold [&_h4]:text-emerald-600 dark:[&_h4]:text-emerald-400',
          '[&_strong]:font-semibold [&_strong]:text-foreground',
          '[&_em]:italic',
          '[&_code]:rounded [&_code]:border [&_code]:border-border [&_code]:bg-muted [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.85em] [&_code]:text-emerald-700 dark:[&_code]:text-emerald-400',
          '[&_pre_code]:rounded-none [&_pre_code]:border-0 [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:text-[13px] [&_pre_code]:text-inherit [&_pre_code]:font-normal',
          '[&_ul]:list-disc [&_ul]:pl-5 [&_li]:my-1',
        )}
      >
        {children}
      </div>
    </section>
  )
}

export function Exercise({
  id,
  prompt,
  children,
}: {
  id: string
  prompt: React.ReactNode
  children: React.ReactNode
}) {
  const [revealed, setRevealed] = React.useState(false)

  return (
    <div className="my-6 rounded-lg border border-dashed border-border p-4">
      <div className="text-xs font-semibold text-primary">Try it</div>
      <p className="mt-2 mb-0">{prompt}</p>
      <button
        type="button"
        onClick={() => setRevealed((r) => !r)}
        aria-expanded={revealed}
        aria-controls={id}
        className="mt-2 rounded-md border border-border px-3 py-1.5 text-sm text-emerald-700 transition-colors hover:border-emerald-500 dark:text-emerald-400"
      >
        {revealed ? 'Hide answer' : 'Reveal answer'}
      </button>
      {revealed && (
        <div id={id} className="mt-3">
          {children}
        </div>
      )}
    </div>
  )
}

export type TopicLevel = 'Beginner' | 'Intermediate' | 'Advanced'

/** Difficulty pill plus optional "what's new" badges shown under a topic title. */
export function Tags({
  level,
  badges = [],
}: {
  level: TopicLevel
  badges?: Array<string>
}) {
  return (
    <div className="flex flex-wrap gap-2 pt-1 text-xs font-medium">
      <span className="rounded-md bg-secondary px-2 py-0.5 text-secondary-foreground">
        {level}
      </span>
      {badges.map((badge) => (
        <span
          key={badge}
          className="rounded-md border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 text-emerald-700 dark:text-emerald-400"
        >
          {badge}
        </span>
      ))}
    </div>
  )
}
