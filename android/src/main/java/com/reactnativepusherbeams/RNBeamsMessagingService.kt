package com.reactnativepusherbeams

import android.util.Log
import com.google.firebase.messaging.FirebaseMessagingService
import com.google.firebase.messaging.RemoteMessage

class RNBeamsMessagingService : FirebaseMessagingService() {
  override fun onMessageReceived(message: RemoteMessage) {
    super.onMessageReceived(message)
    Log.d("RNBeams", "Message received: ${message.data}")
    // Beams SDK will show the notification by default when app is backgrounded.
    // If foreground and you want to emit to JS, consider a Headless JS task or a Broadcast to RNBeamsReceiver.
  }
}
