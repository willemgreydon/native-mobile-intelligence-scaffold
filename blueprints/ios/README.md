# Blueprint: Ios

iOS development reference for this scaffold.

## Setup
See: docs/ios/ios-setup.md

## Signing
See: docs/ios/signing-and-provisioning.md

## Release
See: checklists/ios-release-checklist.md
See: docs/release/release-runbook-ios.md

## Key decisions
- Bundle identifier: com.{company}.{appslug}
- Deployment target: iOS 16.0+
- PrivacyInfo.xcprivacy required for all submissions

## Templates
- templates/ios/AppEnvironment.swift — environment config pattern
- templates/ios/Info.plist.permission-snippets.xml — permission strings
