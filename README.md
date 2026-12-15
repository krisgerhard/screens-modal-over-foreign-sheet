# react-native-screens: React Native `<Modal>` never shows while its screen presents another view controller (iOS)

A minimal Expo app (SDK 58, React Native 0.88.2, New Architecture) with
react-native-screens 4.31.0 and `@react-navigation/native-stack` 7.21.2.

## What it shows

`App.tsx` has one native stack screen with two React Native `<Modal>`s: a sheet
(`presentationStyle="pageSheet"`) and a full-screen Modal. Opened on its own,
the full-screen Modal works. Opened while the sheet is up, it never appears and
`onShow` never fires. UIKit logs:

```
Attempt to present <RCTFabricModalHostViewController: 0x…> on <EXRootViewController: 0x…> (from <RNSScreen: 0x…>) which is already presenting <RCTFabricModalHostViewController: 0x…>.
```

React Native's Modal presents from its `reactViewController`, which inside the
stack is the `RNSScreen`, and the screen is already presenting the sheet.

JS still has the Modal as visible, so its transparent full-screen host view
stays mounted over the screen. After the sheet is closed, the screen no longer
responds to taps until the app is reloaded.

The status line shows `Modal visible: yes/no` (the `visible` prop) and how many
times `onShow` has fired.

## Run

Needs macOS with Xcode, an iOS simulator, and Node 22.13 or newer in 22.x, 24.3
or newer in 24.x, or 26 or newer (the Node versions that `expo` and
`react-native` support).

```sh
npm ci
npx expo start
```

Press `i` to open the app in Expo Go (for SDK 58) on the simulator.

## Steps

1. Tap **Open modal**. The Modal slides up and the status reads
   `Modal visible: yes, onShow: 1`. Tap **Close modal**.
2. Tap **Open sheet**.
3. In the sheet, tap **Open modal**.
4. Tap **Close sheet**, then tap **Open sheet**.

**Open sheet and modal together** sets both in one update, while the sheet is
still animating in. Reload the app before trying it.

## Expected

Step 3 presents the Modal over the sheet, and `onShow` fires.

## Actual

Step 3: nothing shows. The status reads `Modal visible: yes, onShow: 1` (no new
`onShow`), and UIKit logs the warning above (in the Xcode console, or with
`xcrun simctl spawn booted log stream --predicate 'eventMessage CONTAINS "Attempt to present"'`).

Step 4: the sheet doesn't open. No button on the screen responds any more.

**Open sheet and modal together** shows the sheet but not the Modal, with the
same warning.

Seen in Expo Go 58.0.9 on an iPhone 16 Pro Max simulator (iOS 18.6), and in a
development build with the same versions.
