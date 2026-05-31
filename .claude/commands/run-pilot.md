# Command: Run Pilot

## Purpose
Start the Expo React Native pilot app.

## When to run
- To test scaffold changes in a real native app
- To demonstrate the scaffold
- To develop new screens or components

## Commands

### Expo Go (fastest — no native build required)
```bash
pnpm dev:pilot
# Opens Expo dev server
# Scan QR code with Expo Go app on iOS or Android device
```

### iOS Simulator
```bash
pnpm ios
# Requires Xcode and iOS Simulator
```

### Android Emulator
```bash
pnpm android
# Requires Android Studio and running AVD
```

### Web browser
```bash
pnpm web
```

## Expected output
```
Starting Metro Bundler
  ›  Metro waiting on exp://...
  ›  Scan the QR code above with Expo Go (Android) or the Camera app (iOS)
```

## Failure interpretation
- `Command 'expo' not found` → `npx expo start` instead, or `pnpm install` first
- `Unable to resolve module` → `pnpm clean && pnpm install && pnpm dev:pilot`
- QR code not working → same WiFi network required for Expo Go

## Next step
The app shows 7 intelligence domain cards. Tap any to navigate to a detail screen.
