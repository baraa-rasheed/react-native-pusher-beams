package com.reactnativepusherbeams

import com.facebook.react.bridge.*
import com.pusher.pushnotifications.PushNotifications
import com.pusher.pushnotifications.PushNotificationsInstance
import com.pusher.pushnotifications.auth.BeamsTokenProvider
import com.pusher.pushnotifications.auth.TokenProvider

class RNBeamsModule(private val reactCtx: ReactApplicationContext) : ReactContextBaseJavaModule(reactCtx) {
  private var beams: PushNotificationsInstance? = null

  override fun getName() = "RNBeamsModule"

  @ReactMethod
  fun start(instanceId: String, promise: Promise) {
    try {
      beams = PushNotifications.start(reactCtx, instanceId)
      promise.resolve(null)
    } catch (e: Exception) {
      promise.reject("beams_start_error", e)
    }
  }

  @ReactMethod
  fun addDeviceInterest(interest: String, promise: Promise) {
    try { PushNotifications.addDeviceInterest(reactCtx, interest); promise.resolve(null) } catch (e: Exception) { promise.reject("beams_interest_add", e) }
  }

  @ReactMethod
  fun removeDeviceInterest(interest: String, promise: Promise) {
    try { PushNotifications.removeDeviceInterest(reactCtx, interest); promise.resolve(null) } catch (e: Exception) { promise.reject("beams_interest_remove", e) }
  }

  @ReactMethod
  fun setDeviceInterests(interests: ReadableArray, promise: Promise) {
    try {
      val list = mutableListOf<String>()
      for (i in 0 until interests.size()) interests.getString(i)?.let { list.add(it) }
      PushNotifications.setDeviceInterests(reactCtx, list)
      promise.resolve(null)
    } catch (e: Exception) { promise.reject("beams_interest_set", e) }
  }

  @ReactMethod
  fun getDeviceInterests(promise: Promise) {
    try {
      val set = PushNotifications.getDeviceInterests(reactCtx)
      val arr = Arguments.createArray()
      set.forEach { arr.pushString(it) }
      promise.resolve(arr)
    } catch (e: Exception) { promise.reject("beams_interest_get", e) }
  }

  @ReactMethod
  fun clearDeviceInterests(promise: Promise) {
    try { PushNotifications.clearDeviceInterests(reactCtx); promise.resolve(null) } catch (e: Exception) { promise.reject("beams_interest_clear", e) }
  }

  @ReactMethod
  fun setUser(userId: String, options: ReadableMap, promise: Promise) {
    try {
      val authUrl = if (options.hasKey("authUrl")) options.getString("authUrl") else null
      if (authUrl.isNullOrBlank()) { promise.reject("beams_auth_missing", "options.authUrl is required"); return }
      val headersArr = if (options.hasKey("headers")) options.getArray("headers") else null
      val headers = mutableMapOf<String, String>()
      if (headersArr != null) {
        for (i in 0 until headersArr.size()) {
          val h = headersArr.getMap(i)
          if (h != null && h.hasKey("key") && h.hasKey("value")) headers[h.getString("key")!!] = h.getString("value")!!
        }
      }
      val provider: TokenProvider = BeamsTokenProvider(authUrl) {
        val map = mutableMapOf<String, String>()
        map.putAll(headers)
        map["user_id"] = userId
        map
      }
      PushNotifications.setUserId(reactCtx, userId, provider) {
        promise.resolve(null)
      }
    } catch (e: Exception) { promise.reject("beams_set_user_error", e) }
  }

  @ReactMethod
  fun clearAllState(promise: Promise) {
    try { PushNotifications.clearAllState(reactCtx); promise.resolve(null) } catch (e: Exception) { promise.reject("beams_clear_state", e) }
  }
}
