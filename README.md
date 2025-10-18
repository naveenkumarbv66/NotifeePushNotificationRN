# NotifeePushNotifications

A React Native project with Expo that demonstrates push notifications using Notifee.

## Project Setup Issues and Solutions

This document outlines the common build issues encountered during project setup and their solutions.

## Android Build Issues

### Issue 1: Android SDK Location Not Found

**Error Message:**
```
A problem occurred evaluating root project 'NotifeePushNotifications'.
> Failed to apply plugin 'com.facebook.react.rootproject'.
   > A problem occurred configuring project ':app'.
      > SDK location not found. Define a valid SDK location with an ANDROID_HOME environment variable or by setting the sdk.dir path in your project's local properties file at '/path/to/project/android/local.properties'.
```

**Root Cause:**
The Android SDK path was not configured in the project's local properties file.

**Solution:**
1. **Create `android/local.properties` file** with the correct SDK path:
   ```properties
   sdk.dir=/Users/username/Library/Android/sdk
   ```
   Replace `/Users/username/Library/Android/sdk` with your actual Android SDK path.

2. **Set ANDROID_HOME environment variable** (optional but recommended):
   Add to your shell profile (`~/.zshrc` or `~/.bash_profile`):
   ```bash
   export ANDROID_HOME=/Users/username/Library/Android/sdk
   export PATH=$PATH:$ANDROID_HOME/emulator
   export PATH=$PATH:$ANDROID_HOME/platform-tools
   ```
   Then run: `source ~/.zshrc` (or `source ~/.bash_profile`)

**Verification:**
After applying the solution, you should be able to run:
```bash
npx react-native run-android
```

## iOS Build Issues

### Issue 1: CocoaPods Sandbox Sync Error

**Error Message:**
```
❌ error: The sandbox is not in sync with the Podfile.lock. Run 'pod install' or update your CocoaPods installation.
CommandError: Failed to build iOS project. "xcodebuild" exited with error code 65.
```

**Root Cause:**
The Podfile.lock was out of sync with the current Podfile, and CocoaPods version was incompatible with React Native's visionOS support.

**Solution:**
1. **Update CocoaPods to latest version:**
   ```bash
   gem update cocoapods --user-install
   ```

2. **Set proper environment variables:**
   ```bash
   export LANG=en_US.UTF-8
   export PATH="/Users/username/.gem/ruby/2.6.0/bin:$PATH"
   ```

3. **Run pod install:**
   ```bash
   cd ios
   pod install
   ```

4. **Use Expo CLI for building (recommended):**
   ```bash
   npx expo run:ios
   ```

### Issue 2: CocoaPods visionOS Compatibility Error

**Error Message:**
```
[!] Failed to load 'React-CoreModules' podspec: 
[!] Invalid `React-CoreModules.podspec` file: undefined method `visionos' for #<Pod::Specification name="React-CoreModules">.
```

**Root Cause:**
Older versions of CocoaPods (1.11.2) don't support the `visionos` platform that newer React Native versions require.

**Solution:**
1. **Update CocoaPods to version 1.16.2 or later:**
   ```bash
   gem update cocoapods --user-install
   ```

2. **Verify the update:**
   ```bash
   export PATH="/Users/username/.gem/ruby/2.6.0/bin:$PATH"
   pod --version
   ```

3. **Clean and reinstall pods:**
   ```bash
   cd ios
   rm -rf Pods Podfile.lock
   pod install
   ```

## Project Structure

```
NotifeePushNotifications/
├── android/
│   ├── local.properties          # Android SDK configuration
│   └── ...
├── ios/
│   ├── Podfile                   # CocoaPods dependencies
│   ├── Podfile.lock             # Locked dependency versions
│   └── ...
├── App.tsx                       # Main application component
├── package.json                  # Node.js dependencies
└── README.md                     # This file
```

## Prerequisites

### Android Development
- Android Studio
- Android SDK (API level 21 or higher)
- Java Development Kit (JDK) 11 or higher
- `ANDROID_HOME` environment variable set

### iOS Development
- Xcode 14.0 or higher
- CocoaPods 1.16.2 or higher
- Node.js 16 or higher

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd NotifeePushNotifications
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Android Setup:**
   - Ensure Android SDK is installed
   - Create `android/local.properties` with SDK path
   - Set `ANDROID_HOME` environment variable

4. **iOS Setup:**
   - Ensure Xcode and CocoaPods are installed
   - Update CocoaPods to latest version
   - Run `pod install` in the `ios` directory

5. **Run the application:**
   ```bash
   # For Android
   npx react-native run-android
   
   # For iOS (using Expo CLI)
   npx expo run:ios
   ```

## Troubleshooting

### Common Android Issues
- **SDK location not found:** Create `android/local.properties` file
- **Build tools not found:** Update Android SDK Build Tools
- **Gradle sync failed:** Check internet connection and proxy settings

### Common iOS Issues
- **Pod install fails:** Update CocoaPods and check Ruby version
- **visionOS error:** Update CocoaPods to version 1.16.2+
- **Build fails:** Clean build folder and try again

### General Issues
- **Node modules issues:** Delete `node_modules` and run `npm install`
- **Cache issues:** Clear Metro cache with `npx react-native start --reset-cache`
- **Permission issues:** Check file permissions and try running with appropriate privileges

## Environment Variables

Create a `.env` file in the project root for environment-specific configurations:

```bash
# Android
ANDROID_HOME=/Users/username/Library/Android/sdk

# iOS
COCOAPODS_VERSION=1.16.2
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test on both Android and iOS
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

If you encounter any issues not covered in this README, please:
1. Check the [React Native documentation](https://reactnative.dev/docs/getting-started)
2. Check the [Expo documentation](https://docs.expo.dev/)
3. Search existing issues in the repository
4. Create a new issue with detailed error information
