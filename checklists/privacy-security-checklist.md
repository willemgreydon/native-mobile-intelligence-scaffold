# Privacy & Security Checklist

## Data Collection
- [ ] Privacy manifest (iOS) or data safety (Android) complete
- [ ] Only data necessary for features is collected
- [ ] No PII in analytics event parameters
- [ ] User ID hashed / pseudonymized before analytics
- [ ] No PII logged to console or crash reports

## Permissions
- [ ] All permissions have justification in copy
- [ ] Permissions requested at the moment of use (not on launch)
- [ ] Graceful degradation when permission denied
- [ ] Permission strings are honest and plain language

## Authentication & Storage
- [ ] Auth tokens stored in Keychain (iOS) / Keystore (Android)
- [ ] No sensitive data in AsyncStorage / localStorage
- [ ] Biometric fallback with pin/password
- [ ] Token refresh handled gracefully

## Network
- [ ] HTTPS only — no HTTP in production
- [ ] Certificate pinning considered for high-security flows
- [ ] API keys not committed to source
- [ ] .env files in .gitignore

## Code
- [ ] No hardcoded secrets in source
- [ ] Dependencies audited (`pnpm audit`)
- [ ] Native modules from trusted sources only
- [ ] Debug endpoints disabled in release builds
