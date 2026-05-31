# Android Setup Intelligence

## Required Local Setup

- Android Studio installed
- JDK compatible with project Gradle version
- Android SDK installed
- Emulator image installed
- `ANDROID_HOME` set if needed
- Google Play Developer account prepared
- Signing keystore secured

## Verify Environment

```bash
java -version
./gradlew --version
adb devices
emulator -list-avds
```

## Gradle Baseline

| Setting | Recommendation |
|---|---|
| applicationId | Stable production ID |
| minSdk | Product-dependent |
| targetSdk | Keep current with Play policy |
| versionCode | Increment every release |
| versionName | Human-readable semantic version |
| Build Output | AAB for Play Store |

## Android Emulator Matrix

- Latest stable API
- Minimum supported API
- Small phone
- Large phone
- Tablet if supported
- Foldable if relevant
