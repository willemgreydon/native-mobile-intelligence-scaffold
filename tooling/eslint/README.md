# Tooling: Eslint

ESLint configuration across all workspaces.

## Root config
`eslint.config.mjs` at root ignores node_modules, .next, .expo, dist.

## Per-app configs
Each app/package has its own eslint.config.mjs:
- apps/pilot-native: minimal flat config (TypeScript parsing via @typescript-eslint/parser)
- apps/web: next/core-web-vitals + next/typescript
- packages/*: TypeScript parsing only

## TypeScript parser
`@typescript-eslint/parser` installed at root and used by all packages.
