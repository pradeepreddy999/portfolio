---
name: format-lint
description: Format files with Prettier and fix ESLint problems, including ones `eslint --fix` can't fix automatically. Use when the user runs /format-lint or asks to format and lint their files.
argument-hint: '[files or folders, default: whole project]'
disable-model-invocation: true
allowed-tools: Bash(pnpm exec prettier *), Bash(pnpm exec eslint *), Bash(pnpm typecheck *), Bash(pnpm typecheck), Bash(git diff *), Bash(git status *), Read, Edit, Glob, Grep
---

# Format and lint

Target: `$ARGUMENTS`. If it is empty, the target is the whole project (`.`).

Prettier settings come from `prettier.config.js`; ESLint settings from `eslint.config.js` (TanStack config). Don't change either config file, and don't add `eslint-disable` comments or turn rules off to make errors go away, unless the user asks for it.

## Steps

1. **Format:** `pnpm exec prettier --write <target>`
2. **Auto-fix lint:** `pnpm exec eslint --fix <target>`
3. **Fix the rest by hand:** run `pnpm exec eslint <target>` again. For each remaining error or warning, read the code and fix the cause with Edit. Keep behaviour the same: a lint fix must not change what the code does. If a fix would change behaviour, or the rule looks wrong for that spot, leave it and list it in the report with the reason.
4. **Re-format** the files you edited by hand: `pnpm exec prettier --write <those files>`
5. **Verify:**
   - `pnpm exec prettier --check <target>` must pass.
   - `pnpm exec eslint <target>` must report no problems (besides any you listed as left alone).
   - `pnpm typecheck` must still pass, so the fixes didn't break types.
     If something fails, go back to step 3.

## Report

Keep it short:

- Files changed (`git diff --stat`), split into "formatting only" and "lint fixes".
- For hand fixes: the rule and a one-line description of each change.
- Anything left unfixed, and why.
- The final result of the three checks.

Don't commit. Leave that to the user.
