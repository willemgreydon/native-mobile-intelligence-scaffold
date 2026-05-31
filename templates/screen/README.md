# Template: Screen

Use this template as a starting point for new Expo Router screens.

## Usage

```bash
pnpm create:screen <screen-name>
# Generates apps/pilot-native/app/<screen-name>.tsx
```

## Template file
`screen.template.tsx` contains the base screen structure.

## After generating
1. Replace description text with real content
2. Add route to `src/system/routes.ts`
3. Add navigation card to `app/index.tsx` SECTIONS array
4. Add data file if screen shows dynamic content
5. Run `pnpm typecheck`
