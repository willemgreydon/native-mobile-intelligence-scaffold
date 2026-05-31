# Scaffold Copy/Paste Guide

## Option A: Full monorepo clone

```bash
git clone <this-repo> my-project
cd my-project
pnpm install
pnpm dev:pilot
```

Rename and customise `apps/pilot-native/app.json` with your bundle identifier and app name.

## Option B: Create a new project from template

```bash
# From the scaffold root:
pnpm create:native my-app

# Or interactively:
pnpm scaffold
```

This creates a new directory with the `templates/expo-app` contents, placeholders replaced with your project name.

## Option C: Copy just the documentation into an existing project

Copy these directories into your project root:
```
docs/
scripts/
templates/
checklists/
NATIVE_APP_INTELLIGENCE_MASTER.md
```

Update `docs/shared/00-project-overview.md` to describe your specific project.

## Minimum viable use

The absolute minimum to use this scaffold in a new project:

1. Copy `docs/shared/00-project-overview.md` → fill it out
2. Copy `checklists/ios-release-checklist.md` and `checklists/android-release-checklist.md`
3. Run through each checklist item before releasing

## Updating bundle identifier and package name

In `apps/pilot-native/app.json`:
```json
"ios": { "bundleIdentifier": "com.yourcompany.yourapp" },
"android": { "package": "com.yourcompany.yourapp" }
```

After changing, run `npx expo prebuild --clean` to regenerate native folders.

## Updating app name

In `apps/pilot-native/app.json`:
```json
"name": "Your App Name",
"slug": "your-app-slug"
```
