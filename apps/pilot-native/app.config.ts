import type { ConfigContext, ExpoConfig } from "expo/config";

export default (_ctx: ConfigContext): Partial<ExpoConfig> & { plugins?: unknown[] } => ({
  name: "Pilot Native",
  slug: "pilot-native",
  version: "1.0.0",
  orientation: "portrait",
  icon: "./assets/icon.png",
  scheme: "pilotnative",
  userInterfaceStyle: "dark",
  ios: {
    supportsTablet: true,
    bundleIdentifier: "com.scaffold.pilotnative",
    backgroundColor: "#0a0a0b",
  },
  android: {
    adaptiveIcon: {
      foregroundImage: "./assets/adaptive-icon.png",
      backgroundColor: "#0a0a0b",
    },
    package: "com.scaffold.pilotnative",
    backgroundColor: "#0a0a0b",
  },
  web: {
    bundler: "metro",
    output: "static",
    favicon: "./assets/favicon.png",
  },
  plugins: ["expo-router", "expo-system-ui"],
  experiments: {
    typedRoutes: true,
  },
});
