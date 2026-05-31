# Blueprint: Security

Security reference for native apps.

## Storage
- Auth tokens: Keychain (iOS) / Keystore (Android)
- Never: AsyncStorage for sensitive data

## Network
- HTTPS only in production
- No secrets in source code

## Permissions
- Request at point of use
- Minimal permissions only

## Reference
See: docs/security/secure-development.md
See: checklists/privacy-security-checklist.md
