# Command: Cleanup

## Purpose
Remove build artifacts, caches, and generated files.

## When to run
- Before a fresh install after dependency changes
- When Metro bundler shows stale module errors
- Before switching Expo SDK version

## Commands
```bash
# Standard cleanup (preserves node_modules and pnpm-lock.yaml)
pnpm clean

# What it removes:
# - apps/web/.next
# - apps/pilot-native/.expo
# - apps/pilot-native/dist
# - .turbo
# - apps/pilot-native/ios/build
# - apps/pilot-native/android/build

# Nuclear cleanup (full reinstall — use when changing Expo SDK)
pnpm clean
rm -rf node_modules apps/*/node_modules packages/*/node_modules
pnpm install
pnpm dev:pilot
```

## Expected output
```
  Cleaning build artifacts...
  ✓  Removed apps/web/.next
  ✓  Removed apps/pilot-native/.expo
  Done — 2 targets removed.
```

## Failure interpretation
- Permission denied → use `sudo rm -rf` for problematic folders
- pnpm install fails after clean → check Node version (`nvm use`)

## Do NOT remove
- `pnpm-lock.yaml` — only remove if explicitly troubleshooting lockfile corruption
- `docs/`, `checklists/`, `templates/` — these are scaffold content, not build artifacts
