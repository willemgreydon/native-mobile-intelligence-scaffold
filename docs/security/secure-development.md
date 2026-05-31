# Secure Development Baseline

## Secret Handling

Never commit:

- `.env`
- `.p8`
- `.p12`
- `.mobileprovision`
- `.jks`
- `.keystore`
- API keys
- OAuth client secrets
- signing passwords

## Mobile Security Checklist

- TLS required
- Certificate pinning considered for high-risk apps
- Tokens stored securely
- iOS Keychain for sensitive storage
- Android Keystore / EncryptedSharedPreferences
- No sensitive logs
- No secrets in crash reports
- API authorization server-side enforced
- Root/jailbreak assumptions documented if relevant

## Release Build Security

- Debug menus disabled
- Test endpoints removed
- Mock providers disabled
- Logging level reduced
- Obfuscation/minification configured where appropriate
