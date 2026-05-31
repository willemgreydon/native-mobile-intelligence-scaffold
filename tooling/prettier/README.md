# Tooling: Prettier

Prettier configuration.

`prettier.config.mjs` at root:
```js
{ semi: true, singleQuote: false, tabWidth: 2, trailingComma: 'es5', printWidth: 100 }
```

Run: `pnpm format` — formats all files
Run: `pnpm format:check` — CI check (doesn't fail PR)
