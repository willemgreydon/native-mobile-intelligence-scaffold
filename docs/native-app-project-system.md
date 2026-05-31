# Native App Project System

This document describes the full native mobile intelligence scaffold and how to use it as a base for new iOS and Android projects.

## What this scaffold is

A production-ready, repeatable intelligence layer for native mobile projects:

- **Documentation templates** covering the full lifecycle: setup → build → test → release → observe
- **Runnable pilot app** (Expo Router / React Native) with 8 screens demonstrating the intelligence system
- **Checklists** for iOS/Android release, accessibility, UX, privacy, and store readiness
- **Generators** to create new projects from the template with one command
- **Scripts** for environment verification, project creation, and cleanup

## What this scaffold is not

- It is not a production app — it is a reference and starting point
- It is not a UI component library — use `packages/native-ui` to build one over time
- It does not replace Xcode or Android Studio — native tooling is still required for native builds

## Folder structure

```
apps/
  pilot-native/     Reference Expo React Native app
  web/              Next.js web reference interface
packages/
  native-ui/        Shared UI primitives (stub — populate over time)
  native-config/    Shared env config and constants
  native-telemetry/ Analytics and observability utilities (stub)
  native-quality/   QA helpers and readiness checks (stub)
  native-docs/      Structured doc metadata
docs/               Intelligence documentation (existing + new)
blueprints/         Platform-specific blueprints (organized docs)
checklists/         Release, accessibility, UX, privacy checklists
scripts/            doctor, validate, create-project, clean
generators/         Interactive project creation helpers
templates/          expo-app, feature-module, screen templates
tooling/            Shared ESLint, TypeScript, Prettier configs
```

## Creating a new native project

```bash
pnpm create:native my-new-app
cd my-new-app
pnpm install
pnpm dev
```

This copies `templates/expo-app/`, replaces name placeholders, copies checklists, and creates `.nvmrc`.

## Using just the documentation

Copy the docs/, scripts/, templates/, and checklists/ directories into any native project root. Fill out `docs/shared/00-project-overview.md` first.

## Updating the scaffold

1. Work in `apps/pilot-native` or `apps/web`
2. Extract reusable pieces into `packages/`
3. Update checklists if release or store requirements change
4. Update `templates/expo-app` to stay current with Expo SDK version
