# Expo Pilot Workflow

The pilot app (`apps/pilot-native`) uses Expo SDK 52 with Expo Router 4.

## Quick start with Expo Go

1. Install Expo Go on your device (iOS App Store or Android Play Store)
2. `pnpm dev:pilot` from the repository root
3. Scan the QR code shown in the terminal
4. The app opens in Expo Go

## Running on simulator

### iOS Simulator
```bash
pnpm ios
# or from apps/pilot-native:
pnpm dev  # then press 'i'
```
Requires: Xcode installed on macOS.

### Android Emulator
```bash
pnpm android
# or from apps/pilot-native:
pnpm dev  # then press 'a'
```
Requires: Android Studio with at least one AVD configured.

## Running native builds (expo prebuild)

To generate the native `ios/` and `android/` folders:

```bash
cd apps/pilot-native
npx expo prebuild
```

Then open in Xcode or Android Studio directly.

## Project structure

```
app/            Expo Router screens (file-based routing)
  _layout.tsx   Root layout — StatusBar, SafeAreaProvider, Stack navigator
  index.tsx     Home screen
  ios.tsx       iOS readiness screen
  android.tsx   Android readiness screen
  ux.tsx        UX standards screen
  release.tsx   Release operations screen
  observability.tsx  Observability screen
  diagnostics.tsx    Device diagnostics screen
  docs.tsx      Documentation hub screen
src/
  theme/        tokens.ts (design tokens), theme.ts (composed styles)
  components/   AppShell, MetricCard, ReadinessCard, SectionHeader, StatusPill
  features/     readiness.data.ts, deviceDiagnostics.ts, docs.data.ts
  system/       platform.ts, routes.ts
assets/         icon.png, splash.png, adaptive-icon.png, favicon.png (replace with real assets)
```

## Design system

All styling is token-driven via `src/theme/tokens.ts`. No hardcoded colors or spacing anywhere in screens or components.

## Replacing placeholder assets

The `assets/` directory contains 1×1 pixel placeholder PNGs. Replace with:
- `icon.png`: 1024×1024 app icon
- `splash.png`: 2048×2048 splash screen
- `adaptive-icon.png`: 1024×1024 Android adaptive icon foreground
- `favicon.png`: 48×48 web favicon

## Adding a new screen

1. Create `apps/pilot-native/app/new-screen.tsx`
2. Add a link in `app/index.tsx` SECTIONS array
3. Add the route to `src/system/routes.ts`
