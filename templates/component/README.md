# Template: Component

Use this template when creating a new reusable UI component.

## File naming
- Component files: `PascalCase.tsx`
- Located in: `apps/pilot-native/src/components/`

## Template file
`component.template.tsx` — base component structure with StyleSheet and tokens.

## Rules
- Always use StyleSheet.create() — never inline style objects
- Always use tokens for all values (colors, spacing, sizes)
- Add accessibilityLabel to all interactive elements
- Export as named export (not default)
