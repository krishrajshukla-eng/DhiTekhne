package com.example.update

import android.Manifest
import android.annotation.SuppressLint
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import android.provider.Settings
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import androidx.core.content.ContextCompat
import androidx.core.content.FileProvider
import androidx.work.Constraints
import androidx.work.CoroutineWorker
import androidx.work.ExistingPeriodicWorkPolicy
import androidx.work.NetworkType
import androidx.work.PeriodicWorkRequestBuilder
import androidx.work.WorkManager
import androidx.work.WorkerParameters
import com.example.BuildConfig
import com.example.MainActivity
import com.example.R
import java.io.File
import java.net.HttpURLConnection
import java.net.URL
import java.util.concurrent.TimeUnit
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONObject

/**
 * App ke andar update (levantine, 2026-12-29): baar-baar website/GitHub se
 * download karne ka jhanjhat khatm. App khud taaza release jaanchta hai,
 * update mile to turant alert + notification, aur wahi se download karke
 * Android installer kholta hai. Android ek baar Install dabane ko kahega —
 * chup-chaap install ka daava kabhi nahi.
 *
 * Suraksha: download sirf is repo ke GitHub release asset se. Wahi signing
 * key hone se Android khud jaanchta hai ki update asal DhiTekhne ka hai;
 * alag key wala APK install nahi hoga. Koi paid service, analytics ya
 * tracking nahi — sirf public GitHub API, bina token.
 */
data class UpdateInfo(
    val version: String,
    val apkUrl: String,
    val releaseUrl: String,
    val sizeBytes: Long
)

object AppUpdateLogic {
    const val LATEST_RELEASE_API =
        "https://api.github.com/repos/krishrajshukla-eng/DhiTekhne/releases/latest"
    const val RELEASES_PAGE = "https://github.com/krishrajshukla-eng/DhiTekhne/releases"
    private const val RELEASE_DOWNLOAD_PREFIX =
        "/krishrajshukla-eng/DhiTekhne/releases/download/"

    /** "v2.0.30" / "2.0.30" -> [2, 0, 30]; galat format par khaali list. */
    fun parseVersion(raw: String): List<Int> {
        val cleaned = raw.trim().removePrefix("v").removePrefix("V")
        if (cleaned.isBlank()) return emptyList()
        val parts = cleaned.split(".")
        val numbers = parts.map { part ->
            part.takeWhile { it.isDigit() }.toIntOrNull() ?: return emptyList()
        }
        return numbers
    }

    fun isNewer(latest: String, current: String): Boolean {
        val a = parseVersion(latest)
        val b = parseVersion(current)
        if (a.isEmpty() || b.isEmpty()) return false
        val len = maxOf(a.size, b.size)
        for (i in 0 until len) {
            val x = a.getOrElse(i) { 0 }
            val y = b.getOrElse(i) { 0 }
            if (x != y) return x > y
        }
        return false
    }

    /**
     * Sirf is repo ke release asset ka URL chalega. GitHub download ko
     * objects.githubusercontent.com par redirect karta hai, isliye download
     * ke dauraan wahi ek host aur manzoor hai.
     */
    fun isAllowedApkUrl(raw: String): Boolean {
        val url = runCatching { URL(raw) }.getOrNull() ?: return false
        if (url.protocol != "https") return false
        return url.host == "github.com" &&
            url.path.startsWith(RELEASE_DOWNLOAD_PREFIX) &&
            url.path.endsWith(".apk", ignoreCase = true)
    }

    fun isAllowedRedirectUrl(raw: String): Boolean {
        if (isAllowedApkUrl(raw)) return true
        val url = runCatching { URL(raw) }.getOrNull() ?: return false
        return url.protocol == "https" && url.host == "objects.githubusercontent.com"
    }
}

object AppUpdate {
    const val PREFS = "df_settings"
    const val KEY_LAST_CHECK = "update_last_check_ms"
    const val KEY_DISMISSED = "update_dismissed_version"
    const val KEY_NOTIFIED = "update_notified_version"
    const val KEY_NOTIF_ASKED = "update_notif_permission_asked"
    const val EXTRA_OPEN_UPDATE = "open_update_section"
    private const val CHANNEL_ID = "dhitekhne_updates"
    private const val NOTIFICATION_ID = 20261229

    fun currentVersion(): String = BuildConfig.VERSION_NAME

    /** Taaza release jaancho. Internet/API dikkat par null — jhootha alert nahi. */
    suspend fun checkLatest(): UpdateInfo? = withContext(Dispatchers.IO) {
        runCatching {
            val conn = (URL(AppUpdateLogic.LATEST_RELEASE_API).openConnection()
                as HttpURLConnection).apply {
                connectTimeout = 10_000
                readTimeout = 10_000
                setRequestProperty("Accept", "application/vnd.github+json")
                setRequestProperty("User-Agent", "DhiTekhne-Android")
            }
            try {
                if (conn.responseCode != 200) return@runCatching null
                val body = conn.inputStream.bufferedReader().use { it.readText() }
                val json = JSONObject(body)
                val tag = json.optString("tag_name")
                val version = tag.trim().removePrefix("v").removePrefix("V")
                if (AppUpdateLogic.parseVersion(version).isEmpty()) return@runCatching null
                val assets = json.optJSONArray("assets") ?: return@runCatching null
                for (i in 0 until assets.length()) {
                    val asset = assets.optJSONObject(i) ?: continue
                    val name = asset.optString("name")
                    val url = asset.optString("browser_download_url")
                    if (name.endsWith(".apk", ignoreCase = true) &&
                        AppUpdateLogic.isAllowedApkUrl(url)
                    ) {
                        return@runCatching UpdateInfo(
                            version = version,
                            apkUrl = url,
                            releaseUrl = json.optString("html_url")
                                .ifBlank { AppUpdateLogic.RELEASES_PAGE },
                            sizeBytes = asset.optLong("size", 0L)
                        )
                    }
                }
                null
            } finally {
                conn.disconnect()
            }
        }.getOrNull()
    }

    /**
     * APK app ke cache me download karo, progress (0..100) batate hue.
     * Redirect haath se jaancha jata hai taaki download manzoor host se
     * bahar na jaaye. Size jaancha jata hai; khaali/adhoori file par null.
     */
    suspend fun downloadApk(
        context: Context,
        info: UpdateInfo,
        onProgress: (Int) -> Unit
    ): File? = withContext(Dispatchers.IO) {
        if (!AppUpdateLogic.isAllowedApkUrl(info.apkUrl)) return@withContext null
        runCatching {
            var url = info.apkUrl
            var conn: HttpURLConnection? = null
            for (hop in 0..5) {
                val c = (URL(url).openConnection() as HttpURLConnection).apply {
                    connectTimeout = 15_000
                    readTimeout = 30_000
                    instanceFollowRedirects = false
                    setRequestProperty("User-Agent", "DhiTekhne-Android")
                }
                val code = c.responseCode
                if (code in 301..308) {
                    val next = c.getHeaderField("Location") ?: run {
                        c.disconnect(); return@runCatching null
                    }
                    c.disconnect()
                    if (!AppUpdateLogic.isAllowedRedirectUrl(next)) return@runCatching null
                    url = next
                } else if (code == 200) {
                    conn = c
                    break
                } else {
                    c.disconnect()
                    return@runCatching null
                }
            }
            val connection = conn ?: return@runCatching null
            try {
                val dir = File(context.cacheDir, "updates").apply { mkdirs() }
                val out = File(dir, "DhiTekhne-Android.apk")
                val total = if (info.sizeBytes > 0) info.sizeBytes
                    else connection.contentLengthLong
                var done = 0L
                connection.inputStream.use { input ->
                    out.outputStream().use { output ->
                        val buffer = ByteArray(64 * 1024)
                        while (true) {
                            val read = input.read(buffer)
                            if (read < 0) break
                            output.write(buffer, 0, read)
                            done += read
                            if (total > 0) {
                                withContext(Dispatchers.Main) {
                                    onProgress(((done * 100) / total).toInt().coerceIn(0, 100))
                                }
                            }
                        }
                    }
                }
                if (out.length() <= 0L) {
                    out.delete()
                    return@runCatching null
                }
                if (info.sizeBytes > 0 && out.length() != info.sizeBytes) {
                    out.delete()
                    return@runCatching null
                }
                out
            } finally {
                connection.disconnect()
            }
        }.getOrNull()
    }

    fun canInstall(context: Context): Boolean =
        Build.VERSION.SDK_INT < Build.VERSION_CODES.O ||
            context.packageManager.canRequestPackageInstalls()

    /** Android installer kholo; Install dabana user ke haath me rehta hai. */
    fun launchInstaller(context: Context, apk: File): Boolean = runCatching {
        val uri = FileProvider.getUriForFile(
            context, context.packageName + ".fileprovider", apk
        )
        val intent = Intent(Intent.ACTION_VIEW).apply {
            setDataAndType(uri, "application/vnd.android.package-archive")
            addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        }
        context.startActivity(intent)
        true
    }.getOrDefault(false)

    /** "Is app se install ki anumati" wali Android setting kholo. */
    fun openInstallPermissionSettings(context: Context): Boolean = runCatching {
        val intent = Intent(
            Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
            Uri.parse("package:" + context.packageName)
        ).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        context.startActivity(intent)
        true
    }.getOrDefault(false)

    fun hasNotificationPermission(context: Context): Boolean =
        Build.VERSION.SDK_INT < 33 ||
            ContextCompat.checkSelfPermission(
                context, Manifest.permission.POST_NOTIFICATIONS
            ) == PackageManager.PERMISSION_GRANTED

    /**
     * Update notification. Ek version ke liye ek hi baar — baar-baar
     * pareshan nahi. Tap karne par app ka Update section khulta hai.
     */
    // Anumati upar hasNotificationPermission se jaanchi jaati hai;
    // lint helper ke andar ki jaanch nahi pehchanta.
    @SuppressLint("MissingPermission")
    fun notifyUpdate(context: Context, info: UpdateInfo, lang: String): Boolean {
        val prefs = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
        if (prefs.getString(KEY_NOTIFIED, "") == info.version) return false
        if (!hasNotificationPermission(context)) return false
        val (title, body) = when (lang) {
            "english" -> "DhiTekhne update available" to
                "Version ${info.version} is ready. Tap to update inside the app."
            "hindi" -> "DhiTekhne का नया update उपलब्ध है" to
                "Version ${info.version} तैयार है। App के अंदर update करने के लिए tap कीजिए।"
            else -> "DhiTekhne ka naya update uplabdh hai" to
                "Version ${info.version} taiyaar hai. App ke andar update karne ke liye tap karo."
        }
        val manager = context.getSystemService(NotificationManager::class.java)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            manager?.createNotificationChannel(
                NotificationChannel(
                    CHANNEL_ID,
                    when (lang) {
                        "english" -> "App updates"
                        "hindi" -> "App update"
                        else -> "App update"
                    },
                    NotificationManager.IMPORTANCE_DEFAULT
                )
            )
        }
        val openIntent = Intent(context, MainActivity::class.java).apply {
            putExtra(EXTRA_OPEN_UPDATE, true)
            flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP
        }
        val pending = PendingIntent.getActivity(
            context, NOTIFICATION_ID, openIntent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        val notification = NotificationCompat.Builder(context, CHANNEL_ID)
            .setSmallIcon(R.mipmap.ic_launcher)
            .setContentTitle(title)
            .setContentText(body)
            .setStyle(NotificationCompat.BigTextStyle().bigText(body))
            .setContentIntent(pending)
            .setAutoCancel(true)
            .setPriority(NotificationCompat.PRIORITY_DEFAULT)
            .build()
        return runCatching {
            NotificationManagerCompat.from(context).notify(NOTIFICATION_ID, notification)
            prefs.edit().putString(KEY_NOTIFIED, info.version).apply()
            true
        }.getOrDefault(false)
    }

    /**
     * Peeche har 12 ghante jaanch (sirf internet ho tab), taaki app na
     * khula ho tab bhi update ka alert aa jaaye. Ye turant push nahi hai —
     * asal instant push ke liye server chahiye; ye muft bandobast hai.
     */
    fun schedulePeriodicCheck(context: Context) {
        val request = PeriodicWorkRequestBuilder<UpdateCheckWorker>(12, TimeUnit.HOURS)
            .setConstraints(
                Constraints.Builder()
                    .setRequiredNetworkType(NetworkType.CONNECTED)
                    .build()
            )
            .build()
        WorkManager.getInstance(context).enqueueUniquePeriodicWork(
            "dhitekhne_update_check",
            ExistingPeriodicWorkPolicy.KEEP,
            request
        )
    }
}

class UpdateCheckWorker(
    context: Context,
    params: WorkerParameters
) : CoroutineWorker(context, params) {
    override suspend fun doWork(): Result {
        val info = AppUpdate.checkLatest() ?: return Result.success()
        val prefs = applicationContext
            .getSharedPreferences(AppUpdate.PREFS, Context.MODE_PRIVATE)
        prefs.edit().putLong(AppUpdate.KEY_LAST_CHECK, System.currentTimeMillis()).apply()
        if (AppUpdateLogic.isNewer(info.version, AppUpdate.currentVersion())) {
            val lang = prefs.getString("app_lang", "hinglish") ?: "hinglish"
            AppUpdate.notifyUpdate(applicationContext, info, lang)
        }
        return Result.success()
    }
}
