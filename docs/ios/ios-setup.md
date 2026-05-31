# iOS Setup Intelligence

## Required Local Setup

- Xcode installed
- Command Line Tools selected
- Apple Developer Account signed in
- iOS simulator runtime installed
- Physical device trusted if required
- Bundle ID registered
- Signing team selected

## Verify Environment

```bash
xcode-select -p
xcodebuild -version
xcrun simctl list runtimes
xcrun simctl list devices available
```

## Xcode Settings Baseline

| Area | Recommended Setting |
|---|---|
| Apple Accounts | Sign in with Developer Apple ID |
| Intelligence | External agents disabled by default |
| Editing Encoding | Unicode UTF-8 |
| Line Endings | LF |
| Trim Whitespace | Enabled |
| Components | Latest iOS runtime + previous supported runtime |
| Locations | Verify Xcode Command Line Tools |
| Notifications | Enable for long builds/test suites |

## DerivedData Reset

```bash
rm -rf ~/Library/Developer/Xcode/DerivedData
```

Use when:

- strange build errors appear
- generated files are stale
- previews break
- Swift Package cache behaves strangely
