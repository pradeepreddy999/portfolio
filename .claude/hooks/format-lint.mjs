// PostToolUse hook: after Claude writes or edits a file, fix it with ESLint and
// Prettier. Lint errors that can't be fixed automatically go back to Claude to fix.
import { spawnSync } from 'node:child_process'
import path from 'node:path'

const LINT_EXT = /\.(?:[cm]?[jt]sx?)$/i
const FORMAT_EXT = /\.(?:[cm]?[jt]sx?|css|json|md|mdx|html|ya?ml)$/i
const SKIP_DIR =
  /[\\/](?:node_modules|dist|\.output|\.tanstack|\.nitro|\.expo|android|ios)[\\/]/
const SKIP_FILE = /(?:routeTree\.gen\.ts|expo-env\.d\.ts|pnpm-lock\.yaml)$/

let input = ''
for await (const chunk of process.stdin) input += chunk
const payload = JSON.parse(input || '{}')
const file = payload.tool_input?.file_path ?? payload.tool_response?.filePath
if (!file) process.exit(0)

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd()
const abs = path.resolve(root, file)
const rel = path.relative(root, abs)
if (rel.startsWith('..') || path.isAbsolute(rel)) process.exit(0) // outside project
if (!FORMAT_EXT.test(abs) || SKIP_DIR.test(abs) || SKIP_FILE.test(abs))
  process.exit(0)

// One command string run through the shell (works with pnpm's .cmd shim on Windows).
const run = (args) =>
  spawnSync(['pnpm', 'exec', ...args].join(' '), {
    cwd: root,
    encoding: 'utf8',
    shell: true,
  })
const q = (p) => `"${p.replace(/"/g, '\\"')}"`

let lintOut = ''
if (LINT_EXT.test(abs)) {
  run(['eslint', '--fix', '--no-warn-ignored', q(rel)])
}
run(['prettier', '--write', '--ignore-unknown', '--log-level', 'warn', q(rel)])
if (LINT_EXT.test(abs)) {
  const res = run([
    'eslint',
    '--no-warn-ignored',
    '--max-warnings',
    '0',
    q(rel),
  ])
  if (res.status !== 0) lintOut = (res.stdout + res.stderr).trim()
}

if (lintOut) {
  console.log(
    JSON.stringify({
      decision: 'block',
      reason: `Auto-format ran on ${rel}, but ESLint still reports errors or warnings it couldn't fix automatically. Fix them without changing behaviour, and don't add eslint-disable comments:\n\n${lintOut}`,
    }),
  )
}
