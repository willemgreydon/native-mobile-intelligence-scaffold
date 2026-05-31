import React, { useEffect } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import * as SystemUI from "expo-system-ui";

const BACKGROUND = "#0a0a0b";
const FOREGROUND = "#f2f2f3";

export default function RootLayout() {
  useEffect(() => {
    SystemUI.setBackgroundColorAsync(BACKGROUND).catch(() => null);
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar style="light" backgroundColor={BACKGROUND} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: BACKGROUND },
          headerTintColor: FOREGROUND,
          headerTitleStyle: { fontWeight: "600", fontSize: 17 },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: BACKGROUND },
        }}
      />
    </SafeAreaProvider>
  );
}
