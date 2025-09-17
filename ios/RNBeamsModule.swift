import Foundation
import React
import UserNotifications
import PushNotifications // Pusher Beams iOS SDK

@objc(RNBeamsModule)
class RNBeamsModule: NSObject {
  private var beams: PushNotifications!

  @objc static func requiresMainQueueSetup() -> Bool { true }

  @objc func start(_ instanceId: NSString, resolver resolve: RCTPromiseResolveBlock, rejecter reject: RCTPromiseRejectBlock) {
    DispatchQueue.main.async {
      self.beams = PushNotifications.shared
      do {
        try self.beams.start(instanceId: instanceId as String)
        try self.beams.registerForRemoteNotifications()
        resolve(nil)
      } catch let error {
        reject("beams_start_error", "Failed to start Beams", error)
      }
    }
  }

  @objc func registerForRemoteNotificationsIOS(_ resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .badge, .sound]) { granted, err in
      if let err = err { reject("perm_error", "Permission request failed", err); return }
      DispatchQueue.main.async { UIApplication.shared.registerForRemoteNotifications() }
      resolve(granted)
    }
  }

  @objc func addDeviceInterest(_ interest: NSString, resolver resolve: RCTPromiseResolveBlock, rejecter reject: RCTPromiseRejectBlock) {
    self.beams.addDeviceInterest(interest as String) { _ in resolve(nil) }
  }

  @objc func removeDeviceInterest(_ interest: NSString, resolver resolve: RCTPromiseResolveBlock, rejecter reject: RCTPromiseRejectBlock) {
    self.beams.removeDeviceInterest(interest as String) { _ in resolve(nil) }
  }

  @objc func setDeviceInterests(_ interests: [NSString], resolver resolve: RCTPromiseResolveBlock, rejecter reject: RCTPromiseRejectBlock) {
    self.beams.setDeviceInterests(interests as! [String]) { _ in resolve(nil) }
  }

  @objc func getDeviceInterests(_ resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    self.beams.getDeviceInterests { interests in
      resolve(interests)
    }
  }

  @objc func clearDeviceInterests(_ resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    self.beams.clearDeviceInterests { _ in resolve(nil) }
  }

  @objc func setUser(_ userId: NSString, options: NSDictionary, resolver resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    guard let authUrl = options["authUrl"] as? String else {
      reject("beams_auth_missing", "options.authUrl is required", nil); return
    }
    let headersArr = options["headers"] as? [[String: String]] ?? []
    var headers: [String: String] = [:]
    for h in headersArr { if let k = h["key"], let v = h["value"] { headers[k] = v } }

    let tokenProvider = BeamsTokenProvider(authURL: URL(string: authUrl)!) { () -> BeamsTokenProviderRequest in
      return BeamsTokenProviderRequest(
        headers: headers,
        queryParams: ["user_id": userId as String]
      )
    }
    self.beams.setUserId(userId as String, tokenProvider: tokenProvider) { error in
      if let error = error { reject("beams_set_user_error", "Failed to set user", error) } else { resolve(nil) }
    }
  }

  @objc func clearAllState(_ resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    self.beams.clearAllState { _ in resolve(nil) }
  }
}

// MARK: - AppDelegate helpers (add to your AppDelegate)
// Forward APNs token to Beams
@objc public class RNBeamsAppDelegate: NSObject {
  @objc public static func didRegisterForRemoteNotifications(deviceToken: Data) {
    PushNotifications.shared.registerDeviceToken(deviceToken)
  }

  @objc public static func didReceiveNotification(userInfo: [AnyHashable: Any]) {
    // Foreground delivery: emit to JS
    // This assumes RN root is mounted and an event emitter module is available.
    // It's fine to no-op if not mounted yet.
    // NOTE: Accessing bridge from here depends on app structure; adapt as needed.
    // For basic scaffolds, delivering through NotificationCenter + JS listener is common.
  }
}
