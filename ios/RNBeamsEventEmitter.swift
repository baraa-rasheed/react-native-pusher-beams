import Foundation
import React

@objc(RNBeamsEventEmitter)
class RNBeamsEventEmitter: RCTEventEmitter {
  override static func requiresMainQueueSetup() -> Bool { true }
  override func supportedEvents() -> [String]! {
    return ["notification_received", "notification_opened"]
  }
  @objc func emit(_ name: String, body: [String: Any]) {
    sendEvent(withName: name, body: body)
  }
}
