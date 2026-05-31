# Future Roadmap

Planned improvements for the Native Mobile Intelligence Scaffold.

---

## Near-term (Next 1-3 months)

### 1. Real App Icons
Replace 1×1 placeholder PNGs in `apps/pilot-native/assets/` with proper scaffold-branded icons.
- Tool: Figma or AI generation
- Required sizes: 1024×1024 (icon), 2048×2048 (splash), 1024×1024 (adaptive)

### 2. Authentication Template
Add an auth feature template to `templates/`:
- Login screen with form validation
- Secure token storage (Keychain/Keystore pattern)
- Auth context with `useAuth()` hook

### 3. API Integration Pattern
Add a standard pattern for API calls:
- `src/services/` directory structure
- Loading/error/empty state pattern
- Retry logic with exponential backoff
- Type-safe response handling

### 4. Expo EAS Build Integration
Document and configure EAS Build for CI native builds:
- `eas.json` template
- Build profiles: development, preview, production
- EAS Submit integration for App Store/Play Store

---

## Medium-term (3-6 months)

### 5. Grow packages/native-ui
Extract reusable components from pilot app into `packages/native-ui/`:
- Button, Input, Card, Badge components
- Proper TypeScript exports
- Usage documentation

### 6. Internationalization (i18n) Template
Add i18n support template:
- `react-native-i18n` or `i18next` setup
- RTL support baseline
- Language detection

### 7. Offline Support Pattern
Document and template offline support:
- MMKV or AsyncStorage caching
- Optimistic updates
- Sync on reconnect

### 8. Testing Infrastructure
Add baseline test setup to `templates/expo-app/`:
- Jest configuration for React Native
- `@testing-library/react-native` setup
- Example tests for utility functions

---

## Long-term (6+ months)

### 9. VS Code Extension
Build a VS Code extension that:
- Shows scaffold commands in the sidebar
- Validates scaffold structure on open
- Provides quick create-screen / create-feature commands

### 10. Web Generator Interface
Build a web UI (in `apps/web/`) that generates scaffold configurations:
- Input: app name, bundle ID, platforms
- Output: downloadable scaffold zip

### 11. CI/CD Templates
Provide GitHub Actions templates for:
- EAS Build on PR
- Automatic TestFlight upload on main merge
- Play Store internal track upload on main merge

### 12. Multi-platform Design Tokens
Expand the token system to support:
- Light/dark mode switching
- Platform-specific tokens (iOS vs Android visual differences)
- Dynamic Type integration via token scale
