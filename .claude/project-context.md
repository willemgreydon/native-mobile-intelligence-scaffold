# Project Context

## Project Purpose

The Native Mobile Intelligence Scaffold is a **reusable base repository** that every future native mobile project inherits from. It is not a client application.

Its purpose is to eliminate the weeks of setup friction at the start of every native project by providing:
- Ready-to-use Expo React Native starter with Expo Router
- Complete documentation for iOS, Android, and hybrid workflows
- Release readiness checklists and runbooks
- AI-agent operating instructions
- Project generator script

## Supported Project Types

| Type | Description |
|---|---|
| Expo Managed | Cross-platform iOS/Android app using Expo SDK |
| Expo Bare | Cross-platform with custom native code (after `expo prebuild`) |
| React Native CLI | Full native control, no Expo |
| iOS Only | Swift/SwiftUI using Xcode, using this scaffold's docs |
| Android Only | Kotlin using Android Studio, using this scaffold's docs |
| Hybrid | Expo app with progressive native adoption |

## Target Users

- Claus (primary) — building native app projects for clients and personal use
- Future team members — inheriting native mobile work
- AI agents — operating in this repository to build, debug, and ship

## Technology Assumptions

| Layer | Technology | Version | Reason |
|---|---|---|---|
| Native framework | Expo + React Native | SDK 56, RN 0.85 | Best DX, Expo Go for rapid dev |
| Language | TypeScript | 5.7+ | Strict mode, required |
| Navigation | Expo Router | 56.x | File-based, works with deep links |
| State | React hooks only | — | Avoid overengineering for scaffold |
| Package manager | pnpm | 11+ | Workspaces, speed, disk efficiency |
| Monorepo | Turbo | 2.x | Caching, multi-workspace builds |
| Web interface | Next.js 15 | App Router | Reference interface for scaffold |
| Node | 24 | LTS | Current LTS, .nvmrc pins it |

## Reuse Strategy

**Clone + customize:**
```bash
git clone <scaffold> my-new-project
cd my-new-project
# Edit app.config.ts with real bundle ID and app name
# Edit docs/shared/00-project-overview.md
pnpm install && pnpm dev
```

**Generate from template:**
```bash
pnpm create:native my-new-project
# Stamped from templates/expo-app/ with placeholder replacement
```

**Copy docs only:**
```bash
cp -r docs/ checklists/ /path/to/existing-project/
```

## Long-term Vision

1. The scaffold becomes the single source of truth for native mobile best practices
2. Every client project starts from this scaffold
3. Improvements discovered in client projects flow back to the scaffold
4. The pilot app demonstrates every pattern defined in the docs
5. AI agents use this scaffold to autonomously build, audit, and ship native apps
