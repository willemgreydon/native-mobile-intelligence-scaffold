# Blueprint: Expo

Expo Managed and Bare workflow reference.

## Managed workflow
- No ios/ or android/ folders
- Use Expo Go for development
- Supported packages: all Expo SDK modules

## Bare workflow (after expo prebuild)
- Generated ios/ and android/ folders
- Use Xcode and Android Studio for builds
- Command: npx expo prebuild --clean

## SDK upgrades
1. Check expo.dev/changelog
2. npx expo install --fix
3. Test in Expo Go
4. Test on physical device

## Key files
- apps/pilot-native/app.config.ts — Expo config
- apps/pilot-native/babel.config.js — Babel preset
- apps/pilot-native/metro.config.js — Metro bundler
