# Native App Rules

Platform-specific rules for iOS, Android, Expo, and React Native development in this scaffold.

---

## iOS Rules

### Xcode Project
- Use Xcode 16+ for all iOS builds
- Always open `.xcworkspace` (not `.xcodeproj`) when CocoaPods are used
- Run `pod install` after adding any native iOS dependency
- Keep deployment target at iOS 16.0+ (widely supported, modern APIs)

### Signing
- Development: Automatic signing with your personal team
- Distribution: Manual signing with App Store Distribution certificate
- Never use a wildcard provisioning profile for production
- Store certificates in Keychain, never in the repo

### Info.plist / Entitlements
- Add `NSUsageDescription` for every permission before using it
- Description must explain WHY the app needs the permission (not just WHAT it does)
- Add capabilities in Xcode before adding to entitlements
- Keep entitlements minimal — only what the app actually uses

### Privacy (PrivacyInfo.xcprivacy)
- Required for every App Store submission since 2024
- Declare all used privacy-relevant APIs under `NSPrivacyAccessedAPITypes`
- See https://developer.apple.com/documentation/bundleresources/privacy_manifest_files

### App Store
- Icon: 1024×1024 PNG, no alpha channel
- Screenshots: required for 6.9in (iPhone 16 Pro Max) and 6.5in (iPhone 11 Pro Max)
- Version format: `MAJOR.MINOR.PATCH` (e.g., `1.2.3`)
- Build number: increment for every TestFlight upload

---

## Android Rules

### Gradle / Build
- Use Kotlin DSL (`build.gradle.kts`) for new projects
- `compileSdkVersion` = current year's API level (34 as of 2024)
- `targetSdkVersion` = Google Play minimum requirement (34+ as of 2024)
- `minSdkVersion` = 24 minimum (Android 7.0, covers 99% of users)

### Signing
- Release keystore: generate with `keytool`, store in secure location outside repo
- `local.properties` contains keystore path and passwords — already in `.gitignore`
- Use `storeFile`, `storePassword`, `keyAlias`, `keyPassword` in signing config
- Never use debug keystore for production builds

### Permissions
- Follow principle of least privilege
- Use runtime permissions (not just manifest declarations) for dangerous permissions
- Group permission requests logically — don't ask for unrelated permissions together
- `POST_NOTIFICATIONS` requires runtime permission on Android 13+

### Adaptive Icon
- `ic_launcher_foreground.png`: 108×108dp in a 72dp safe zone
- `ic_launcher_background.png` or color: contrasts with foreground
- Generate all densities: mdpi, hdpi, xhdpi, xxhdpi, xxxhdpi

### Play Store
- Always upload AAB (not APK) to Play Store
- Use staged rollout: 10% → 25% → 50% → 100%
- Monitor Android Vitals after each rollout expansion

---

## Expo Rules

### Managed vs Bare
- Start in Managed workflow (no `ios/` or `android/` folders)
- Use `expo prebuild` only when you need a native module not in the Expo SDK
- Document the reason for prebuild in `docs/shared/00-project-overview.md`
- After prebuild: treat `ios/` and `android/` as native folders (apply iOS and Android rules)

### app.config.ts vs app.json
- Prefer `app.config.ts` over `app.json` for dynamic configuration
- Use environment variables for values that differ per environment
- Never put secrets in `app.config.ts`

### Expo SDK upgrades
- Check expo.dev/changelog before upgrading
- Upgrade all `expo-*` packages together (they version together)
- Test in Expo Go after upgrade before upgrading native builds

### Expo Go compatibility
- Keep the pilot app compatible with Expo Go where possible
- Custom dev client only when native modules require it
- Document any screens or features that require custom dev client

---

## React Native Rules

### Styling
- Always use `StyleSheet.create()` — never inline style objects
  ```tsx
  // ✅ Correct
  const styles = StyleSheet.create({ card: { padding: 16 } });
  // ❌ Wrong (new object every render)
  <View style={{ padding: 16 }} />
  ```
- Always use `tokens.spacing.*`, `tokens.colors.*` — never literal values

### Lists
- Use `FlatList` for >10 items — never `Array.map()`
- Provide `keyExtractor` returning stable string keys
- Provide `getItemLayout` for fixed-height items
- Use `initialNumToRender={10}` and `windowSize={5}` for long lists

### Safe Area
- Wrap every screen with `<SafeAreaView>` or use `useSafeAreaInsets()`
- Never hardcode inset values for notch/punch hole/home indicator
- Test on devices with notch (iPhone), Dynamic Island, and punch-hole camera (Android)

### Navigation (Expo Router)
- Screens go in `app/` directory following Expo Router file conventions
- `app/_layout.tsx` is the root layout — configure Stack/Tab/Drawer here
- Deep links are automatic from file names — document them in `src/system/routes.ts`
- Never use `useNavigation()` directly — prefer `router.push()` from `expo-router`

### App Lifecycle
- Handle `AppState` changes (background/foreground) for auth, timers, and network
- Handle `NetInfo` for offline/degraded state on screens with API calls
- Handle `Keyboard` events for forms

### Offline/Degraded State
- Every screen that makes API calls must have:
  - Loading state
  - Error state with retry action
  - Empty state
- Never crash on network unavailability

### Native Module Caution
- Before adding a native module, check if an Expo SDK module exists
- If adding a CommunityPackage, check: last publish date, open issues, active maintainers
- Native modules require `expo prebuild` and break Expo Go compatibility
- Document every native module addition in `.claude/memory/architecture-decisions.md`
