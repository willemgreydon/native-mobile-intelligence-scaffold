export type DocCategory = "ios" | "android" | "shared" | "store" | "qa" | "release" | "analytics" | "security" | "design";

export type DocMeta = {
  id: string;
  category: DocCategory;
  title: string;
  path: string;
};

export const docSections: DocMeta[] = [
  { id: "ios-setup", category: "ios", title: "iOS Setup", path: "docs/ios/ios-setup.md" },
  { id: "ios-signing", category: "ios", title: "iOS Signing & Provisioning", path: "docs/ios/signing-and-provisioning.md" },
  { id: "android-setup", category: "android", title: "Android Setup", path: "docs/android/android-setup.md" },
  { id: "android-signing", category: "android", title: "Android Signing & Keystore", path: "docs/android/signing-keystore.md" },
  { id: "overview", category: "shared", title: "Project Overview", path: "docs/shared/00-project-overview.md" },
  { id: "architecture", category: "shared", title: "Architecture Map", path: "docs/shared/01-architecture-map.md" },
  { id: "permissions", category: "shared", title: "Permission & Privacy Matrix", path: "docs/shared/02-permission-privacy-matrix.md" },
];
