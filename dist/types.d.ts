export type AuthHeader = {
    key: string;
    value: string;
};
export interface SetUserOptions {
    /** Your Beams auth URL that returns a Beams token for the given userId */
    authUrl: string;
    /** Optional additional headers to include when your server authenticates */
    headers?: AuthHeader[];
}
export interface PusherBeamsModule {
    /** Initialize Beams with your Instance ID */
    start(instanceId: string): Promise<void>;
    /** iOS only: request notification permission + register for APNs */
    registerForRemoteNotificationsIOS(): Promise<boolean>;
    /** Subscribe the device to an interest */
    addDeviceInterest(interest: string): Promise<void>;
    /** Unsubscribe the device from an interest */
    removeDeviceInterest(interest: string): Promise<void>;
    /** Replace interests with given list */
    setDeviceInterests(interests: string[]): Promise<void>;
    /** Get all current interests */
    getDeviceInterests(): Promise<string[]>;
    /** Remove all interests */
    clearDeviceInterests(): Promise<void>;
    /** Associate user to device; token will be fetched via your authUrl */
    setUser(userId: string, options: SetUserOptions): Promise<void>;
    /** Clear user association and all state */
    clearAllState(): Promise<void>;
}
export type NotificationEvent = {
    type: 'notification_received';
    payload: Record<string, any>;
} | {
    type: 'notification_opened';
    payload: Record<string, any>;
};
