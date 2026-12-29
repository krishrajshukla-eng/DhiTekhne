package com.example.update

import android.content.Context
import android.content.Intent
import android.net.Uri
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.unit.dp
import com.example.ui.L10n
import kotlinx.coroutines.launch

/**
 * Update alert + Update section ki screen. Teen bhasha yahi se chuni jaati
 * hai (English / Hinglish / भाषा), taaki ye hissa hamesha chuni bhasha me
 * dikhe. Professional shabdavali, koi jhootha daava nahi: Android ek baar
 * Install dabane ko kahega, ye saaf likha hai.
 */
private fun uText(key: String): String {
    val lang = L10n.lang
    val table = mapOf(
        "title" to Triple(
            "App update available",
            "Naya update uplabdh hai",
            "नया update उपलब्ध है"
        ),
        "section" to Triple("App Update", "App Update", "App Update"),
        "body" to Triple(
            "A new version of DhiTekhne is ready. Update inside the app — no need to download from a website again. Android will ask you to tap Install once; your login and progress stay safe.",
            "DhiTekhne ka naya version taiyaar hai. App ke andar hi update karo — website se dobara download karne ki zaroorat nahi. Android ek baar Install dabane ko kahega; login aur progress surakshit rahenge.",
            "DhiTekhne का नया version तैयार है। App के अंदर ही update कीजिए — website से दोबारा download करने की ज़रूरत नहीं। Android एक बार Install दबाने को कहेगा; login और progress सुरक्षित रहेंगे।"
        ),
        "update_now" to Triple("Update now", "Abhi update karo", "अभी update कीजिए"),
        "later" to Triple("Later", "Baad me", "बाद में"),
        "close" to Triple("Close", "Band karo", "बंद कीजिए"),
        "current" to Triple("Current version", "Abhi ka version", "अभी का version"),
        "latest" to Triple("Latest version", "Sabse naya version", "सबसे नया version"),
        "checking" to Triple(
            "Checking for update…",
            "Update jaanch rahe hain…",
            "Update जाँच रहे हैं…"
        ),
        "check" to Triple(
            "Check for update",
            "Update jaancho",
            "Update जाँचिए"
        ),
        "up_to_date" to Triple(
            "You are on the latest version.",
            "Aap latest version par hain.",
            "आप latest version पर हैं।"
        ),
        "download_install" to Triple(
            "Download and install update",
            "Update download karke install karo",
            "Update download करके install कीजिए"
        ),
        "downloading" to Triple(
            "Downloading update…",
            "Update download ho raha hai…",
            "Update download हो रहा है…"
        ),
        "download_failed" to Triple(
            "The update could not be downloaded. Please check your internet and try again, or open the releases page.",
            "Update download nahi ho paya. Internet jaanch karke phir koshish karo, ya releases page kholo.",
            "Update download नहीं हो पाया। Internet जाँच करके फिर कोशिश कीजिए, या releases page खोलिए।"
        ),
        "check_failed" to Triple(
            "Could not check for an update right now. Please check your internet and try again.",
            "Abhi update jaanch nahi ho payi. Internet jaanch karke phir koshish karo.",
            "अभी update जाँच नहीं हो पाई। Internet जाँच करके फिर कोशिश कीजिए।"
        ),
        "open_releases" to Triple(
            "Open releases page",
            "Releases page kholo",
            "Releases page खोलिए"
        ),
        "allow_install" to Triple(
            "Android needs your permission to install updates from DhiTekhne. Allow it once in Settings, then come back and tap Download again.",
            "DhiTekhne se update install karne ke liye Android ko tumhari anumati chahiye. Settings me ek baar anumati do, phir wapas aakar Download dabao.",
            "DhiTekhne से update install करने के लिए Android को आपकी अनुमति चाहिए। Settings में एक बार अनुमति दीजिए, फिर वापस आकर Download दबाइए।"
        ),
        "open_settings" to Triple(
            "Open install permission settings",
            "Install anumati ki setting kholo",
            "Install अनुमति की setting खोलिए"
        ),
        "notif_on" to Triple(
            "Turn on update notifications",
            "Update notification on karo",
            "Update notification on कीजिए"
        ),
        "notif_note" to Triple(
            "When a new update arrives, you will get an alert in the app and a notification on your phone.",
            "Naya update aate hi app me alert aur phone par notification milega.",
            "नया update आते ही app में alert और phone पर notification मिलेगा।"
        ),
        "size" to Triple("Size", "Aakaar", "आकार")
    )
    val triple = table[key] ?: return key
    return when (lang) {
        "english" -> triple.first
        "hindi" -> triple.third
        else -> triple.second
    }
}

/** Launch par turant bada alert. Baad me dabane par us version ke liye dobara nahi. */
@Composable
fun AppUpdateAlert(
    info: UpdateInfo,
    onUpdateNow: () -> Unit,
    onLater: () -> Unit
) {
    AlertDialog(
        onDismissRequest = onLater,
        title = { Text(uText("title")) },
        text = {
            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Text(
                    uText("current") + ": " + AppUpdate.currentVersion() +
                        "  →  " + uText("latest") + ": " + info.version,
                    style = MaterialTheme.typography.titleSmall
                )
                Text(uText("body"))
            }
        },
        confirmButton = {
            Button(
                onClick = onUpdateNow,
                modifier = Modifier.testTag("update_alert_now")
            ) { Text(uText("update_now")) }
        },
        dismissButton = {
            TextButton(
                onClick = onLater,
                modifier = Modifier.testTag("update_alert_later")
            ) { Text(uText("later")) }
        }
    )
}

/**
 * Permanent Update section (three-dot menu / Settings se khulta hai):
 * abhi ka version, sabse naya version, jaanch, download progress ke saath,
 * phir Android installer. Galti par sachha sandesh + releases page ka raasta.
 */
@Composable
fun AppUpdateSectionDialog(
    initialInfo: UpdateInfo?,
    onInfoFound: (UpdateInfo) -> Unit,
    onRequestNotificationPermission: () -> Unit,
    onClose: () -> Unit
) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    var info by remember { mutableStateOf(initialInfo) }
    var checking by remember { mutableStateOf(false) }
    var checkFailed by remember { mutableStateOf(false) }
    var downloading by remember { mutableStateOf(false) }
    var progress by remember { mutableIntStateOf(0) }
    var downloadFailed by remember { mutableStateOf(false) }
    var needsInstallPermission by remember { mutableStateOf(false) }
    var notifGranted by remember {
        mutableStateOf(AppUpdate.hasNotificationPermission(context))
    }

    fun runCheck() {
        if (checking) return
        checking = true
        checkFailed = false
        scope.launch {
            val found = AppUpdate.checkLatest()
            checking = false
            if (found == null) {
                checkFailed = true
            } else {
                info = found
                onInfoFound(found)
                val prefs = context.getSharedPreferences(
                    AppUpdate.PREFS, Context.MODE_PRIVATE
                )
                prefs.edit()
                    .putLong(AppUpdate.KEY_LAST_CHECK, System.currentTimeMillis())
                    .apply()
            }
        }
    }

    AlertDialog(
        onDismissRequest = onClose,
        title = { Text(uText("section")) },
        text = {
            Column(
                modifier = Modifier.verticalScroll(rememberScrollState()),
                verticalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                Text(uText("current") + ": " + AppUpdate.currentVersion())
                val latest = info
                if (latest != null) {
                    Text(uText("latest") + ": " + latest.version)
                    if (latest.sizeBytes > 0) {
                        val mb = latest.sizeBytes / (1024.0 * 1024.0)
                        Text(uText("size") + ": " + String.format("%.1f", mb) + " MB")
                    }
                }
                Text(
                    uText("notif_note"),
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
                if (checking) Text(uText("checking"))
                if (checkFailed) Text(
                    uText("check_failed"),
                    color = MaterialTheme.colorScheme.error
                )
                if (latest != null &&
                    !AppUpdateLogic.isNewer(latest.version, AppUpdate.currentVersion())
                ) {
                    Text(uText("up_to_date"))
                }
                if (downloading) {
                    Text(uText("downloading") + " " + progress + "%")
                    LinearProgressIndicator(
                        progress = { progress / 100f },
                        modifier = Modifier.fillMaxWidth()
                    )
                }
                if (downloadFailed) {
                    Text(
                        uText("download_failed"),
                        color = MaterialTheme.colorScheme.error
                    )
                    OutlinedButton(
                        onClick = {
                            runCatching {
                                context.startActivity(
                                    Intent(
                                        Intent.ACTION_VIEW,
                                        Uri.parse(AppUpdateLogic.RELEASES_PAGE)
                                    )
                                )
                            }
                        },
                        modifier = Modifier.fillMaxWidth()
                    ) { Text(uText("open_releases")) }
                }
                if (needsInstallPermission) {
                    Text(uText("allow_install"))
                    OutlinedButton(
                        onClick = { AppUpdate.openInstallPermissionSettings(context) },
                        modifier = Modifier.fillMaxWidth()
                            .testTag("update_install_permission_settings")
                    ) { Text(uText("open_settings")) }
                }
                if (latest != null &&
                    AppUpdateLogic.isNewer(latest.version, AppUpdate.currentVersion())
                ) {
                    Button(
                        onClick = {
                            if (!AppUpdate.canInstall(context)) {
                                needsInstallPermission = true
                                return@Button
                            }
                            if (downloading) return@Button
                            downloading = true
                            downloadFailed = false
                            progress = 0
                            scope.launch {
                                val apk = AppUpdate.downloadApk(context, latest) { p ->
                                    progress = p
                                }
                                downloading = false
                                if (apk == null || !AppUpdate.launchInstaller(context, apk)) {
                                    downloadFailed = true
                                }
                            }
                        },
                        enabled = !downloading,
                        modifier = Modifier.fillMaxWidth()
                            .testTag("update_download_install")
                    ) { Text(uText("download_install")) }
                }
                OutlinedButton(
                    onClick = { runCheck() },
                    enabled = !checking && !downloading,
                    modifier = Modifier.fillMaxWidth().testTag("update_check")
                ) { Text(uText("check")) }
                if (!notifGranted) {
                    OutlinedButton(
                        onClick = {
                            onRequestNotificationPermission()
                            notifGranted =
                                AppUpdate.hasNotificationPermission(context)
                        },
                        modifier = Modifier.fillMaxWidth()
                            .testTag("update_notification_on")
                    ) { Text(uText("notif_on")) }
                }
            }
        },
        confirmButton = {
            TextButton(onClick = onClose) { Text(uText("close")) }
        }
    )
}
