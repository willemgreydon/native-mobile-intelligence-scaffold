export type ReadinessStatus = "complete" | "pending" | "open" | "required";

export type ReadinessItem = {
  id: string;
  label: string;
  description: string;
  status: ReadinessStatus;
  category: string;
};

export const iosReadiness: ReadinessItem[] = [
  {
    id: "ios-bundle-id",
    label: "Bundle Identifier",
    description: "Unique reverse-domain identifier set in Xcode target general settings",
    status: "open",
    category: "Identity",
  },
  {
    id: "ios-signing",
    label: "Code Signing",
    description: "Team ID, provisioning profiles, and signing certificates configured",
    status: "open",
    category: "Identity",
  },
  {
    id: "ios-entitlements",
    label: "Entitlements",
    description: "Capabilities entitlements file (.entitlements) present and correct",
    status: "open",
    category: "Identity",
  },
  {
    id: "ios-privacy-manifest",
    label: "Privacy Manifest",
    description: "PrivacyInfo.xcprivacy present with required reason APIs declared",
    status: "open",
    category: "Privacy",
  },
  {
    id: "ios-permissions",
    label: "Permission Strings",
    description: "NSUsageDescription strings in Info.plist for all requested permissions",
    status: "open",
    category: "Privacy",
  },
  {
    id: "ios-push-certs",
    label: "Push Notification Certificates",
    description: "APNs key or certificate configured for target environment",
    status: "open",
    category: "Notifications",
  },
  {
    id: "ios-testflight",
    label: "TestFlight Readiness",
    description: "Build uploaded to App Store Connect, internal testers invited",
    status: "open",
    category: "Distribution",
  },
  {
    id: "ios-screenshots",
    label: "App Store Screenshots",
    description: "Screenshots for all required device sizes including 6.9in",
    status: "open",
    category: "Distribution",
  },
  {
    id: "ios-accessibility",
    label: "Accessibility",
    description: "VoiceOver tested, accessibilityLabel set on all interactive elements",
    status: "open",
    category: "Quality",
  },
  {
    id: "ios-crash-monitoring",
    label: "Crash Monitoring",
    description: "Crashlytics or Sentry SDK integrated and verified active",
    status: "open",
    category: "Observability",
  },
  {
    id: "ios-analytics-consent",
    label: "Analytics Consent",
    description: "ATT framework prompt implemented, analytics gated on consent",
    status: "open",
    category: "Observability",
  },
];

export const androidReadiness: ReadinessItem[] = [
  {
    id: "android-app-id",
    label: "Application ID",
    description: "Unique applicationId set in app/build.gradle, distinct from debug variant",
    status: "open",
    category: "Identity",
  },
  {
    id: "android-signing",
    label: "Signing Config",
    description: "Release keystore configured in build.gradle, secrets in local.properties",
    status: "open",
    category: "Identity",
  },
  {
    id: "android-permissions",
    label: "Permissions",
    description: "AndroidManifest.xml permissions match feature requirements only",
    status: "open",
    category: "Privacy",
  },
  {
    id: "android-adaptive-icon",
    label: "Adaptive Icon",
    description: "ic_launcher foreground and mipmap resources for all densities present",
    status: "open",
    category: "Assets",
  },
  {
    id: "android-data-safety",
    label: "Play Store Data Safety",
    description: "Data safety section completed in Google Play Console",
    status: "open",
    category: "Privacy",
  },
  {
    id: "android-target-sdk",
    label: "Target SDK",
    description: "targetSdkVersion meets current Play Store requirement (34+)",
    status: "open",
    category: "Build",
  },
  {
    id: "android-notification-perm",
    label: "Notification Permission",
    description: "POST_NOTIFICATIONS runtime permission flow implemented (Android 13+)",
    status: "open",
    category: "Notifications",
  },
  {
    id: "android-internal-testing",
    label: "Internal Testing",
    description: "AAB uploaded to Play Store internal testing track",
    status: "open",
    category: "Distribution",
  },
  {
    id: "android-accessibility",
    label: "Accessibility",
    description: "TalkBack tested, contentDescription set on all interactive elements",
    status: "open",
    category: "Quality",
  },
  {
    id: "android-crash-monitoring",
    label: "Crash Monitoring",
    description: "Crashlytics or Sentry SDK integrated and verified active",
    status: "open",
    category: "Observability",
  },
  {
    id: "android-analytics-consent",
    label: "Analytics Consent",
    description: "Analytics gated on user consent, no tracking before permission granted",
    status: "open",
    category: "Observability",
  },
];
