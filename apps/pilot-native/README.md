# Pilot Native App

Expo Router + React Native reference app demonstrating the Native Mobile Intelligence Scaffold.

## Run

```bash
# From repo root:
pnpm dev:pilot       # Start Expo dev server (Expo Go or simulator)
pnpm ios             # Run on iOS Simulator (requires Xcode)
pnpm android         # Run on Android Emulator (requires Android Studio)

# Or from this directory:
pnpm dev
pnpm ios
pnpm android
```

## Expo Go (quickest start)

1. Install Expo Go on your physical device
2. Run `pnpm dev:pilot` from repo root
3. Scan the QR code shown in the terminal

## Screens

| Route | Screen |
|---|---|
| `/` | Home — Intelligence Overview |
| `/ios` | iOS Readiness |
| `/android` | Android Readiness |
| `/ux` | UX & Interaction Standards |
| `/release` | Release Operations |
| `/observability` | Observability |
| `/diagnostics` | Device Diagnostics |
| `/docs` | Documentation Hub |

## Architecture

```
app/              Expo Router screens (file-based routing)
src/
  theme/          tokens.ts + theme.ts (design system)
  components/     AppShell, MetricCard, ReadinessCard, SectionHeader, StatusPill
  features/       readiness, diagnostics, docs (data + business logic)
  system/         platform.ts, routes.ts (utilities)
assets/           App icons and splash screen placeholders
```

## Native builds

To build for iOS/Android native (not Expo Go):

```bash
pnpm ios     # Runs expo run:ios — requires Xcode on macOS
pnpm android # Runs expo run:android — requires Android Studio
```

Generating native folders (`ios/` and `android/`) for direct Xcode / Android Studio access:

```bash
npx expo prebuild
# Then open ios/ in Xcode or android/ in Android Studio
```
