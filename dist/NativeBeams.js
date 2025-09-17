import { NativeEventEmitter, NativeModules, Platform } from 'react-native';
const LINKING_ERROR = `The package 'react-native-pusher-beams' doesn't seem to be linked. Make sure:\n\n` +
    Platform.select({
        ios: "- You have run 'pod install' in the ios directory\n",
        default: ''
    }) +
    '- You rebuilt the app after installing the package\n' +
    '- You are not using Expo Go (bare/DevClient is fine).\n';
const Beams = NativeModules.RNBeamsModule;
if (!Beams)
    throw new Error(LINKING_ERROR);
export const BeamsEvents = new NativeEventEmitter(NativeModules.RNBeamsEventEmitter);
export const start = (instanceId) => Beams.start(instanceId);
export const registerForRemoteNotificationsIOS = () => Beams.registerForRemoteNotificationsIOS();
export const addDeviceInterest = (interest) => Beams.addDeviceInterest(interest);
export const removeDeviceInterest = (interest) => Beams.removeDeviceInterest(interest);
export const setDeviceInterests = (interests) => Beams.setDeviceInterests(interests);
export const getDeviceInterests = () => Beams.getDeviceInterests();
export const clearDeviceInterests = () => Beams.clearDeviceInterests();
export const setUser = (userId, options) => Beams.setUser(userId, options);
export const clearAllState = () => Beams.clearAllState();
