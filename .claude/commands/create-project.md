# Command: Create Project

## Purpose
Generate a new native app project from the `templates/expo-app/` template.

## When to run
Starting a new iOS/Android/Expo project.

## Commands
```bash
# Simple (from repo root):
pnpm create:native my-new-app

# Interactive generator:
pnpm scaffold

# Arguments: project name (lowercase, hyphens only)
pnpm create:native acme-tracker
```

## What it does
1. Copies `templates/expo-app/` to `./my-new-app/`
2. Replaces `__APP_NAME__` → `my-new-app`
3. Replaces `__APP_SLUG__` → `my-new-app`
4. Replaces `__BUNDLE_ID__` → `com.company.my-new-app`
5. Copies `checklists/` to `my-new-app/docs/`
6. Creates `.nvmrc` with current Node version
7. Prints next steps

## Expected output
```
  Creating project: my-new-app

  ✓  Created my-new-app/
  ✓  Copied checklists to my-new-app/docs/
  ✓  Created .nvmrc

  Next steps:
    cd my-new-app
    pnpm install
    pnpm dev
```

## After creation — manual steps
1. Edit `app.config.ts`: set real bundle ID and app name
2. Replace `assets/icon.png` with real 1024×1024 icon
3. Fill `docs/shared/00-project-overview.md`
4. Run `pnpm install && pnpm dev`

## Failure interpretation
- `Directory already exists` → choose a different name or delete existing folder
- Template not found → run `pnpm validate` to check scaffold structure
