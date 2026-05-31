# Prompt: Generate Feature

Use this prompt to create a new feature module.

---

## Copy-paste prompt

```
Create a new feature module for the Native Mobile Intelligence Scaffold pilot app.

Feature details:
- Name: [e.g. "user-profile"]
- Purpose: [what this feature manages or displays]
- Data shape: [describe the TypeScript types needed]
- Screen: [does this feature have its own screen? Y/N]

Create the following structure:
apps/pilot-native/src/features/[name]/
├── [name].data.ts       ← Types, static/mock data, data transformations
├── [name].types.ts      ← TypeScript interfaces and types (if complex)
└── README.md            ← Feature context and usage

If a screen is needed:
apps/pilot-native/app/[name].tsx  ← Expo Router screen

Rules:
- Types must be exported and used in the screen
- Data file must use TypeScript strict mode
- Screen must use AppShell, tokens, and have accessibilityLabel on all interactives
- Run pnpm typecheck after creating
```

---

## Feature data template

```typescript
// src/features/feature-name/feature-name.data.ts
export type FeatureItem = {
  id: string;
  label: string;
  description: string;
  status: "active" | "inactive" | "pending";
};

export const featureItems: FeatureItem[] = [
  {
    id: "item-1",
    label: "Item One",
    description: "Description of item one",
    status: "active",
  },
];
```
