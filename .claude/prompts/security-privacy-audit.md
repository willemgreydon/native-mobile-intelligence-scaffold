# Prompt: Security & Privacy Audit

Use this prompt to audit an app for security vulnerabilities and privacy compliance.

---

## Copy-paste prompt

```
Perform a security and privacy audit on this native app.

App context: [what the app does, what data it collects]
Platforms: [iOS / Android / Both]

Audit checklist:
1. Permissions
   - Every permission declared in manifest/Info.plist has a usage description
   - Permissions not used are removed
   - Permissions are requested at point of use, not on launch
   
2. Data storage
   - Auth tokens in Keychain (iOS) / Keystore (Android), not AsyncStorage
   - No sensitive data in local storage
   - No PII in console.log or crash reports
   
3. Analytics
   - Analytics gated on consent
   - No PII in event parameters
   - User IDs hashed/anonymized
   
4. Network
   - All API calls use HTTPS
   - No hardcoded API keys or secrets
   - Certificate pinning considered for sensitive endpoints
   
5. iOS-specific
   - PrivacyInfo.xcprivacy present and complete
   - NSUsageDescription strings accurate and honest
   
6. Android-specific
   - Data safety form in Google Play Console matches actual data collection
   - No android:debuggable in release build
   
7. Code
   - No secrets in source: grep -r "apikey\|secret\|password" src/
   - .env files in .gitignore

For each issue: severity (Critical/High/Medium/Low), file path, fix, checklist reference.

Reference: CLAUDE.md §16, §17
Reference: checklists/privacy-security-checklist.md
Reference: docs/security/secure-development.md
Reference: docs/shared/02-permission-privacy-matrix.md
```
