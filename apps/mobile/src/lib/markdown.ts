/** Removes shared indentation, which Markdown would read as a code block. */
export function dedent(text: string) {
  const lines = text
    .replace(/^\s*\n/, '')
    .trimEnd()
    .split('\n')
  const indents = lines
    .filter((line) => line.trim())
    .map((line) => line.length - line.trimStart().length)
  const shared = indents.length ? Math.min(...indents) : 0
  return lines.map((line) => line.slice(shared)).join('\n')
}
