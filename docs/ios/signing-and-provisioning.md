# iOS Signing & Provisioning

## Required Assets

| Asset | Status | Owner |
|---|---|---|
| Apple Developer Team | TBD | TBD |
| Bundle ID | TBD | TBD |
| App ID | TBD | TBD |
| Signing Certificate | TBD | TBD |
| Provisioning Profile | TBD | TBD |
| Push Certificate / Key | TBD | TBD |
| App Store Connect App | TBD | TBD |

## Capabilities Checklist

- Push Notifications
- Associated Domains
- Sign in with Apple
- In-App Purchases
- iCloud / CloudKit
- Background Modes
- App Groups
- Keychain Sharing

## Signing Rules

- Never commit certificates, private keys, provisioning profiles, `.p8`, `.p12`.
- Use environment-managed signing for CI.
- Document who owns renewal.
- Test Release signing before final App Store upload.
