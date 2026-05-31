# Workflow: Feature Development

## Trigger
Adding a new feature or screen to the pilot app or a generated app.

## Inputs
- Feature name and description
- Data shape (what types are needed)
- Screen requirements (static/dynamic, navigation)

## Steps

### 1. Create feature module
```bash
pnpm create:feature <feature-name>
# Creates src/features/<feature-name>/
```

### 2. Define types and data
```typescript
// src/features/<feature-name>/<feature-name>.data.ts
export type FeatureItem = { id: string; label: string; };
export const items: FeatureItem[] = [...];
```

### 3. Create screen (if needed)
```bash
pnpm create:screen <screen-name>
# Creates app/<screen-name>.tsx
```

### 4. Connect navigation
```typescript
// app/index.tsx — add to SECTIONS array
{ id: "feature", badge: "Badge", title: "Feature", href: "/<screen-name>" }
// src/system/routes.ts — add route constant
FEATURE: "/<screen-name>"
```

### 5. Add accessibility
- `accessibilityRole="button"` on all Pressable elements
- `accessibilityLabel` describing the action
- `accessibilityRole="header"` on screen title

### 6. Verify
```bash
pnpm typecheck      # Must pass
pnpm lint           # Must pass
# Test in Expo Go — navigate to new screen, check on both iOS and Android
```

## Quality Gates
- [ ] TypeScript compiles
- [ ] ESLint passes
- [ ] Screen accessible via navigation from home
- [ ] All interactive elements have `accessibilityLabel`
- [ ] All styles use `tokens.*` — no hardcoded values
- [ ] Loading/error/empty states if data is dynamic

## Definition of Done
Feature screen navigable from home, content renders, quality gates pass.
