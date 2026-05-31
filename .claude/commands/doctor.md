# Command: Doctor

## Purpose
Check local development environment for required and optional tools.

## When to run
- After setting up a new machine
- When builds start failing unexpectedly
- Before a release cycle

## Commands
```bash
pnpm doctor
```

## Expected output
```
  Runtime
  ✓  Node.js — v24.x.x
  ✓  pnpm — 11.x.x
  ✓  npm — 11.x.x

  iOS toolchain
  ✗  Xcode / xcodebuild — not found    ← warning only, not error
  ✓  xcrun simctl — ...
  ✗  CocoaPods — not found             ← warning only

  Android toolchain
  ✗  Java — not found                  ← warning only
  ✗  adb — not found                   ← warning only
  ✗  Android SDK — not found           ← warning only

  Project structure
  ✓  Root package.json — found
  ✓  Pilot app exists — found
  ✓  docs/ present — found
```

## Failure interpretation
- Exit code 1 → critical scaffold files missing (not just missing platform tools)
- `✗ Xcode` → Xcode not installed; needed for `pnpm ios`
- `✗ adb` → Android SDK not in PATH; needed for `pnpm android`
- `✗ Java` → needed for Android builds

## Next step
See `docs/local-development-setup.md` for tool installation guides.
