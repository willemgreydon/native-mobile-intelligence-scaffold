# Command: Validate

## Purpose
Verify the scaffold structure is intact — all required files, folders, scripts, and configurations are present.

## When to run
- After any significant change to scaffold structure
- In CI on every push
- Before creating a new project from the scaffold

## Commands
```bash
pnpm validate
```

## Expected output
```
  Required directories
  ✓  apps/
  ✓  packages/
  ✓  docs/
  ✓  scripts/
  ✓  templates/
  ✓  blueprints/
  ✓  checklists/
  ✓  generators/
  ✓  tooling/

  Required docs
  ✓  docs/ios/ios-setup.md
  ✓  docs/android/android-setup.md
  ...

  Pilot app
  ✓  apps/pilot-native/package.json
  ✓  apps/pilot-native/app/_layout.tsx
  ✓  apps/pilot-native/app/index.tsx

  Root scripts
  ✓  script: dev:pilot
  ✓  script: ios
  ...

  Results: 35 passed, 0 failed
  Scaffold is valid and ready to use.
```

## Failure interpretation
Each `✗` line shows exactly which file or script is missing.
Create the missing file or add the missing script to `package.json`.

## Next step
Fix missing items, re-run `pnpm validate`.
