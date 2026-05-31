# Prompt: Generate Screen

Use this prompt to create a new production-ready screen in the pilot app.

---

## Copy-paste prompt

```
Create a new screen for the Native Mobile Intelligence Scaffold pilot app.

Screen details:
- Name: [e.g. "Settings"]
- Route: [e.g. /settings]
- Purpose: [what this screen shows/does]
- Data: [what data is displayed, static or dynamic]
- Navigation: [how users get here, any sub-screens]

Requirements:
1. Create apps/pilot-native/app/[name].tsx following Expo Router conventions
2. Use AppShell as the outer wrapper
3. Use SectionHeader, MetricCard, or ReadinessCard components as appropriate
4. Style using tokens only — no hardcoded values
5. Add Stack.Screen options with title
6. Add accessibilityRole="header" on the main heading
7. Add accessibilityLabel on all Pressable elements
8. Add the route to src/system/routes.ts
9. Add a navigation card in app/index.tsx SECTIONS array

Data requirements:
- If static data: create src/features/[feature]/[feature].data.ts
- If API data: include loading, error, and empty states

After creating, run:
- pnpm typecheck (must pass)
- pnpm lint (must pass)
```

---

## Screen template reference

```tsx
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Stack } from "expo-router";
import { AppShell } from "@/components/AppShell";
import { SectionHeader } from "@/components/SectionHeader";
import { tokens } from "@/theme/tokens";

export default function ScreenName() {
  return (
    <>
      <Stack.Screen options={{ title: "Screen Title" }} />
      <AppShell>
        <View style={styles.intro}>
          <Text style={styles.introText} accessibilityRole="header">
            Screen description
          </Text>
        </View>
        <SectionHeader label="Section Name" />
        {/* Content */}
      </AppShell>
    </>
  );
}

const styles = StyleSheet.create({
  intro: {
    backgroundColor: tokens.colors.card,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    borderRadius: tokens.radius.lg,
    padding: tokens.spacing.md,
    marginBottom: tokens.spacing.lg,
  },
  introText: {
    fontSize: tokens.fontSize.sm,
    color: tokens.colors.muted,
    lineHeight: tokens.fontSize.sm * 1.6,
  },
});
```
