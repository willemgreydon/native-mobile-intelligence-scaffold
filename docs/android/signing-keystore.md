# Android Signing & Keystore

## Required Assets

| Asset | Status | Owner |
|---|---|---|
| Upload Keystore | TBD | TBD |
| Keystore Password | Secret manager | TBD |
| Key Alias | TBD | TBD |
| Key Password | Secret manager | TBD |
| Play App Signing Enabled | TBD | TBD |

## Keystore Rules

- Never commit `.jks` or `.keystore` files.
- Store credentials in a secure vault.
- Keep emergency recovery access documented.
- Use Play App Signing where possible.

## Release Build

```bash
./gradlew clean bundleRelease
```
