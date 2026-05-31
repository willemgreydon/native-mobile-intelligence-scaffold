# Blueprint: React native

React Native architecture reference.

## File-based routing (Expo Router)
- app/ — Expo Router screens
- app/_layout.tsx — root layout
- app/index.tsx — home screen

## Component system
- src/components/ — shared components
- src/theme/tokens.ts — design tokens
- All styling via StyleSheet.create()

## Feature modules
- src/features/{name}/ — feature data and types
- src/system/ — platform utilities and routes

## Performance
- FlatList for all lists > 10 items
- StyleSheet.create() — no inline objects
- keyExtractor returning stable string keys
