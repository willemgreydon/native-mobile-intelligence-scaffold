# Quality Gates

All gates must pass before merging to main or releasing.

---

## 1. Install Gate

**Command:** `pnpm install`
**Passes when:** Exit code 0, no unresolved peer dependencies

**Fails if:**
- Missing package.json in any workspace
- Incompatible peer dependencies
- Network issues (retry once)

**Fix:**
```bash
pnpm install --no-frozen-lockfile   # Resolve new deps
pnpm why <package>                   # Diagnose peer dep conflicts
```

---

## 2. Scaffold Validation Gate

**Command:** `pnpm validate`
**Passes when:** Exit code 0, "35 passed, 0 failed"

**Checks:**
- Required directories exist (apps, packages, docs, scripts, etc.)
- Required docs exist (ios-setup, android-setup, etc.)
- Pilot app present and configured
- All root scripts defined
- Checklists present

**Fails if:**
- Any required file is missing
- Any required script is undefined in root package.json

**Fix:** Create the missing file or script as documented in CLAUDE.md.

---

## 3. TypeScript Gate

**Command:** `pnpm typecheck`
**Passes when:** Exit code 0 across all 7 workspaces

**Checks:** TypeScript strict mode compilation across:
- `apps/pilot-native`
- `apps/web`
- `packages/native-config`
- `packages/native-docs`
- `packages/native-quality`
- `packages/native-telemetry`
- `packages/native-ui`

**Fails if:**
- Any `any` type not explicitly suppressed with `// eslint-disable`
- Missing type declarations
- Incompatible type assignments

**Fix:**
```bash
pnpm --filter pilot-native typecheck     # Isolate failure
tsc --noEmit --listFiles                 # See what's being checked
```

---

## 4. Lint Gate

**Command:** `pnpm lint`
**Passes when:** Exit code 0 across all 7 workspaces

**Checks:** ESLint across all TypeScript source files

**Fails if:**
- ESLint rule violation
- TypeScript syntax error in ESLint parsing

**Fix:**
```bash
pnpm --filter pilot-native lint --fix    # Auto-fix where possible
pnpm --filter web lint                   # Isolate web errors
```

---

## 5. Doctor Gate

**Command:** `pnpm doctor`
**Passes when:** Exit code 0 (project files found)

**Note:** Doctor warns about missing platform tools (Xcode, adb, Java) but does NOT fail.
It only fails if critical scaffold files are broken.

**Required for native builds:**
- Xcode: `pnpm ios`
- Android Studio + adb + Java: `pnpm android`
- Expo CLI: optional (npx works without global install)

---

## 6. Accessibility Gate

**Run before every release.**
**Checklist:** `checklists/accessibility-checklist.md`

**Required checks:**
- VoiceOver navigates all screens without getting stuck
- TalkBack navigates all screens without getting stuck
- All interactive elements have `accessibilityLabel`
- All touch targets ≥44×44pt / 48×48dp
- Contrast ratios ≥4.5:1 for body text

**Automated partial check:**
```bash
# Search for missing accessibilityLabel on Pressable components
grep -r "Pressable" apps/pilot-native/app --include="*.tsx" | grep -v "accessibilityLabel"
```

---

## 7. Release Readiness Gate

**Run before any TestFlight/Play Store submission.**

**iOS:** Complete all items in `checklists/ios-release-checklist.md`
**Android:** Complete all items in `checklists/android-release-checklist.md`
**Both:** Complete `checklists/privacy-security-checklist.md`

No release without completed checklists.

---

## 8. Docs Completeness Gate

**Run when docs are changed.**
**Command:** `pnpm validate` (checks doc file existence)

**Manual check:**
- Every new feature has a corresponding docs update
- Every new checklist item has "Evidence required" and "Done criteria"
- No doc contains "TODO: fill this in" or empty sections

---

## CI Gates (GitHub Actions)

**On every push to main:**
- `.github/workflows/validate.yml` runs:
  - `pnpm install`
  - `pnpm validate`
  - `pnpm typecheck`
  - `pnpm lint`

**On every PR:**
- Same as above

**On docs changes:**
- `.github/workflows/docs-quality.yml` runs:
  - `pnpm validate` (checks doc file presence)
