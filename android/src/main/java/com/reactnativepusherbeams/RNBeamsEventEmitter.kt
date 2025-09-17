package com.reactnativepusherbeams

import com.facebook.react.bridge.*
import com.facebook.react.modules.core.DeviceEventManagerModule

class RNBeamsEventEmitter(private val reactCtx: ReactApplicationContext) : ReactContextBaseJavaModule(reactCtx) {
  override fun getName() = "RNBeamsEventEmitter"

  fun emit(eventName: String, params: WritableMap) {
    reactCtx.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java).emit(eventName, params)
  }

  @ReactMethod
  fun addListener(eventName: String) { /* Required for RN event emitter */ }

  @ReactMethod
  fun removeListeners(count: Int) { /* Required for RN event emitter */ }
}
