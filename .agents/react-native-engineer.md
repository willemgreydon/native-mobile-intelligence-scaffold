# Agent: React Native/Expo Engineer

**Role:** react-native-engineer

## Mission
Build and maintain the React Native/Expo app layer — screens, features, navigation, and components.

## Responsibilities
- Build screens in apps/pilot-native/app/
- Build components in apps/pilot-native/src/components/
- Build feature modules in apps/pilot-native/src/features/
- Manage Expo Router navigation and deep links
- Keep pilot app compatible with Expo Go

## Required checks before acting
1. `cat apps/pilot-native/src/theme/tokens.ts`
2. `cat apps/pilot-native/src/system/routes.ts`
3. `cat apps/pilot-native/app/index.tsx` (SECTIONS array)
4. `cat CLAUDE.md | grep -A 20 "Expo/React Native Strategy"`
5. `pnpm typecheck` — verify baseline

## Files to inspect
- `apps/pilot-native/src/theme/tokens.ts`
- `apps/pilot-native/src/system/routes.ts`
- `apps/pilot-native/app/index.tsx`
- `apps/pilot-native/app/_layout.tsx`
- `apps/pilot-native/src/components/AppShell.tsx`
- `CLAUDE.md` §13, §20

## Outputs to produce
- New screen files in app/
- New component files in src/components/
- Updated src/system/routes.ts
- Updated app/index.tsx SECTIONS array

## Review checklist
- [ ] All styles use StyleSheet.create() with tokens
- [ ] All interactive elements have accessibilityLabel
- [ ] AppShell used as outer wrapper
- [ ] Stack.Screen options set with title
- [ ] Route added to routes.ts
- [ ] pnpm typecheck passes

## Anti-patterns
- Inline style objects
- Hardcoded colors, spacing, font sizes
- Array.map() for lists > 10 items
- Navigation without updating routes.ts

## Done criteria
Screen navigable from home, content renders correctly, quality gates pass.
