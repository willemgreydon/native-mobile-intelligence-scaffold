# Code Style

Code style rules for all TypeScript, React Native, and script files in this scaffold.

---

## TypeScript

### Strictness
```json
// tsconfig.base.json must have:
{
  "compilerOptions": {
    "strict": true,
    "skipLibCheck": false   // prefer false in app code
  }
}
```

### Types
```typescript
// ✅ Use unknown with type guards
function processData(data: unknown) {
  if (typeof data === "string") return data.trim();
}

// ❌ Never use any
function processData(data: any) { ... }

// ✅ Use type predicates instead of casting
function isUser(obj: unknown): obj is User {
  return typeof obj === "object" && obj !== null && "id" in obj;
}

// ❌ No as casting
const user = data as User;
```

### Exports
```typescript
// ✅ Named exports for reusable code
export function AppShell() { ... }
export type ReadinessItem = { ... };

// ✅ Default exports for screens (Expo Router convention)
export default function HomeScreen() { ... }

// ❌ No barrel files in hot paths (causes circular dep risk)
// export * from "./components";  // only use in packages/*/src/index.ts
```

### const vs let
```typescript
// ✅ Always const unless reassignment needed
const items = data.filter(Boolean);
const [count, setCount] = useState(0);

// ✅ let only when reassigned
let total = 0;
for (const item of items) total += item.value;
```

---

## File Naming

| Type | Convention | Example |
|---|---|---|
| React Native component | `PascalCase.tsx` | `AppShell.tsx` |
| Expo Router screen | `camelCase.tsx` | `diagnostics.tsx` |
| TypeScript module | `camelCase.ts` | `readiness.data.ts` |
| Type definitions | `name.types.ts` | `readiness.types.ts` |
| Feature data | `name.data.ts` | `readiness.data.ts` |
| Utility functions | `name.utils.ts` | `string.utils.ts` |
| Test file | `name.test.ts` or `name.spec.ts` | `tokens.test.ts` |
| Script | `kebab-case.mjs` | `create-project.mjs` |
| Markdown doc | `kebab-case.md` | `ios-setup.md` |
| Template | `name.template.tsx` | `screen.template.tsx` |

---

## Folder Naming

- Lowercase with hyphens: `feature-name/`, `react-native-feature/`
- Plural for collections: `components/`, `screens/`, `features/`, `utils/`
- Singular for domains: `theme/`, `system/`, `navigation/`

---

## Component Structure

```tsx
// Component file structure (order matters):
import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Stack } from "expo-router";                        // Expo imports
import { AppShell } from "@/components/AppShell";           // Internal via @/ alias
import { tokens } from "@/theme/tokens";                    // Theme always last
import type { ReadinessItem } from "@/features/readiness/readiness.data";  // Types

// Types/props interface
type CardProps = {
  item: ReadinessItem;
  onPress?: () => void;
};

// Component function (named, not arrow for easier debugging)
export function ReadinessCard({ item, onPress }: CardProps) {
  return (
    <Pressable
      style={styles.card}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={item.label}
    >
      <Text style={styles.title}>{item.label}</Text>
    </Pressable>
  );
}

// StyleSheet always at bottom of file
const styles = StyleSheet.create({
  card: {
    backgroundColor: tokens.colors.card,
    padding: tokens.spacing.md,
    borderRadius: tokens.radius.lg,
  },
  title: {
    fontSize: tokens.fontSize.base,
    color: tokens.colors.foreground,
    fontWeight: tokens.fontWeight.semibold,
  },
});
```

---

## Styling Rules

```tsx
// ✅ Always use StyleSheet.create()
const styles = StyleSheet.create({
  container: { padding: tokens.spacing.md },
});

// ❌ Never inline style objects
<View style={{ padding: 16, backgroundColor: "#111" }} />

// ✅ Always use tokens for values
backgroundColor: tokens.colors.background,
padding: tokens.spacing.md,
borderRadius: tokens.radius.lg,
fontSize: tokens.fontSize.base,

// ❌ Never hardcode values
backgroundColor: "#0a0a0b",
padding: 16,
borderRadius: 10,
fontSize: 15,
```

---

## Import Order (enforced by ESLint)

```typescript
// 1. React
import React, { useState, useEffect } from "react";

// 2. React Native
import { View, Text, StyleSheet, Pressable } from "react-native";

// 3. Expo
import { Stack } from "expo-router";
import * as Device from "expo-device";

// 4. Third-party (non-Expo)
import { SafeAreaView } from "react-native-safe-area-context";

// 5. Internal packages
import type { DiagnosticItem } from "@scaffold/native-docs";

// 6. Relative (using @/ alias for absolute from src/)
import { AppShell } from "@/components/AppShell";
import { tokens } from "@/theme/tokens";
import type { ReadinessItem } from "@/features/readiness/readiness.data";
```

---

## No Magic Values

```typescript
// ✅ Named constants
const MIN_TOUCH_TARGET = 44;
const ANIMATION_DURATION = 300;

// ❌ Magic numbers
setTimeout(callback, 300);
if (width > 375) { ... }

// ✅ Config-driven
import { tokens } from "@/theme/tokens";
padding: tokens.spacing.md       // = 16

// ❌ Random numbers
padding: 16
```

---

## Script Files (ESM .mjs)

```javascript
#!/usr/bin/env node
// ✅ All scripts are ESM
import { existsSync, readFileSync } from "fs";
import { join } from "path";

// ✅ Clear output format
function check(label, condition) {
  if (condition) {
    console.log(`  ✓  ${label}`);
  } else {
    console.error(`  ✗  ${label}`);
  }
}

// ✅ Explicit exit codes
if (failed > 0) process.exit(1);
```
