// Lightweight regex highlighters for tutorial code blocks. They emit the
// `kw` / `ty` / `str` / `cm` span classes styled by `.tut-code`.

const CS_KEYWORDS = [
  'abstract',
  'as',
  'async',
  'await',
  'base',
  'bool',
  'break',
  'byte',
  'case',
  'catch',
  'char',
  'checked',
  'class',
  'closed',
  'const',
  'continue',
  'decimal',
  'default',
  'delegate',
  'do',
  'double',
  'else',
  'enum',
  'event',
  'explicit',
  'extension',
  'extern',
  'false',
  'field',
  'finally',
  'fixed',
  'float',
  'for',
  'foreach',
  'get',
  'goto',
  'if',
  'implicit',
  'in',
  'init',
  'int',
  'interface',
  'internal',
  'is',
  'lock',
  'long',
  'nameof',
  'namespace',
  'new',
  'not',
  'null',
  'object',
  'on',
  'operator',
  'or',
  'out',
  'override',
  'params',
  'partial',
  'private',
  'protected',
  'public',
  'readonly',
  'record',
  'ref',
  'required',
  'return',
  'sealed',
  'set',
  'short',
  'sizeof',
  'stackalloc',
  'static',
  'string',
  'struct',
  'switch',
  'this',
  'throw',
  'true',
  'try',
  'typeof',
  'uint',
  'ulong',
  'unchecked',
  'union',
  'unsafe',
  'ushort',
  'using',
  'value',
  'var',
  'virtual',
  'void',
  'volatile',
  'when',
  'where',
  'while',
  'with',
  'yield',
]

export function escapeHtml(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

/**
 * Highlights C# source. `types` lists the type names (BCL and tutorial domain
 * types) to color as types; keywords are shared across tutorials.
 */
export function highlightCsharp(code: string, types: Array<string>): string {
  const kwPattern = CS_KEYWORDS.join('|')
  const tyPattern = types.join('|')
  const master = new RegExp(
    `(//[^\\n]*)|(\\$)?("(?:\\\\.|[^"\\\\])*")|\\b(${tyPattern})\\b|\\b(${kwPattern})\\b`,
    'g',
  )
  return escapeHtml(code).replace(
    master,
    (match, comment, prefix, quoted, ty, kw) => {
      if (comment) return `<span class="cm">${comment}</span>`
      if (quoted) return `${prefix ?? ''}<span class="str">${quoted}</span>`
      if (ty) return `<span class="ty">${match}</span>`
      if (kw) return `<span class="kw">${match}</span>`
      return match
    },
  )
}

export function highlightJson(code: string): string {
  return escapeHtml(code).replace(
    /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|(\/\/[^\n]*)/g,
    (match, str, colon, lit, comment) => {
      if (comment) return `<span class="cm">${comment}</span>`
      if (lit) return `<span class="kw">${match}</span>`
      if (str) {
        const cls = colon ? 'ty' : 'str'
        return `<span class="${cls}">${str}</span>${colon ?? ''}`
      }
      return match
    },
  )
}

export function highlightXml(code: string): string {
  return escapeHtml(code).replace(
    /(&lt;!--[\s\S]*?--&gt;)|(&lt;\/?[a-zA-Z][\w.-]*)|("[^"]*")/g,
    (match, comment, tag, str) => {
      if (comment) return `<span class="cm">${comment}</span>`
      if (str) return `<span class="str">${str}</span>`
      if (tag) return `<span class="ty">${tag}</span>`
      return match
    },
  )
}

export function highlightBash(code: string): string {
  return escapeHtml(code).replace(
    /(#[^\n]*)/g,
    (m) => `<span class="cm">${m}</span>`,
  )
}

const TS_KEYWORDS = [
  'as',
  'async',
  'await',
  'boolean',
  'break',
  'case',
  'catch',
  'class',
  'const',
  'continue',
  'declare',
  'default',
  'delete',
  'else',
  'export',
  'extends',
  'false',
  'finally',
  'for',
  'from',
  'function',
  'if',
  'import',
  'in',
  'interface',
  'keyof',
  'let',
  'new',
  'null',
  'number',
  'of',
  'return',
  'satisfies',
  'string',
  'switch',
  'throw',
  'true',
  'try',
  'type',
  'typeof',
  'undefined',
  'void',
  'while',
]

/** Highlights TypeScript/TSX source. `types` lists the names to color as types. */
export function highlightTs(code: string, types: Array<string>): string {
  const master = new RegExp(
    `(//[^\\n]*|/\\*[\\s\\S]*?\\*/)|(\`(?:\\\\.|[^\`\\\\])*\`|"(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*')|\\b(${types.join('|')})\\b|\\b(${TS_KEYWORDS.join('|')})\\b`,
    'g',
  )
  return escapeHtml(code).replace(master, (match, comment, str, ty, kw) => {
    if (comment) return `<span class="cm">${comment}</span>`
    if (str) return `<span class="str">${str}</span>`
    if (ty) return `<span class="ty">${match}</span>`
    if (kw) return `<span class="kw">${match}</span>`
    return match
  })
}
