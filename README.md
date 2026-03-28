# MeasurementCameraDemo

A React Native CLI app that opens a camera preview and lets you start a mock measurement session.

---

## Stack

- **React Native CLI** (not Expo)
- React Native 0.84.1 / React 19
- TypeScript (strict)
- [react-native-vision-camera](https://github.com/mrousavy/react-native-vision-camera) v4 for the camera
- react-native-safe-area-context for insets

---

## Prerequisites

Make sure your environment is set up for React Native CLI development:
https://reactnative.dev/docs/set-up-your-environment

You'll need:
- Node >= 22
- Xcode (iOS)
- Android Studio + SDK (Android)
- CocoaPods (`gem install cocoapods`)

---

## Install dependencies

```bash
npm install
cd ios && pod install && cd ..
```

`pod install` is required because react-native-vision-camera ships native code.

---

## Run on iOS

```bash
npm run ios
```

Or open `ios/MeasurementCameraDemo.xcworkspace` in Xcode and hit Run.

> Camera preview requires a **physical device** — iOS Simulator has no camera hardware. The app handles this gracefully and shows a fallback message on simulator.

---

## Run on Android

```bash
npm run android
```

The app will prompt for camera permission on first launch. Grant it to see the live preview.

---

## Project structure

```
src/
  components/
    CameraPreview.tsx     - camera permission handling + live preview
    SessionInfo.tsx       - displays session result or error
  screens/
    MeasurementScreen.tsx - main screen
  services/
    sessionService.ts     - mock API (1-2s delay, 80/20 success/fail)
  types/
    session.ts            - shared TypeScript interfaces
  utils/
    formatDate.ts         - ISO string -> readable date
App.tsx
```

---

## Assumptions & shortcuts

- **Mock API** — `sessionService.ts` simulates a real API with a random delay and an 80% success rate. The `sessionId` is hardcoded as `"abc123"` per the spec (a real implementation would return this from the server).
- **No navigation library** — the spec asks for a single screen, so there's no React Navigation setup. `MeasurementScreen` is rendered directly from `App.tsx`.
- **No state management library** — local `useState` is sufficient for a single screen with three pieces of state.
- **Camera on simulator** — `useCameraDevice('back')` returns `undefined` on iOS Simulator. The app shows a "No camera device available" message instead of crashing.
- **Date formatting** — uses `toLocaleString('en-US')` which works reliably on Hermes (RN 0.84 ships full ICU data). No polyfill needed.
