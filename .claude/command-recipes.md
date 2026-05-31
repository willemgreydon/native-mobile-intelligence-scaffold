# Command Recipes

Exact commands for every common operation in this scaffold.

---

## Fresh Install

```bash
cd /Users/clausrainer/Desktop/native-mobile-intelligence-scaffold
nvm use                    # Switch to Node 24 (reads .nvmrc)
corepack enable            # Enable pnpm via corepack
pnpm install               # Install all workspace dependencies
pnpm validate              # Verify scaffold structure
pnpm doctor                # Check toolchain
```

---

## Run Pilot App

```bash
# All from repo root:
pnpm dev:pilot             # Start Expo dev server
                           # Opens: http://localhost:8081
                           # Scan QR with Expo Go on device

pnpm ios                   # Run on iOS Simulator (requires Xcode)
pnpm android               # Run on Android Emulator (requires Android Studio)
pnpm web                   # Run in browser
```

---

## Run iOS on Simulator

```bash
pnpm ios
# Selects most recently booted simulator by default
# Or specify: pnpm --filter pilot-native exec expo run:ios --device "iPhone 16 Pro"
```

**List available simulators:**
```bash
xcrun simctl list devices available
```

---

## Run Android on Emulator

```bash
# Start emulator first:
emulator -avd Pixel_8_API_35     # Replace with your AVD name
# or launch from Android Studio → Device Manager

pnpm android
```

**List available AVDs:**
```bash
emulator -list-avds
```

---

## Create New Native Project

```bash
pnpm create:native my-new-app
# Generates: ./my-new-app/ from templates/expo-app/

# Interactive generator:
pnpm scaffold

# After creation:
cd my-new-app
pnpm install
pnpm dev
```

---

## Create Screen

```bash
pnpm create:screen settings
# Creates: apps/pilot-native/app/settings.tsx
```

---

## Create Feature Module

```bash
pnpm create:feature user-profile
# Creates: apps/pilot-native/src/features/user-profile/
```

---

## Validate Scaffold

```bash
pnpm validate              # Full scaffold validation
pnpm doctor                # Toolchain check

# Expected output:
# Results: 35 passed, 0 failed
# Scaffold is valid and ready to use.
```

---

## TypeScript Check

```bash
pnpm typecheck             # All workspaces
pnpm --filter pilot-native typecheck    # Pilot only
pnpm --filter web typecheck             # Web only
```

---

## Lint

```bash
pnpm lint                  # All workspaces
pnpm lint --fix            # Auto-fix (note: doesn't work with turbo; run per-package)
pnpm --filter pilot-native exec eslint . --fix
```

---

## Format

```bash
pnpm format                # Prettier write all
pnpm format:check          # Prettier check (CI)
```

---

## Generate Native Folders (Expo Prebuild)

```bash
cd apps/pilot-native
npx expo prebuild
# Generates: apps/pilot-native/ios/ and apps/pilot-native/android/
# After this, open ios/*.xcworkspace in Xcode
# or open android/ in Android Studio
```

**Clean prebuild:**
```bash
cd apps/pilot-native
npx expo prebuild --clean
```

---

## Cleanup

```bash
pnpm clean                 # Remove build artifacts and caches
# Removes: .next, .expo, .turbo, dist, ios/build, android/build

# Nuclear clean (removes node_modules too — use when changing Expo SDK):
pnpm clean && rm -rf node_modules apps/*/node_modules packages/*/node_modules
pnpm install
```

---

## Summary

```bash
pnpm summary               # Print scaffold overview and commands
```

---

## Check Peer Dependencies

```bash
pnpm peers check           # Check peer dependency issues
pnpm why <package>         # Why is a package installed
pnpm ls <package>          # List versions of a package
```

---

## Git Operations

```bash
# Tag a release:
git tag v1.0.0
git push origin v1.0.0

# Check what changed:
git log --oneline --since="1 week ago"
git diff main HEAD -- apps/pilot-native/
```
