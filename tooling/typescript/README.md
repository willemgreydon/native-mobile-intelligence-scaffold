# Tooling: Typescript

TypeScript configuration for all workspaces.

## Base config
`tsconfig.base.json` at repo root provides the base for all workspaces.
Every app and package extends this with their platform-specific settings.

## Per-app extension
Each app extends `tsconfig.base.json`:
- apps/pilot-native: extends expo/tsconfig.base (which includes React Native JSX mode)
- apps/web: extends base with dom lib, Next.js plugin
- packages/*: extends base with noEmit: true
