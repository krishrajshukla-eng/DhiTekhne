package com.example

import com.example.update.AppUpdateLogic
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class AppUpdateLogicTest {

    @Test
    fun parseVersion_handlesTagAndPlain() {
        assertEquals(listOf(2, 0, 30), AppUpdateLogic.parseVersion("v2.0.30"))
        assertEquals(listOf(2, 0, 30), AppUpdateLogic.parseVersion("2.0.30"))
        assertEquals(listOf(2, 1), AppUpdateLogic.parseVersion(" 2.1 "))
        assertTrue(AppUpdateLogic.parseVersion("").isEmpty())
        assertTrue(AppUpdateLogic.parseVersion("abc").isEmpty())
    }

    @Test
    fun isNewer_comparesNumerically() {
        assertTrue(AppUpdateLogic.isNewer("2.0.30", "2.0.29"))
        assertTrue(AppUpdateLogic.isNewer("v2.1.0", "2.0.99"))
        assertTrue(AppUpdateLogic.isNewer("3.0.0", "2.9.9"))
        assertFalse(AppUpdateLogic.isNewer("2.0.29", "2.0.29"))
        assertFalse(AppUpdateLogic.isNewer("2.0.28", "2.0.29"))
        assertFalse(AppUpdateLogic.isNewer("2.0.9", "2.0.10"))
        assertFalse(AppUpdateLogic.isNewer("", "2.0.29"))
        assertFalse(AppUpdateLogic.isNewer("2.0.30", ""))
    }

    @Test
    fun allowedApkUrl_onlyThisRepoReleaseAsset() {
        assertTrue(
            AppUpdateLogic.isAllowedApkUrl(
                "https://github.com/krishrajshukla-eng/DhiTekhne/releases/download/v2.0.30/DhiTekhne-Android.apk"
            )
        )
        // Doosra repo / doosri site / http — sab mana.
        assertFalse(
            AppUpdateLogic.isAllowedApkUrl(
                "https://github.com/someone-else/DhiTekhne/releases/download/v9/DhiTekhne-Android.apk"
            )
        )
        assertFalse(
            AppUpdateLogic.isAllowedApkUrl(
                "https://evil.example.com/krishrajshukla-eng/DhiTekhne/releases/download/v2/DhiTekhne-Android.apk"
            )
        )
        assertFalse(
            AppUpdateLogic.isAllowedApkUrl(
                "http://github.com/krishrajshukla-eng/DhiTekhne/releases/download/v2/DhiTekhne-Android.apk"
            )
        )
        assertFalse(
            AppUpdateLogic.isAllowedApkUrl(
                "https://github.com/krishrajshukla-eng/DhiTekhne/releases/download/v2/notes.txt"
            )
        )
        assertFalse(AppUpdateLogic.isAllowedApkUrl("not a url"))
    }

    @Test
    fun allowedRedirect_onlyGitHubHosts() {
        assertTrue(
            AppUpdateLogic.isAllowedRedirectUrl(
                "https://objects.githubusercontent.com/github-production-release-asset/123/abc?sig=x"
            )
        )
        assertFalse(
            AppUpdateLogic.isAllowedRedirectUrl("https://evil.example.com/app.apk")
        )
        assertFalse(
            AppUpdateLogic.isAllowedRedirectUrl(
                "http://objects.githubusercontent.com/github-production-release-asset/123/abc"
            )
        )
    }
}
