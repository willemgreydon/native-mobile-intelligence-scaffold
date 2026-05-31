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
      <StatusBar style="light" hidden />
      <Stack screenOptions={{ headerShown: false }} />
    </SafeAreaProvider>
  );
}
