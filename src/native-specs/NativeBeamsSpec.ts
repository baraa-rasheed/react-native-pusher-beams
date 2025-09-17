import type {TurboModule} from 'react-native';
import {TurboModuleRegistry} from 'react-native';

export interface Spec extends TurboModule {
  start(instanceId: string): Promise<void>;
  registerForRemoteNotificationsIOS(): Promise<boolean>;
  addDeviceInterest(interest: string): Promise<void>;
  removeDeviceInterest(interest: string): Promise<void>;
  setDeviceInterests(interests: string[]): Promise<void>;
  getDeviceInterests(): Promise<string[]>;
  clearDeviceInterests(): Promise<void>;
  setUser(userId: string, options: {authUrl: string; headers?: {key: string; value: string}[]}): Promise<void>;
  clearAllState(): Promise<void>;
}

export default TurboModuleRegistry.getEnforcing<Spec>('RNBeamsModule');
