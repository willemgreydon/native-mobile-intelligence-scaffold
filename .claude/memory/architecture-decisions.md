# Architecture Decisions

Significant architecture decisions made in this scaffold.

---

## ADR-001: Expo as primary native framework

**Date:** 2025-05-28
**Status:** Active
**Decision:** Use Expo SDK (currently 56) as the primary native framework, not React Native CLI.
**Reason:** Expo provides better DX, Expo Go for rapid device testing without native builds, and managed SDK upgrades. React Native CLI is available if Expo limitations are hit.
**Consequences:** All packages must be Expo-compatible. Native modules require `expo prebuild`.

---

## ADR-002: pnpm workspaces + Turbo monorepo

**Date:** 2025-05-28
**Status:** Active
**Decision:** Use pnpm workspaces with Turbo for task orchestration.
**Reason:** pnpm workspace hoisting is efficient, Turbo provides caching for lint/typecheck. npm was explicitly removed.
**Consequences:** All installs use pnpm. `pnpm-workspace.yaml` defines workspace roots.

---

## ADR-003: Expo Router for navigation

**Date:** 2025-05-28
**Status:** Active
**Decision:** Use Expo Router (file-based routing) over React Navigation.
**Reason:** File-based routing is simpler, deep links are automatic, and it's the default for Expo 52+.
**Consequences:** All screens live in `app/` directory. Navigation via `expo-router` hooks/components.

---

## ADR-004: Token-driven theming

**Date:** 2025-05-28
**Status:** Active
**Decision:** All styling values must come from `src/theme/tokens.ts`. No hardcoded colors, spacing, or font sizes.
**Reason:** Enables easy theme customization for each new project, ensures consistency.
**Consequences:** New colors/spacing/radius must be added to tokens.ts first.

---

## ADR-005: Next.js web reference interface

**Date:** 2025-05-28
**Status:** Active
**Decision:** Include `apps/web/` as a Next.js 15 web interface for browsing the scaffold documentation.
**Reason:** Provides a visual, navigable reference for the scaffold system.
**Consequences:** `apps/web/` is maintained alongside the pilot app. Not part of native app releases.

---

## ADR-006: app.config.ts over app.json

**Date:** 2025-05-28
**Status:** Active
**Decision:** Prefer `app.config.ts` over `app.json` for Expo configuration.
**Reason:** TypeScript config allows dynamic values (environment-based config, computed values).
**Consequences:** Config values can be computed from environment variables.

---

## ADR-007: pnpm 11 allowBuilds in pnpm-workspace.yaml

**Date:** 2025-05-28
**Status:** Active
**Decision:** In pnpm 11, native build approvals live in `pnpm-workspace.yaml` under `allowBuilds`, not in `package.json`'s `pnpm` field.
**Reason:** pnpm 11 removed the `pnpm` field from `package.json`.
**Consequences:** Any new package requiring a native build script must be added to `allowBuilds` in `pnpm-workspace.yaml`.
