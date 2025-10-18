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

## Push Notifications Implementation

This project implements Firebase Cloud Messaging (FCM) with Notifee for cross-platform push notifications.

### Features Implemented

- ✅ **FCM Integration**: Firebase Cloud Messaging setup for both Android and iOS
- ✅ **Notifee Integration**: Advanced notification handling with Notifee
- ✅ **Permission Management**: Automatic notification permission requests
- ✅ **Token Management**: FCM token generation and management
- ✅ **Background/Foreground Handling**: Proper message handling in all app states
- ✅ **Test UI**: Simple interface for testing notifications
- ✅ **Local Notifications**: Test notification functionality

### Project Structure

```
NotifeePushNotifications/
├── services/
│   └── NotificationService.ts      # Core notification service
├── components/
│   └── NotificationTestUI.tsx      # Test interface
├── android/
│   ├── app/
│   │   ├── google-services.json    # Firebase config (you added)
│   │   └── build.gradle            # Updated with Firebase plugin
│   └── build.gradle                # Updated with Google Services
├── ios/
│   ├── NotifeePushNotifications/
│   │   ├── GoogleService-Info.plist # Firebase config (you added)
│   │   └── AppDelegate.swift        # Updated with Firebase setup
│   └── Podfile                      # Updated with Firebase dependencies
├── test-notification.js             # Test script for sending notifications
└── App.tsx                          # Main app with notification initialization
```

### Dependencies Added

```json
{
  "@notifee/react-native": "^8.x.x",
  "@react-native-firebase/app": "^20.x.x",
  "@react-native-firebase/messaging": "^20.x.x"
}
```

### Configuration Files

#### Android Configuration
- **google-services.json**: Added to `android/app/` (you provided)
- **build.gradle**: Updated with Firebase plugin
- **AndroidManifest.xml**: Added FCM permissions and services

#### iOS Configuration
- **GoogleService-Info.plist**: Added to `ios/NotifeePushNotifications/` (you provided)
- **AppDelegate.swift**: Updated with Firebase initialization and notification handling

### Testing Push Notifications

#### Method 1: Using the App UI
1. Run the app: `npx expo run:ios` or `npx expo run:android`
2. Grant notification permissions when prompted
3. Copy the FCM token from the app
4. Use the "Send Test Notification" button for local testing

#### Method 2: Using Firebase Console
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Go to "Messaging" > "Send your first message"
4. Enter title and message
5. Select your app as the target
6. Send the message

#### Method 3: Using the Test Script
1. Get your FCM token from the app
2. Get your server key from Firebase Console > Project Settings > Cloud Messaging
3. Update `test-notification.js` with your token and server key
4. Run: `node test-notification.js`

### Notification Service Features

The `NotificationService` class provides:

- **Permission Management**: Automatic permission requests
- **Token Management**: FCM token generation and retrieval
- **Message Handling**: Background and foreground message processing
- **Local Notifications**: Test notification functionality
- **Settings**: Notification settings retrieval

### Key Implementation Details

#### Android
- Firebase plugin applied to build.gradle
- FCM service configured in AndroidManifest.xml
- Notification permissions added
- Default notification channel created

#### iOS
- Firebase configured in AppDelegate.swift
- APNs token registration handled
- Notification center delegate implemented
- Background/foreground message handling

### Troubleshooting

#### Common Issues

1. **No FCM Token Generated**
   - Check if google-services.json/GoogleService-Info.plist are correctly placed
   - Verify Firebase project configuration
   - Check console logs for initialization errors

2. **Notifications Not Received**
   - Verify notification permissions are granted
   - Check if app is in background (foreground notifications may not show)
   - Verify FCM token is valid and not expired

3. **Build Errors**
   - Run `cd ios && pod install` after adding Firebase dependencies
   - Clean and rebuild: `npx expo run:ios --clear` or `npx expo run:android --clear`

4. **Permission Denied**
   - Check device notification settings
   - Reinstall app to reset permissions
   - Test on physical device (notifications don't work on simulators)

### Next Steps

1. **Server Integration**: Send FCM tokens to your backend server
2. **User Targeting**: Implement user-specific notification targeting
3. **Rich Notifications**: Add images, actions, and custom layouts
4. **Analytics**: Track notification engagement and delivery rates
5. **Scheduling**: Implement scheduled and recurring notifications

## Support

If you encounter any issues not covered in this README, please:
1. Check the [React Native documentation](https://reactnative.dev/docs/getting-started)
2. Check the [Expo documentation](https://docs.expo.dev/)
3. Check the [Notifee documentation](https://notifee.app/react-native/docs/overview)
4. Check the [Firebase documentation](https://firebase.google.com/docs/cloud-messaging)
5. Search existing issues in the repository
6. Create a new issue with detailed error information
