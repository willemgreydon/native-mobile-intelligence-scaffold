export const ROUTES = {
  HOME: "/",
  IOS: "/ios",
  ANDROID: "/android",
  UX: "/ux",
  RELEASE: "/release",
  OBSERVABILITY: "/observability",
  DIAGNOSTICS: "/diagnostics",
  DOCS: "/docs",
} as const;

export type Route = (typeof ROUTES)[keyof typeof ROUTES];
