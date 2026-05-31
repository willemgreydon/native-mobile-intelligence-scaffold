# Known Risks

Known risks, workarounds, and limitations in this scaffold.

---

## RISK-001: Expo SDK Version Drift

**Risk:** Expo packages must all be the same SDK version. Adding packages without `npx expo install` can create version mismatches.
**Severity:** High
**Mitigation:** Always use `npx expo install <package>` instead of `pnpm add` for Expo packages.
**Detection:** `pnpm typecheck` fails with Expo type errors.
**Fix:** `cd apps/pilot-native && npx expo install --fix`

---

## RISK-002: pnpm 11 Breaking Changes

**Risk:** pnpm 11 removed several features that existed in pnpm 9/10 (e.g., `pnpm` field in `package.json`, `only-built-dependencies`).
**Severity:** Medium
**Mitigation:** `allowBuilds` now lives in `pnpm-workspace.yaml`. Document any pnpm upgrade changes in this file.
**Detection:** `pnpm install` warns about ignored keys.
**Fix:** Move config to `pnpm-workspace.yaml` per the pnpm 11 migration guide.

---

## RISK-003: react-native Version 18.3.2 Doesn't Exist

**Risk:** Expo 52 docs referenced `react@18.3.2` which doesn't exist on npm (last React 18 was `18.3.1`).
**Severity:** Medium
**Mitigation:** Scaffold now uses React 19 with Expo 56, which is the supported pairing.
**Detection:** `pnpm install` fails with "No matching version found".
**Fix:** Use `react: "^19.0.0"` with Expo 56.

---

## RISK-004: Expo Go Compatibility Breaks with Native Modules

**Risk:** Adding any native module that is not in the Expo SDK breaks Expo Go compatibility.
**Severity:** Medium
**Mitigation:** Document every native module addition. Use Expo SDK modules when possible.
**Detection:** Expo Go shows "This app cannot be run in Expo Go".
**Fix:** Use Expo Dev Client (custom build) for apps with native modules.

---

## RISK-005: iOS Privacy Manifest Required

**Risk:** Apple requires `PrivacyInfo.xcprivacy` for all App Store submissions. Missing it causes review rejection.
**Severity:** High
**Mitigation:** `PrivacyInfo.xcprivacy` template in `templates/ios/`. Add to every app before first submission.
**Detection:** App Store review rejection with "Missing required privacy manifest".
**Fix:** Create `ios/PilotNative/PrivacyInfo.xcprivacy` with correct declarations.

---

## RISK-006: Android targetSdkVersion Requirement Changes

**Risk:** Google Play increments the minimum required `targetSdkVersion` each year.
**Severity:** Medium
**Mitigation:** Check Play Store requirements annually. Currently: 34+ required.
**Detection:** Play Store upload rejection with "targetSdkVersion too low".
**Fix:** Increment `targetSdkVersion` in `build.gradle` and test.

---

## RISK-007: Turbo Cache Stale Results

**Risk:** Turbo can serve cached results even when files have changed, if the cache hash is stale.
**Severity:** Low
**Mitigation:** Run `pnpm exec turbo run typecheck --force` to bypass cache when debugging.
**Detection:** TypeScript error appears but `pnpm typecheck` reports "Cached".
**Fix:** `rm -rf .turbo && pnpm typecheck`

---

## RISK-008: Placeholder PNG Assets

**Risk:** `apps/pilot-native/assets/` contains 1×1 pixel placeholder PNGs. These will cause App Store/Play Store rejection.
**Severity:** High (for release only, not development)
**Mitigation:** Must replace before any store submission: 1024×1024 icon, 2048×2048 splash.
**Detection:** Xcode / Play Store asset validation errors.
**Fix:** Replace assets with proper dimensions per store requirements.
