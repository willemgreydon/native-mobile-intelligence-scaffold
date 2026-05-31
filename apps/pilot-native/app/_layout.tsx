import React, { useEffect } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import * as SystemUI from "expo-system-ui";
import { tokens } from "@/theme/tokens";

export default function RootLayout() {
  useEffect(() => {
    SystemUI.setBackgroundColorAsync(tokens.colors.background).catch(() => null);
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: tokens.colors.background },
          headerTintColor: tokens.colors.foreground,
          headerTitleStyle: {
            fontWeight: "600",
            fontSize: 17,
            color: tokens.colors.foreground,
          },
          headerShadowVisible: false,
          headerBackTitle: "Back",
          contentStyle: { backgroundColor: tokens.colors.background },
        }}
      />
    </SafeAreaProvider>
  );
}
