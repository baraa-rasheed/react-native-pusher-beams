package com.reactnativepusherbeams

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import com.facebook.react.ReactApplication
import com.facebook.react.bridge.Arguments

class RNBeamsReceiver : BroadcastReceiver() {
  override fun onReceive(context: Context, intent: Intent) {
    val app = context.applicationContext as ReactApplication
    val host = app.reactNativeHost
    val reactInst = host.reactInstanceManager.currentReactContext
    val emitter = reactInst?.getNativeModule(RNBeamsEventEmitter::class.java)
    val map = Arguments.createMap()
    val extras = intent.extras ?: return
    for (key in extras.keySet()) {
      map.putString(key, extras.get(key)?.toString())
    }
    emitter?.emit("notification_opened", map)
  }
}
