# react-native-pusher-beams

React Native wrapper for **Pusher Beams** (iOS & Android).

## Install

```sh
npm i react-native-pusher-beams
# or
yarn add react-native-pusher-beams
```

### iOS
- Add `pod 'PushNotifications'` to your Podfile and `pod install`.
- Enable Push Notifications & Remote notifications background mode.
- Forward AppDelegate callbacks as shown in the iOS section.

### Android
- Configure Firebase (FCM). Add `google-services.json` to your app.
- Ensure `com.pusher:push-notifications-android` and `firebase-messaging` are available (handled by this module).
- Request the `POST_NOTIFICATIONS` runtime permission on Android 13+.

## API
See `src/types.ts`.

## Example
```ts
import * as Beams from 'react-native-pusher-beams';
await Beams.start('<INSTANCE_ID>');
await Beams.addDeviceInterest('hello');
```

## License
MIT
