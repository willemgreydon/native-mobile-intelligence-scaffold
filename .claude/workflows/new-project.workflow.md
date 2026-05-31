# Workflow: New Project

## Trigger
Starting a new native iOS/Android/Expo project using this scaffold.

## Inputs
- App name, slug, bundle ID, Android package
- Target platforms (iOS / Android / Both)
- Expo managed or bare

## Steps

### 1. Generate project
```bash
pnpm create:native <slug>
cd <slug>
```

### 2. Configure identity
```typescript
// Edit app.config.ts:
name: "Real App Name",
slug: "real-app-slug",
ios: { bundleIdentifier: "com.company.appslug" },
android: { package: "com.company.appslug" }
```

### 3. Install and verify
```bash
pnpm install
pnpm doctor         # Check toolchain
pnpm dev            # Verify Expo starts
```

### 4. Fill project docs
```bash
# Required:
docs/shared/00-project-overview.md   # Fill in project purpose
docs/shared/02-permission-privacy-matrix.md  # List initial permissions

# Optional but recommended:
checklists/app-project-kickoff-checklist.md
```

### 5. Replace placeholder assets
- `assets/icon.png` → 1024×1024 real app icon
- `assets/splash.png` → 2048×2048 splash screen
- `assets/adaptive-icon.png` → Android adaptive icon

### 6. Verify in Expo Go
```bash
pnpm dev
# Scan QR with Expo Go
# Verify: app loads, navigation works, no errors
```

## Quality Gates
- [ ] `pnpm typecheck` passes
- [ ] `pnpm lint` passes
- [ ] Expo Go loads without errors
- [ ] `app.config.ts` has real bundle ID (not scaffold placeholder)
- [ ] `00-project-overview.md` is filled out

## Required Outputs
- Running Expo app in development
- `app.config.ts` with real configuration
- `docs/shared/00-project-overview.md` with project description

## Definition of Done
New project runs in Expo Go, has real configuration, and all quality gates pass.

## Rollback Path
Delete the generated folder and start over:
```bash
rm -rf <slug>
pnpm create:native <slug>
```
