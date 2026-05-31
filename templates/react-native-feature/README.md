# Template: React Native Feature

Use this template when creating a new feature module.

## Usage

```bash
pnpm create:feature <feature-name>
# Creates apps/pilot-native/src/features/<feature-name>/
```

## Structure

```
src/features/<feature-name>/
├── <feature-name>.data.ts     ← Types and static/mock data
├── <feature-name>.types.ts    ← Shared types (if complex)
└── README.md                  ← Feature context
```

## Template files
- `feature.data.ts.template` — data file template
- `feature.screen.tsx.template` — screen template (optional)
