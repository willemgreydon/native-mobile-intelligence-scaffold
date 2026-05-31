#!/usr/bin/env node
import { existsSync, writeFileSync } from "fs";
import { join } from "path";

const screenName = process.argv[2];

if (!screenName) {
  console.error("\n  Usage: pnpm create:screen <screen-name>\n  Example: pnpm create:screen settings\n");
  process.exit(1);
}

if (!/^[a-z0-9-]+$/.test(screenName)) {
  console.error("\n  Screen name must be lowercase letters, numbers, and hyphens only.\n");
  process.exit(1);
}

const screenFile = join(process.cwd(), "apps/pilot-native/app", `${screenName}.tsx`);

if (existsSync(screenFile)) {
  console.error(`\n  Screen already exists: apps/pilot-native/app/${screenName}.tsx\n`);
  process.exit(1);
}

const PascalName = screenName
  .split("-")
  .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
  .join("");

const titleName = screenName
  .split("-")
  .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
  .join(" ");

writeFileSync(screenFile, `import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Stack } from "expo-router";
import { AppShell } from "@/components/AppShell";
import { SectionHeader } from "@/components/SectionHeader";
import { tokens } from "@/theme/tokens";

export default function ${PascalName}Screen() {
  return (
    <>
      <Stack.Screen options={{ title: "${titleName}" }} />
      <AppShell>
        <View style={styles.intro}>
          <Text style={styles.introText} accessibilityRole="header">
            ${titleName}
          </Text>
          <Text style={styles.description}>
            Describe what this screen shows.
          </Text>
        </View>

        <SectionHeader label="Section" />
        {/* Add content here */}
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
    gap: tokens.spacing.sm,
  },
  introText: {
    fontSize: tokens.fontSize["2xl"],
    fontWeight: tokens.fontWeight.bold,
    color: tokens.colors.foreground,
  },
  description: {
    fontSize: tokens.fontSize.sm,
    color: tokens.colors.muted,
    lineHeight: tokens.fontSize.sm * 1.6,
  },
});
`);

console.log(`\n  ✓  Created: apps/pilot-native/app/${screenName}.tsx`);
console.log(`\n  Next steps:`);
console.log(`  1. Add to src/system/routes.ts: ${screenName.toUpperCase().replace(/-/g, "_")}: "/${screenName}"`);
console.log(`  2. Add to app/index.tsx SECTIONS array with href: "/${screenName}"\n`);
