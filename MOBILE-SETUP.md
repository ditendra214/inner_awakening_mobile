# FITHUB ARENA mobile project

This folder is the mobile copy of the web app, checked out on `codex/develop`.
The web app remains in the parent folder on `main`. Capacitor packages the same
React/Vite interface for Android and iPhone.

## Update the native app assets

From this folder:

```powershell
npm install
npm run mobile:sync
```

Before a release build, set `VITE_API_URL` to the deployed HTTPS backend URL.
The web project currently defaults to `http://localhost:8000/api/v1`, which a
phone cannot use as the developer's computer backend.

## Open native projects

- Android: `npm run mobile:android` (requires Android Studio and an Android SDK).
- iPhone: `npm run mobile:ios` on macOS with Xcode. iOS apps cannot be built on Windows.

Android Studio and its SDK are not installed on this machine yet, so this folder
contains the native source projects but no installable APK. Camera permission is
requested by the Android WebView or iOS system only when a workout opens the pose
tracker. The iOS project also needs the camera usage description in `Info.plist`.
