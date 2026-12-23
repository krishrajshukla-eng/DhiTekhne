package com.example.ui.screens

import android.media.AudioAttributes
import android.media.AudioFormat
import android.media.AudioTrack
import kotlin.math.PI
import kotlin.math.exp
import kotlin.math.min
import kotlin.math.pow
import kotlin.math.sin

/**
 * DhiTekhne Instrumental — "Roshni Ka Raasta".
 * Hamari apni original dhun: bansuri jaisi mukhya dhun, piano arpeggio,
 * ghanti aur naram pad. Koi copyrighted gaana/sample copy nahi — awaaz
 * phone ke andar hi banti hai, isliye koi file download nahi hoti.
 * Website par bhi yahi dhun WebAudio se bajti hai.
 */
object DhiTekhneSong {
    @Volatile private var stopRequested = false
    @Volatile private var track: AudioTrack? = null

    fun stop() {
        stopRequested = true
        try { track?.pause(); track?.flush(); track?.stop() } catch (_: Exception) {}
    }

    private fun freq(midi: Int): Double = 440.0 * 2.0.pow((midi - 69) / 12.0)

    fun play() {
        stopRequested = false
        val sr = 44100
        val beat = 60.0 / 76.0
        val totalSec = 16 * 4 * beat + 2.5
        val n = (sr * totalSec).toInt()
        val mix = DoubleArray(n)
        fun add(startSec: Double, midi: Int, lenSec: Double, amp: Double, kind: Int) {
            val s = (startSec * sr).toInt()
            val count = (lenSec * sr).toInt()
            val fr = freq(midi)
            for (i in 0 until count) {
                val idx = s + i
                if (idx >= n) break
                val t = i.toDouble() / sr
                val y = when (kind) {
                    0 -> { // bansuri: vibrato + halke harmonic
                        val vib = 1.0 + 0.004 * sin(2 * PI * 5.2 * t) * min(1.0, t * 3)
                        val ph = 2 * PI * fr * vib * t
                        (sin(ph) + 0.28 * sin(2 * ph) + 0.08 * sin(3 * ph)) *
                            min(1.0, t / 0.07) * exp(-t / (lenSec * 0.9)) *
                            min(1.0, (lenSec - t) / 0.12).coerceAtLeast(0.0)
                    }
                    1 -> (sin(2 * PI * fr * t) + 0.45 * sin(4 * PI * fr * t) +
                        0.18 * sin(6 * PI * fr * t)) * min(1.0, t / 0.008) * exp(-t / 1.1) // piano
                    2 -> (sin(2 * PI * fr * t) + 0.5 * sin(2 * PI * fr * 2.76 * t) * exp(-t * 4)) *
                        min(1.0, t / 0.005) * exp(-t / 1.6) // ghanti
                    3 -> sin(2 * PI * fr * t) * min(1.0, t / 0.8) *
                        min(1.0, (lenSec - t) / 0.8).coerceAtLeast(0.0) // pad
                    else -> (sin(2 * PI * fr * t) + 0.3 * sin(4 * PI * fr * t)) *
                        min(1.0, t / 0.02) * exp(-t / 1.4) // bass
                }
                mix[idx] += y * amp
            }
        }
        val chords = listOf(
            48 to listOf(60, 64, 67), 45 to listOf(57, 60, 64),
            41 to listOf(53, 57, 60), 43 to listOf(55, 59, 62)
        )
        val mel = listOf(
            listOf(72 to 1.0, 76 to 1.0, 79 to 2.0), listOf(76 to 1.0, 72 to 1.0, 69 to 2.0),
            listOf(72 to 1.0, 77 to 1.0, 81 to 2.0), listOf(79 to 1.5, 76 to 0.5, 74 to 2.0),
            listOf(72 to 1.0, 76 to 1.0, 79 to 1.0, 84 to 1.0), listOf(81 to 1.0, 79 to 1.0, 76 to 2.0),
            listOf(77 to 1.0, 81 to 1.0, 84 to 2.0), listOf(83 to 1.5, 79 to 0.5, 76 to 2.0),
            listOf(72 to 1.0, 76 to 1.0, 79 to 2.0), listOf(76 to 1.0, 72 to 1.0, 69 to 2.0),
            listOf(72 to 1.0, 77 to 1.0, 81 to 1.0, 79 to 1.0), listOf(76 to 1.0, 74 to 1.0, 71 to 2.0),
            listOf(72 to 1.0, 76 to 1.0, 79 to 1.0, 84 to 1.0), listOf(81 to 2.0, 79 to 2.0),
            listOf(77 to 1.0, 76 to 1.0, 74 to 1.0, 72 to 1.0), listOf(72 to 4.0)
        )
        for (bar in 0 until 16) {
            val t0 = bar * 4 * beat
            val (root, tones) = chords[bar % 4]
            add(t0, root, 4 * beat, 0.20, 4)
            add(t0 + 2 * beat, root + 7, 2 * beat, 0.10, 4)
            tones.forEach { add(t0, it, 4 * beat, 0.05, 3) }
            for (i in 0 until 8) add(t0 + i * 0.5 * beat, tones[listOf(0, 1, 2, 1)[i % 4]] + 12, 1.2, 0.09, 1)
            var tt = t0
            for ((m, b) in mel[bar]) {
                add(tt, m, b * beat * 0.96, 0.34, 0)
                add(tt, m + 12, b * beat * 0.9, 0.05, 2)
                tt += b * beat
            }
        }
        // halki goonj (echo) — pyari, khuli awaaz ke liye
        for ((dly, g) in listOf(0.23 to 0.20, 0.37 to 0.14, 0.53 to 0.09)) {
            val d = (dly * sr).toInt()
            for (i in d until n) mix[i] += mix[i - d] * g
        }
        var peak = 0.0
        for (v in mix) if (kotlin.math.abs(v) > peak) peak = kotlin.math.abs(v)
        val scale = if (peak > 0) 0.89 / peak else 1.0
        val pcm = ShortArray(n)
        val fade = (sr * 2.5).toInt()
        for (i in 0 until n) {
            var v = mix[i] * scale
            if (i < sr / 3) v *= i.toDouble() / (sr / 3)
            if (i > n - fade) v *= (n - i).toDouble() / fade
            pcm[i] = (v * 32767).toInt().coerceIn(-32767, 32767).toShort()
        }
        val minBuf = AudioTrack.getMinBufferSize(sr, AudioFormat.CHANNEL_OUT_MONO, AudioFormat.ENCODING_PCM_16BIT)
        val at = AudioTrack.Builder()
            .setAudioAttributes(AudioAttributes.Builder()// App ke andar ka gaana: USAGE_GAME se awaaz media volume par
                // rehti hai par Android bada media notification nahi dikhata.
                .setUsage(AudioAttributes.USAGE_GAME)
                .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC).build())
            .setAudioFormat(AudioFormat.Builder().setSampleRate(sr)
                .setEncoding(AudioFormat.ENCODING_PCM_16BIT)
                .setChannelMask(AudioFormat.CHANNEL_OUT_MONO).build())
            .setBufferSizeInBytes(maxOf(minBuf, sr))
            .setTransferMode(AudioTrack.MODE_STREAM)
            .build()
        track = at
        at.play()
        var off = 0
        while (off < n && !stopRequested) {
            val chunk = minOf(sr / 2, n - off)
            val written = at.write(pcm, off, chunk)
            if (written <= 0) break
            off += written
        }
        try { at.stop() } catch (_: Exception) {}
        at.release()
        if (track === at) track = null
    }
}
