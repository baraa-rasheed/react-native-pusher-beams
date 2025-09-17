import { NativeEventEmitter, NativeModules, Platform } from 'react-native';
import type { NotificationEvent, PusherBeamsModule, SetUserOptions } from './types';

const LINKING_ERROR =
  `The package 'react-native-pusher-beams' doesn't seem to be linked. Make sure:\n\n` +
  Platform.select({
    ios: "- You have run 'pod install' in the ios directory\n",
    default: ''
  }) +
  '- You rebuilt the app after installing the package\n' +
  '- You are not using Expo Go (bare/DevClient is fine).\n';

const Beams = NativeModules.RNBeamsModule as PusherBeamsModule | undefined;
if (!Beams) throw new Error(LINKING_ERROR);

export const BeamsEvents = new NativeEventEmitter(NativeModules.RNBeamsEventEmitter);

export const start = (instanceId: string) => Beams!.start(instanceId);
export const registerForRemoteNotificationsIOS = () => Beams!.registerForRemoteNotificationsIOS();
export const addDeviceInterest = (interest: string) => Beams!.addDeviceInterest(interest);
export const removeDeviceInterest = (interest: string) => Beams!.removeDeviceInterest(interest);
export const setDeviceInterests = (interests: string[]) => Beams!.setDeviceInterests(interests);
export const getDeviceInterests = () => Beams!.getDeviceInterests();
export const clearDeviceInterests = () => Beams!.clearDeviceInterests();
export const setUser = (userId: string, options: SetUserOptions) => Beams!.setUser(userId, options);
export const clearAllState = () => Beams!.clearAllState();

export type { NotificationEvent, SetUserOptions } from './types';
