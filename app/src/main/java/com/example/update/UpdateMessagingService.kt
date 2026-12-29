package com.example.update

import android.content.Context
import com.google.firebase.messaging.FirebaseMessaging
import com.google.firebase.messaging.FirebaseMessagingService
import com.google.firebase.messaging.RemoteMessage

/**
 * Turant update alert (FCM push, muft — Firebase Spark, koi card/bill nahi).
 * Release bante hi GitHub Actions "app_updates" topic par sandesh bhejta
 * hai; yahan phone ki chuni bhasha me notification dikhta hai, tap par
 * Update section khulta hai.
 *
 * Sachhi baat: push tabhi chalega jab owner Firebase console se service
 * account key banakar GitHub secret me rakhega (FIREBASE-SETUP.md). Tab
 * tak launch jaanch + 12 ghante wali peeche ki jaanch alert deti rahegi.
 * Sandesh me sirf version hota hai — koi niji jaankari nahi jaati.
 */
object UpdatePush {
    const val TOPIC = "app_updates"

    fun subscribe(context: Context) {
        runCatching {
            FirebaseMessaging.getInstance().subscribeToTopic(TOPIC)
        }
        // context sirf aage ke upyog ke liye rakha hai; topic subscription
        // ko koi niji jaankari nahi chahiye.
        @Suppress("UNUSED_EXPRESSION")
        context
    }
}

class UpdateMessagingService : FirebaseMessagingService() {
    override fun onMessageReceived(message: RemoteMessage) {
        val version = message.data["version"]?.trim().orEmpty()
        if (version.isBlank()) return
        if (!AppUpdateLogic.isNewer(version, AppUpdate.currentVersion())) return
        val prefs = getSharedPreferences(AppUpdate.PREFS, Context.MODE_PRIVATE)
        val lang = prefs.getString("app_lang", "hinglish") ?: "hinglish"
        AppUpdate.notifyUpdate(
            this,
            UpdateInfo(
                version = version,
                apkUrl = "",
                releaseUrl = AppUpdateLogic.RELEASES_PAGE,
                sizeBytes = 0L
            ),
            lang
        )
    }

    override fun onNewToken(token: String) {
        // Topic wala bandobast hai, token kahin bhejna nahi hai.
        UpdatePush.subscribe(this)
    }
}
