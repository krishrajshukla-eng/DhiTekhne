package com.example.ui.screens

import com.example.ui.tr
import com.example.ui.trf

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawingPadding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.AutoAwesome
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.Code
import androidx.compose.material.icons.rounded.Public
import androidx.compose.material.icons.rounded.Refresh
import androidx.compose.material.icons.rounded.School
import androidx.compose.material.icons.rounded.Shield
import androidx.compose.material.icons.rounded.VerifiedUser
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Checkbox
import androidx.compose.material3.CheckboxDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableLongStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.drawscope.withTransform
import androidx.compose.ui.graphics.vector.PathParser
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.unit.dp
import androidx.credentials.CredentialManager
import com.example.R
import com.example.data.firebase.attemptAutoSignIn
import com.example.data.firebase.onGoogleSignInClicked
import com.example.ui.components.DtLogoMark
import com.example.ui.theme.TrackDaAccent
import com.example.ui.theme.TrackDeAccent
import com.example.ui.theme.TrackDsAccent
import com.example.ui.theme.TrackResearchAccent
import kotlin.random.Random

@Composable
fun AuthScreen(
    onAuthSuccess: () -> Unit
) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    val credentialManager = remember(context) { CredentialManager.create(context) }

    var isLoading by remember { mutableStateOf(false) }
    var isCheckingSession by remember { mutableStateOf(true) }
    var errorMessage by remember { mutableStateOf<String?>(null) }
    // Personal account pehle, app baad me (Insta jaisa): naya user naam,
    // umar, email aur password se account banata hai, tabhi andar jata hai.
    var authMode by remember { mutableStateOf("register") }
    var regName by remember { mutableStateOf("") }
    var regAge by remember { mutableStateOf("") }
    var regGuardianConsent by remember { mutableStateOf(false) }
    var regEmail by remember { mutableStateOf("") }
    // Password sirf is screen ki yaad me, hamesha chhupa (dots), koshish ke
    // baad saaf. Kabhi dikhaya, save ya log nahi hota — Firebase Auth hi
    // use surakshit rakhta hai.
    var regPassword by remember { mutableStateOf("") }
    var regConfirm by remember { mutableStateOf("") }

    // Simple on-device math check: a UX speed bump against casual automation only.
    // It is NOT server-verified security; real bot protection is Firebase App Check
    // with enforcement enabled in the Firebase console (see PRIVACY.md / README).
    var challengeSeed by remember { mutableIntStateOf(Random.nextInt(1000, 99999)) }
    val numA = remember(challengeSeed) { (challengeSeed % 9) + 3 }
    val numB = remember(challengeSeed) { ((challengeSeed / 7) % 8) + 2 }
    val isMinus = remember(challengeSeed) { challengeSeed % 2 == 0 }
    val bigA = maxOf(numA, numB)
    val smallB = minOf(numA, numB)
    val expectedSum = if (isMinus) bigA - smallB else numA + numB
    val sumLabel = if (isMinus) "$bigA − $smallB" else "$numA + $numB"
    // Galat koshish par rukawat: 3 galti = 30 second, phir dugni.
    var botFails by remember { mutableIntStateOf(0) }
    var lockedUntilMs by remember { mutableLongStateOf(0L) }
    var lockLeftSec by remember { mutableIntStateOf(0) }
    LaunchedEffect(lockedUntilMs) {
        while (System.currentTimeMillis() < lockedUntilMs) {
            lockLeftSec = ((lockedUntilMs - System.currentTimeMillis() + 999) / 1000).toInt()
            kotlinx.coroutines.delay(500)
        }
        lockLeftSec = 0
    }
    var robotCheckboxChecked by remember { mutableStateOf(false) }
    var challengeInput by remember(challengeSeed) { mutableStateOf("") }
    // Aasan puzzle: sahi aakar chuno — sum se zyada user-friendly.
    val puzzleShapes = listOf("●" to "Gola", "■" to "Chaukor", "▲" to "Trikon", "★" to "Taara")
    val puzzleTarget = remember(challengeSeed) { puzzleShapes[challengeSeed % puzzleShapes.size] }
    val puzzleOptions = remember(challengeSeed) {
        (listOf(puzzleTarget) + puzzleShapes.filter { it != puzzleTarget }.shuffled(
            kotlin.random.Random(challengeSeed))).shuffled(kotlin.random.Random(challengeSeed * 31))
    }
    var puzzlePicked by remember(challengeSeed) { mutableStateOf<String?>(null) }
    var humanVerified by remember { mutableStateOf(false) }
    var botError by remember { mutableStateOf<String?>(null) }
    var challengeIssuedAt by remember(challengeSeed) { mutableLongStateOf(System.currentTimeMillis()) }

    fun regenerateChallenge() {
        challengeSeed = Random.nextInt(1000, 99999)
        robotCheckboxChecked = false
        humanVerified = false
        botError = null
        challengeIssuedAt = System.currentTimeMillis()
    }

    LaunchedEffect(Unit) {
        attemptAutoSignIn(
            context = context,
            credentialManager = credentialManager,
            onAuthSuccess = {
                isCheckingSession = false
                onAuthSuccess()
            },
            onUnauthenticated = {
                isCheckingSession = false
            },
            scope = scope
        )
    }

    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background)
    ) {
        Image(
            painter = painterResource(id = R.drawable.img_hero_dataforge_1797012789558),
            contentDescription = tr("DhiTekhne abstract data visualization artwork"),
            contentScale = ContentScale.Crop,
            modifier = Modifier
                .fillMaxWidth()
                .height(340.dp)
        )
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(360.dp)
                .background(
                    Brush.verticalGradient(
                        colors = listOf(
                            Color(0x33FFFFFF),
                            Color(0xCCF4F8FF),
                            MaterialTheme.colorScheme.background
                        )
                    )
                )
        )

        Column(
            modifier = Modifier
                .fillMaxSize()
                .safeDrawingPadding()
                .verticalScroll(rememberScrollState())
                .padding(horizontal = 24.dp, vertical = 20.dp),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Column(
                modifier = Modifier.widthIn(max = 520.dp),
                horizontalAlignment = Alignment.Start
            ) {
                Spacer(modifier = Modifier.height(20.dp))

                Row(verticalAlignment = Alignment.CenterVertically) {
                    // Wahi DT logo jo app header, Welcome aur website par hai.
                    DtLogoMark(size = 56.dp)
                    Spacer(modifier = Modifier.width(14.dp))
                    Column {
                        Text(
                            text = tr("DhiTekhne"),
                            style = MaterialTheme.typography.headlineLarge,
                            color = MaterialTheme.colorScheme.onBackground
                        )
                        Text(
                            text = tr("DS • Data Engineering • Analytics • Wanda"),
                            style = MaterialTheme.typography.labelMedium,
                            color = MaterialTheme.colorScheme.primary
                        )
                    }
                }

                Spacer(modifier = Modifier.height(22.dp))

                Text(
                    text = tr("Master modern data science from math to production."),
                    style = MaterialTheme.typography.headlineMedium,
                    color = MaterialTheme.colorScheme.onBackground
                )
                Spacer(modifier = Modifier.height(8.dp))
                Text(
                    text = tr("Offline quizzes, LeetCode & HackerRank drills, GATE CS/DA prep, Wanda mentorship, Career & Recruiter lab, and live research frontiers."),
                    style = MaterialTheme.typography.bodyLarge,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )

                Spacer(modifier = Modifier.height(18.dp))

                // MATH CHECK CARD (speed bump only, not server-verified bot protection)
                Surface(
                    modifier = Modifier
                        .fillMaxWidth()
                        .testTag("bot_protection_card"),
                    shape = RoundedCornerShape(18.dp),
                    color = MaterialTheme.colorScheme.surface.copy(alpha = 0.96f),
                    border = BorderStroke(
                        width = 1.5.dp,
                        color = if (humanVerified) TrackDaAccent else MaterialTheme.colorScheme.outlineVariant
                    )
                ) {
                    Column(
                        modifier = Modifier.padding(14.dp),
                        verticalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        Text(
                            text = trf("Puzzle: %1\$s %2\$s chuno", puzzleTarget.first, tr(puzzleTarget.second)),
                            style = MaterialTheme.typography.titleSmall.copy(fontWeight = FontWeight.Bold),
                            color = MaterialTheme.colorScheme.onBackground
                        )
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(10.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            puzzleOptions.forEach { (shape, name) ->
                                OutlinedButton(
                                    onClick = {
                                        if (lockLeftSec > 0) {
                                            botError = trf("Ruko, %1\$s second baki hain.", lockLeftSec)
                                        } else if (shape == puzzleTarget.first) {
                                            puzzlePicked = shape
                                            robotCheckboxChecked = true
                                            humanVerified = true
                                            botFails = 0
                                            botError = null
                                            errorMessage = null
                                        } else {
                                            puzzlePicked = shape
                                            botFails++
                                            botError = trf("Galat aakar. Naya puzzle aa gaya hai. (%1\$s/3)", botFails)
                                            if (botFails >= 3) lockedUntilMs = System.currentTimeMillis() + minOf(120, 30 * (1 shl (botFails - 3))) * 1000L
                                            regenerateChallenge()
                                        }
                                    },
                                    enabled = lockLeftSec == 0,
                                    modifier = Modifier.weight(1f).height(56.dp)
                                        .testTag("puzzle_option_" + name.lowercase())
                                ) {
                                    Text(shape, style = MaterialTheme.typography.headlineMedium)
                                }
                            }
                            IconButton(
                                onClick = { regenerateChallenge() },
                                modifier = Modifier.testTag("refresh_bot_challenge_button")
                            ) {
                                Icon(
                                    imageVector = Icons.Rounded.Refresh,
                                    contentDescription = tr("New bot challenge"),
                                    tint = MaterialTheme.colorScheme.onSurfaceVariant
                                )
                            }
                        }

                        if (humanVerified) {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                Icon(
                                    imageVector = Icons.Rounded.CheckCircle,
                                    contentDescription = null,
                                    tint = TrackDaAccent,
                                    modifier = Modifier.size(16.dp)
                                )
                                Spacer(modifier = Modifier.width(6.dp))
                                Text(
                                    text = tr("Verification complete. Sign-in is now available."),
                                    style = MaterialTheme.typography.labelSmall,
                                    color = TrackDaAccent
                                )
                            }
                        }

                        if (lockLeftSec > 0) {
                            Text(
                                text = trf("Too many incorrect attempts. Please wait %1\$s seconds for a new puzzle.", lockLeftSec),
                                style = MaterialTheme.typography.labelSmall,
                                color = TrackResearchAccent
                            )
                        }
                        if (botError != null) {
                            Text(
                                text = tr(botError!!),
                                style = MaterialTheme.typography.labelSmall,
                                color = TrackResearchAccent
                            )
                        }
                    }
                }

                Spacer(modifier = Modifier.height(14.dp))

                if (errorMessage != null) {
                    Surface(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(bottom = 12.dp),
                        shape = RoundedCornerShape(12.dp),
                        color = Color(0xFF4C0519),
                        border = BorderStroke(1.dp, TrackResearchAccent.copy(alpha = 0.5f))
                    ) {
                        Text(
                            text = tr(errorMessage!!),
                            style = MaterialTheme.typography.bodySmall,
                            color = Color(0xFFFFD6DC),
                            modifier = Modifier.padding(12.dp)
                        )
                    }
                }


                Button(
                    onClick = {
                        if (!humanVerified) {
                            robotCheckboxChecked = true
                            errorMessage = tr("Please complete the human verification above (choose the correct shape).")
                            return@Button
                        }
                        errorMessage = null
                        isLoading = true
                        onGoogleSignInClicked(
                            context = context,
                            credentialManager = credentialManager,
                            onAuthSuccess = {
                                isLoading = false
                                onAuthSuccess()
                            },
                            onAuthError = { msg ->
                                isLoading = false
                                errorMessage = msg
                            },
                            scope = scope,
                            onAuthCancelled = {
                                isLoading = false
                            }
                        )
                    },
                    enabled = !isLoading && !isCheckingSession,
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(54.dp)
                        .testTag("google_sign_in_button"),
                    shape = RoundedCornerShape(999.dp),
                    border = BorderStroke(1.dp, Color(0xFF747775)),
                    colors = ButtonDefaults.buttonColors(
                        containerColor = Color.White,
                        contentColor = Color(0xFF1F1F1F),
                        disabledContainerColor = Color(0xFFE8EAED),
                        disabledContentColor = Color(0xFF5F6368)
                    )
                ) {
                    if (isLoading || isCheckingSession) {
                        CircularProgressIndicator(
                            modifier = Modifier.size(22.dp),
                            color = Color(0xFF1A73E8),
                            strokeWidth = 2.5.dp
                        )
                        Spacer(modifier = Modifier.width(12.dp))
                        Text(
                            text = tr(if (isCheckingSession) "Checking account..." else "Signing in..."),
                            style = MaterialTheme.typography.titleSmall.copy(fontWeight = FontWeight.Bold)
                        )
                    } else {
                        GoogleGMark()
                        Spacer(modifier = Modifier.width(12.dp))
                        Text(
                            text = tr("Sign in with Google"),
                            style = MaterialTheme.typography.titleMedium.copy(fontWeight = FontWeight.SemiBold)
                        )
                    }
                }

                if (!humanVerified) {
                    Spacer(modifier = Modifier.height(6.dp))
                    Text(tr("Pehle upar tick aur sum poora karo — phir ek hi baar me login hoga."), style = MaterialTheme.typography.labelSmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
                Spacer(modifier = Modifier.height(14.dp))
                Text(tr("Apna personal account banao, phir app khulega"), style = MaterialTheme.typography.titleMedium, color = MaterialTheme.colorScheme.onBackground)
                Spacer(modifier = Modifier.height(8.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.fillMaxWidth()) {
                    if (authMode == "register") {
                        Button(onClick = { authMode = "register" }, modifier = Modifier.weight(1f)) { Text(tr("Naya account")) }
                        OutlinedButton(onClick = { authMode = "login"; regPassword = ""; regConfirm = "" }, modifier = Modifier.weight(1f)) { Text(tr("Login")) }
                    } else {
                        OutlinedButton(onClick = { authMode = "register"; regPassword = ""; regConfirm = "" }, modifier = Modifier.weight(1f)) { Text(tr("Naya account")) }
                        Button(onClick = { authMode = "login" }, modifier = Modifier.weight(1f)) { Text(tr("Login")) }
                    }
                }
                Spacer(modifier = Modifier.height(8.dp))
                if (authMode == "register") {
                    OutlinedTextField(value = regName, onValueChange = { regName = it }, label = { Text(tr("Full name")) }, singleLine = true, modifier = Modifier.fillMaxWidth().testTag("register_name_input"))
                    Spacer(modifier = Modifier.height(8.dp))
                    OutlinedTextField(value = regAge, onValueChange = { regAge = it.filter { ch -> ch.isDigit() }.take(3) }, label = { Text(tr("Umar (age)")) }, singleLine = true, keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number), modifier = Modifier.fillMaxWidth().testTag("register_age_input"))
                    val regAgeNum = regAge.trim().toIntOrNull() ?: 0
                    if (regAgeNum in 5..17) {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Checkbox(checked = regGuardianConsent, onCheckedChange = { regGuardianConsent = it }, modifier = Modifier.testTag("register_guardian_consent"))
                            Text(tr("Meri umar 18 se kam hai aur mere mata-pita/abhibhavak ne account banane ki anumati di hai."), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                        }
                    }
                    Spacer(modifier = Modifier.height(8.dp))
                }
                OutlinedTextField(value = regEmail, onValueChange = { regEmail = it }, label = { Text(tr("Email")) }, keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Email), singleLine = true, modifier = Modifier.fillMaxWidth().testTag("auth_email_input"))
                Spacer(modifier = Modifier.height(8.dp))
                OutlinedTextField(value = regPassword, onValueChange = { regPassword = it }, label = { Text(tr(if (authMode == "register") "Password banao (kam se kam 8 akshar)" else "Password")) }, visualTransformation = PasswordVisualTransformation(), keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Password), singleLine = true, modifier = Modifier.fillMaxWidth().testTag("auth_password_input"))
                if (authMode == "register") {
                    Spacer(modifier = Modifier.height(8.dp))
                    OutlinedTextField(value = regConfirm, onValueChange = { regConfirm = it }, label = { Text(tr("Password phir se likho")) }, visualTransformation = PasswordVisualTransformation(), keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Password), singleLine = true, modifier = Modifier.fillMaxWidth().testTag("register_confirm_input"))
                }
                Spacer(modifier = Modifier.height(8.dp))
                Button(
                    onClick = {
                        val email = regEmail.trim().lowercase()
                        val age = regAge.trim().toIntOrNull() ?: 0
                        when {
                            !humanVerified -> errorMessage = "Please complete the human verification above first."
                            authMode == "register" && regName.trim().length < 2 -> errorMessage = "Please enter your full name."
                            authMode == "register" && age !in 5..120 -> errorMessage = "Sahi umar likho (5 se 120 ke beech)."
                            authMode == "register" && age < 18 && !regGuardianConsent -> errorMessage = "18 se kam umar ke liye mata-pita/abhibhavak ki anumati ka tick zaroori hai."
                            !email.contains("@") || !email.contains(".") -> errorMessage = "Please enter a valid email address."
                            authMode == "register" && regPassword.length < 8 -> errorMessage = "Password kam se kam 8 akshar ka rakho."
                            authMode == "login" && regPassword.length < 6 -> errorMessage = "Password must be at least 6 characters."
                            authMode == "register" && regPassword != regConfirm -> { regConfirm = ""; errorMessage = "Dono password ek jaise nahi hain. Phir se likho." }
                            authMode == "register" -> {
                                isLoading = true; errorMessage = null
                                val passwordOnce = regPassword
                                com.google.firebase.auth.FirebaseAuth.getInstance()
                                    .createUserWithEmailAndPassword(email, passwordOnce)
                                    .addOnSuccessListener { result ->
                                        val user = result.user
                                        val profile = com.google.firebase.auth.UserProfileChangeRequest.Builder()
                                            .setDisplayName(regName.trim()).build()
                                        user?.updateProfile(profile)
                                        user?.sendEmailVerification()
                                        // Naam+umar personal profile ke liye rakho; password kabhi nahi.
                                        if (user != null) savePendingPersonalProfile(context, user.uid, regName.trim(), age, regGuardianConsent)
                                        regPassword = ""; regConfirm = ""
                                        isLoading = false
                                        onAuthSuccess()
                                    }
                                    .addOnFailureListener {
                                        regPassword = ""; regConfirm = ""
                                        isLoading = false
                                        errorMessage = "Registration nahi hua. Agar ye email pehle se hai to Login chuno, warna dobara koshish karo."
                                    }
                            }
                            else -> {
                                isLoading = true; errorMessage = null
                                val passwordOnce = regPassword
                                com.google.firebase.auth.FirebaseAuth.getInstance()
                                    .signInWithEmailAndPassword(email, passwordOnce)
                                    .addOnSuccessListener { regPassword = ""; regConfirm = ""; isLoading = false; onAuthSuccess() }
                                    .addOnFailureListener { regPassword = ""; regConfirm = ""; isLoading = false; errorMessage = "Login nahi hua. Email aur password jaanch kar dobara koshish karo, ya password reset karo." }
                            }
                        }
                    },
                    enabled = !isLoading,
                    modifier = Modifier.fillMaxWidth().height(52.dp).testTag("auth_primary_button")
                ) { Text(tr(if (authMode == "register") "Account banao aur app kholo" else "Email se login karo")) }
                if (authMode == "login") {
                    TextButton(
                        onClick = {
                            if (!regEmail.contains("@")) errorMessage = "Password reset ke liye pehle sahi email likho."
                            else com.google.firebase.auth.FirebaseAuth.getInstance()
                                .sendPasswordResetEmail(regEmail.trim().lowercase())
                                .addOnSuccessListener { errorMessage = "Password reset email bhej diya gaya hai. Inbox jaanch karo." }
                                .addOnFailureListener { errorMessage = "Password reset email nahi gaya. Email jaanch kar dobara koshish karo." }
                        },
                        modifier = Modifier.fillMaxWidth()
                    ) { Text(tr("Password bhool gaye? Reset email bhejo")) }
                }
                Text(tr("Password hamesha chhupa rehta hai — kabhi dikhaya, save ya log nahi hota. Wo sirf Firebase Auth ke paas surakshit hai. Google se aane par password Google ke paas rehta hai, yahan manga hi nahi jata. Register karke tum Terms aur Privacy se sahmat hote ho."), style = MaterialTheme.typography.labelSmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                Spacer(modifier = Modifier.height(14.dp))

                Spacer(modifier = Modifier.height(10.dp))
                Text(
                    text = tr("Syncs your progress tracker, study schedule, bookmarks, and research discussions securely across devices."),
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )

                Spacer(modifier = Modifier.height(20.dp))

                AuthFeatureHighlight(
                    icon = Icons.Rounded.School,
                    tint = TrackDsAccent,
                    title = "3 Learning Tracks + Quizzes & GATE",
                    subtitle = "Data Scientist, Data Engineer & Data Analyst lessons with instant explanations."
                )
                Spacer(modifier = Modifier.height(10.dp))
                AuthFeatureHighlight(
                    icon = Icons.Rounded.Code,
                    tint = TrackDeAccent,
                    title = "LeetCode, HackerRank & Python Notebooks",
                    subtitle = "Solved/Unsolved tracking, growth tips, and streaming AI code reviews."
                )
                Spacer(modifier = Modifier.height(10.dp))
                AuthFeatureHighlight(
                    icon = Icons.Rounded.AutoAwesome,
                    tint = TrackDaAccent,
                    title = "Wanda + Candidate & Recruiter Interviews",
                    subtitle = "Wanda mentor chat (online AI kabhi busy ho sakta hai) aur interview practice."
                )
                Spacer(modifier = Modifier.height(10.dp))
                AuthFeatureHighlight(
                    icon = Icons.Rounded.Public,
                    tint = TrackResearchAccent,
                    title = "Engineering Research Discussions",
                    subtitle = "Upvote and discuss open problems posted by the community."
                )
            }
        }
    }
}

@Composable
private fun AuthFeatureHighlight(
    icon: ImageVector,
    tint: Color,
    title: String,
    subtitle: String
) {
    Surface(
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(16.dp),
        color = MaterialTheme.colorScheme.surface.copy(alpha = 0.9f),
        border = BorderStroke(1.dp, Color(0xFF1E293B))
    ) {
        Row(
            modifier = Modifier.padding(14.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Box(
                modifier = Modifier
                    .size(40.dp)
                    .clip(RoundedCornerShape(12.dp))
                    .background(tint.copy(alpha = 0.16f)),
                contentAlignment = Alignment.Center
            ) {
                Icon(
                    imageVector = icon,
                    contentDescription = null,
                    tint = tint,
                    modifier = Modifier.size(22.dp)
                )
            }
            Spacer(modifier = Modifier.width(14.dp))
            Column {
                Text(
                    text = tr(title),
                    style = MaterialTheme.typography.titleSmall,
                    color = MaterialTheme.colorScheme.onBackground
                )
                Spacer(modifier = Modifier.height(2.dp))
                Text(
                    text = tr(subtitle),
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        }
    }
}

/** Google ka sahi rang wala "G" chinh — official chaar rang, safed button par. */
@Composable
private fun GoogleGMark() {
    val parts = listOf(
        Color(0xFFFFC107) to "M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z",
        Color(0xFFFF3D00) to "M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z",
        Color(0xFF4CAF50) to "M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z",
        Color(0xFF1976D2) to "M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571.001-.001.002-.001.003-.002l6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
    )
    Canvas(modifier = Modifier.size(22.dp)) {
        val scale = size.minDimension / 48f
        withTransform({ scale(scale, scale, pivot = Offset.Zero) }) {
            parts.forEach { (color, pathData) ->
                drawPath(PathParser().parsePathString(pathData).toPath(), color)
            }
        }
    }
}

/**
 * Personal profile — ek baar bharo, hamesha save.
 *
 * Naam, username, umar aur professional details (branch, vartaman
 * sthiti, lakshya, sansthan) pehle phone me turant save hote hain,
 * phir Firestore account me. Isiliye app band karke dobara kholo,
 * sign out karke Google se phir aao, ya web par jao — dobara
 * naam/umar nahi manga jata. Password yahan kabhi nahi aata.
 */
data class PersonalProfile(
    val name: String,
    val username: String,
    val age: Int,
    val branch: String,
    val status: String,
    val goal: String,
    val institute: String,
    val guardianConsent: Boolean
) {
    val isComplete: Boolean
        get() = name.isNotBlank() && username.matches(Regex("^[a-z0-9_]{3,20}$")) &&
            age in 5..120 && branch.isNotBlank() && status.isNotBlank()
}

private fun profilePrefs(context: android.content.Context) =
    context.getSharedPreferences("df_personal_profile", android.content.Context.MODE_PRIVATE)

/** Phone me turant save — network ka intezaar nahi, isiliye dobara nahi mangta. */
fun savePendingPersonalProfile(context: android.content.Context, uid: String, profile: PersonalProfile) {
    profilePrefs(context).edit()
        .putString("name_$uid", profile.name)
        .putString("username_$uid", profile.username)
        .putInt("age_$uid", profile.age)
        .putString("branch_$uid", profile.branch)
        .putString("status_$uid", profile.status)
        .putString("goal_$uid", profile.goal)
        .putString("institute_$uid", profile.institute)
        .putBoolean("guardian_consent_$uid", profile.guardianConsent)
        .putBoolean("done_$uid", profile.isComplete)
        .commit()
}

/** Purane register raaste ke liye (naam + umar), baaki details setup par. */
fun savePendingPersonalProfile(context: android.content.Context, uid: String, name: String, age: Int, guardianConsent: Boolean = false) {
    val old = pendingPersonalProfileFull(context, uid)
    savePendingPersonalProfile(
        context, uid,
        PersonalProfile(
            name = name,
            username = old?.username.orEmpty(),
            age = age,
            branch = old?.branch.orEmpty(),
            status = old?.status.orEmpty(),
            goal = old?.goal.orEmpty(),
            institute = old?.institute.orEmpty(),
            guardianConsent = guardianConsent || (old?.guardianConsent ?: false)
        )
    )
}

fun pendingGuardianConsent(context: android.content.Context, uid: String): Boolean =
    profilePrefs(context).getBoolean("guardian_consent_$uid", false)

fun pendingPersonalProfileFull(context: android.content.Context, uid: String): PersonalProfile? {
    val prefs = profilePrefs(context)
    val name = prefs.getString("name_$uid", "").orEmpty()
    val age = prefs.getInt("age_$uid", 0)
    if (name.isBlank() && age !in 5..120) return null
    return PersonalProfile(
        name = name,
        username = prefs.getString("username_$uid", "").orEmpty(),
        age = age,
        branch = prefs.getString("branch_$uid", "").orEmpty(),
        status = prefs.getString("status_$uid", "").orEmpty(),
        goal = prefs.getString("goal_$uid", "").orEmpty(),
        institute = prefs.getString("institute_$uid", "").orEmpty(),
        guardianConsent = prefs.getBoolean("guardian_consent_$uid", false)
    )
}

fun pendingPersonalProfile(context: android.content.Context, uid: String): Pair<String, Int>? {
    val full = pendingPersonalProfileFull(context, uid) ?: return null
    return if (full.name.isNotBlank() && full.age in 5..120) full.name to full.age else null
}

fun personalProfileDoneLocally(context: android.content.Context, uid: String): Boolean =
    pendingPersonalProfileFull(context, uid)?.isComplete == true ||
        profilePrefs(context).getBoolean("done_$uid", false)

/**
 * Username ek account ke liye pakka karo (web wala hi niyam):
 * usernames/{username} aur user_usernames/{uid} ek transaction me.
 * Pehle se apna ho to safal; kisi aur ka ho to asafal.
 */
class UsernameTakenException : IllegalStateException("username-taken")

/**
 * Result: (effective username, taken-by-someone-else).
 * Account par pehle se ek username pakka ho to wahi effective hai —
 * user doosra naam likh kar atakta nahi, wahi purana chal jata hai.
 * (Pehle profile save rukne par pehla username pakka ho jata tha aur
 * har doosra naam "liya hua" dikhta tha — yahi woh jaal tha.)
 */
fun claimUsername(uid: String, username: String, onResult: (String?, Boolean) -> Unit) {
    if (!username.matches(Regex("^[a-z0-9_]{3,20}$"))) { onResult(null, false); return }
    val db = com.google.firebase.firestore.FirebaseFirestore.getInstance()
    val usernameRef = db.collection("usernames").document(username)
    val mineRef = db.collection("user_usernames").document(uid)
    db.runTransaction { tx ->
        val mine = tx.get(mineRef)
        val existing = mine.getString("username").orEmpty()
        if (mine.exists() && existing.isNotBlank()) {
            existing
        } else {
            val taken = tx.get(usernameRef)
            if (taken.exists() && taken.getString("uid") != uid) throw UsernameTakenException()
            if (!taken.exists()) {
                tx.set(usernameRef, mapOf(
                    "uid" to uid,
                    "createdAt" to com.google.firebase.firestore.FieldValue.serverTimestamp()
                ))
            }
            // Apna username doc hai par account record nahi (aadha save):
            // record jod kar theek karo, user ko phir se naam na maango.
            tx.set(mineRef, mapOf(
                "username" to username,
                "createdAt" to com.google.firebase.firestore.FieldValue.serverTimestamp()
            ))
            username
        }
    }.addOnSuccessListener { effective -> onResult(effective, false) }
        .addOnFailureListener { e -> onResult(null, e is UsernameTakenException) }
}

/**
 * Poora personal profile account me save karo.
 * Pehle phone me (turant), phir username pakka, phir Firestore.
 * Professional details alag update me jati hain taaki purane
 * Firestore rules par bhi naam/username/umar ka save na ruke;
 * naye rules publish hote hi professional details bhi account me
 * pakki ho jati hain, tab tak phone me surakshit rehti hain.
 */
fun savePersonalProfile(
    context: android.content.Context,
    profile: PersonalProfile,
    onDone: (Boolean, Boolean) -> Unit
) {
    val user = com.google.firebase.auth.FirebaseAuth.getInstance().currentUser
    if (user == null) { onDone(false, false); return }
    val consent = profile.guardianConsent || pendingGuardianConsent(context, user.uid)
    val full = profile.copy(guardianConsent = consent)
    savePendingPersonalProfile(context, user.uid, full)
    user.updateProfile(
        com.google.firebase.auth.UserProfileChangeRequest.Builder()
            .setDisplayName(full.name).build()
    )
    claimUsername(user.uid, full.username) { effectiveUsername, taken ->
        if (effectiveUsername.isNullOrBlank()) {
            // Username sach me kisi aur ka ho tabhi roko. Network/rules
            // ki aam dikkat par user ko setup par atkana galat hai:
            // profile phone me pakki save hai, app khulega aur account
            // sync agle khulne par peeche se phir koshish karega.
            onDone(!taken && full.isComplete, taken)
            return@claimUsername
        }
        val saved = full.copy(username = effectiveUsername)
        savePendingPersonalProfile(context, user.uid, saved)
        val db = com.google.firebase.firestore.FirebaseFirestore.getInstance()
        val ref = db.collection("users").document(user.uid)
        ref.get().addOnSuccessListener { snap ->
            // Core save me sirf woh field jo purane (publish hue) rules
            // bhi mante hain. profileComplete/professional details naye
            // field hain — wo alag best-effort update me jate hain, warna
            // rules publish na hue ho to poora save ruk jata tha aur
            // har username "liya hua" lagta tha.
            val core = mapOf(
                "displayName" to saved.name.take(80),
                "email" to (user.email ?: "").take(120),
                "username" to saved.username,
                "age" to saved.age.toLong(),
                "guardianConsent" to consent,
                "updatedAt" to com.google.firebase.firestore.FieldValue.serverTimestamp()
            )
            // Purana aadha doc (kuch field gayab) har update ko rules
            // se rukwa deta tha — gayab field ke surakshit default
            // saath jodo, maujood asal data kabhi overwrite nahi.
            val repair = mutableMapOf<String, Any>()
            if (snap.exists()) {
                if (snap.getString("userId").isNullOrBlank()) repair["userId"] = user.uid
                if (snap.getString("track").isNullOrBlank()) repair["track"] = "DATA_SCIENTIST"
                if (snap.getString("skillLevel").isNullOrBlank()) repair["skillLevel"] = "BEGINNER"
                if (snap.getLong("dailyMinutes") == null) repair["dailyMinutes"] = 45L
                if (snap.getLong("xp") == null) repair["xp"] = 0L
                if (snap.getLong("streakDays") == null) repair["streakDays"] = 1L
                if (snap.get("completedTopicIds") == null) repair["completedTopicIds"] = emptyList<String>()
                if (snap.get("solvedChallengeIds") == null) repair["solvedChallengeIds"] = emptyList<String>()
                if (snap.get("bookmarkedResourceIds") == null) repair["bookmarkedResourceIds"] = emptyList<String>()
                if (snap.get("upvotedPostIds") == null) repair["upvotedPostIds"] = emptyList<String>()
                if (snap.getTimestamp("createdAt") == null) repair["createdAt"] = com.google.firebase.firestore.FieldValue.serverTimestamp()
            }
            val coreTask = if (snap.exists()) {
                ref.update(core + repair)
            } else {
                ref.set(core + mapOf(
                    "userId" to user.uid,
                    "track" to "DATA_SCIENTIST",
                    "skillLevel" to "BEGINNER",
                    "dailyMinutes" to 45L,
                    "xp" to 0L,
                    "streakDays" to 1L,
                    "completedTopicIds" to emptyList<String>(),
                    "solvedChallengeIds" to emptyList<String>(),
                    "bookmarkedResourceIds" to emptyList<String>(),
                    "upvotedPostIds" to emptyList<String>(),
                    "createdAt" to com.google.firebase.firestore.FieldValue.serverTimestamp()
                ))
            }
            coreTask.addOnCompleteListener { coreResult ->
                if (!coreResult.isSuccessful && snap.exists()) {
                    // Ek aur koshish bina email field ke (token email se
                    // mel na khaye to bhi naam/username/umar save ho).
                    ref.update(mapOf(
                        "displayName" to saved.name.take(80),
                        "username" to saved.username,
                        "age" to saved.age.toLong(),
                        "guardianConsent" to consent,
                        "updatedAt" to com.google.firebase.firestore.FieldValue.serverTimestamp()
                    ) + repair).addOnCompleteListener { retry ->
                        // Cloud sync fail ho to bhi user atke nahi:
                        // profile phone me pakki hai, sync peeche chalega.
                        onDone(retry.isSuccessful || saved.isComplete, false)
                    }
                    return@addOnCompleteListener
                }
                // Professional details: naye rules ke baad account me,
                // tab tak phone me save hain hi — user atakta nahi.
                ref.update(mapOf(
                    "profileComplete" to true,
                    "branch" to saved.branch.take(60),
                    "professionalStatus" to saved.status.take(60),
                    "careerGoal" to saved.goal.take(120),
                    "institute" to saved.institute.take(120),
                    "updatedAt" to com.google.firebase.firestore.FieldValue.serverTimestamp()
                )).addOnCompleteListener { onDone(coreResult.isSuccessful || saved.isComplete, false) }
            }
        }.addOnFailureListener { onDone(saved.isComplete, false) }
    }
}

/** Purana raasta (gate par pending naam/umar account me pakka karna). */
fun savePersonalProfile(
    context: android.content.Context,
    name: String,
    age: Int,
    guardianConsent: Boolean = false,
    onDone: () -> Unit
) {
    val user = com.google.firebase.auth.FirebaseAuth.getInstance().currentUser
    val old = user?.let { pendingPersonalProfileFull(context, it.uid) }
    val profile = PersonalProfile(
        name = name,
        username = old?.username.orEmpty(),
        age = age,
        branch = old?.branch.orEmpty(),
        status = old?.status.orEmpty(),
        goal = old?.goal.orEmpty(),
        institute = old?.institute.orEmpty(),
        guardianConsent = guardianConsent || (old?.guardianConsent ?: false)
    )
    if (profile.username.isBlank()) {
        // Username abhi nahi hai: phone me save karke setup par bhejo,
        // naam/umar dobara nahi bharna padega — pehle se bhare milenge.
        if (user != null) savePendingPersonalProfile(context, user.uid, profile)
        onDone()
    } else {
        savePersonalProfile(context, profile) { _, _ -> onDone() }
    }
}

val PROFILE_BRANCHES = listOf(
    "CSE / IT", "AIML (AI & ML)", "AIFS", "Data Science / AI", "ECE",
    "Electrical", "Mechanical", "Civil", "Chemical", "Biotech", "Other"
)
val PROFILE_STATUSES = listOf(
    "Student", "Working professional", "Job seeker", "Exam aspirant", "Other"
)

/**
 * Google/email login ke baad ek baar personal account poora karo:
 * username, umar aur professional details. Jo pehle save hai wo
 * bhara hua milta hai — dobara bharna nahi padta.
 */
@Composable
fun ProfileSetupScreen(initialName: String, onDone: () -> Unit) {
    val context = LocalContext.current
    val pending = remember {
        com.google.firebase.auth.FirebaseAuth.getInstance().currentUser?.uid
            ?.let { pendingPersonalProfileFull(context, it) }
    }
    var name by remember { mutableStateOf(pending?.name?.ifBlank { initialName } ?: initialName) }
    var username by remember { mutableStateOf(pending?.username.orEmpty()) }
    var ageText by remember {
        mutableStateOf(pending?.age?.takeIf { it in 5..120 }?.toString().orEmpty())
    }
    var branch by remember { mutableStateOf(pending?.branch.orEmpty()) }
    var status by remember { mutableStateOf(pending?.status.orEmpty()) }
    var goal by remember { mutableStateOf(pending?.goal.orEmpty()) }
    var institute by remember { mutableStateOf(pending?.institute.orEmpty()) }
    var guardianConsent by remember { mutableStateOf(pending?.guardianConsent ?: false) }
    var saving by remember { mutableStateOf(false) }
    var error by remember { mutableStateOf<String?>(null) }
    // Account par pehle se pakka username ho to wahi bhara dikhao —
    // doosra naam likhne par bhi wahi chalega, user atkega nahi.
    LaunchedEffect(Unit) {
        val uid = com.google.firebase.auth.FirebaseAuth.getInstance().currentUser?.uid
        if (uid != null) {
            com.google.firebase.firestore.FirebaseFirestore.getInstance()
                .collection("user_usernames").document(uid).get()
                .addOnSuccessListener { snap ->
                    val claimed = snap.getString("username").orEmpty()
                    if (claimed.isNotBlank()) username = claimed
                }
        }
    }
    Box(
        modifier = Modifier.fillMaxSize().background(MaterialTheme.colorScheme.background).padding(24.dp),
        contentAlignment = Alignment.Center
    ) {
        Column(
            modifier = Modifier.widthIn(max = 520.dp).fillMaxWidth().verticalScroll(rememberScrollState()),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                DtLogoMark(size = 44.dp)
                Column {
                    Text(tr("DhiTekhne"), style = MaterialTheme.typography.titleLarge,
                        color = MaterialTheme.colorScheme.onBackground, fontWeight = FontWeight.Bold)
                    Text(tr("DT — Buddhi aur kaushal, apna raasta khud banao."),
                        style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
            }
            Text(tr("Apna personal account poora karo"), style = MaterialTheme.typography.headlineMedium, color = MaterialTheme.colorScheme.onBackground, fontWeight = FontWeight.Bold)
            Text(
                tr("Bas ek baar: username, umar aur professional details. Save hote hi ye account se jud jayega — dobara nahi manga jayega, app ho ya website. Password yahan manga hi nahi jata."),
                style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant
            )
            OutlinedTextField(value = name, onValueChange = { name = it }, label = { Text(tr("Full name")) }, singleLine = true, modifier = Modifier.fillMaxWidth().testTag("profile_name_input"))
            OutlinedTextField(
                value = username,
                onValueChange = { username = it.lowercase().filter { ch -> ch.isLetterOrDigit() || ch == '_' }.take(20) },
                label = { Text(tr("Unique username (3-20: chhote akshar, number, _)")) },
                singleLine = true,
                modifier = Modifier.fillMaxWidth().testTag("profile_username_input")
            )
            OutlinedTextField(value = ageText, onValueChange = { ageText = it.filter { ch -> ch.isDigit() }.take(3) }, label = { Text(tr("Umar (age)")) }, singleLine = true, keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number), modifier = Modifier.fillMaxWidth().testTag("profile_age_input"))
            Text(tr("Branch / field"), style = MaterialTheme.typography.labelLarge, color = MaterialTheme.colorScheme.onBackground)
            ProfileChoiceChips(PROFILE_BRANCHES, branch) { branch = it }
            Text(tr("Abhi aap kya kar rahe hain?"), style = MaterialTheme.typography.labelLarge, color = MaterialTheme.colorScheme.onBackground)
            ProfileChoiceChips(PROFILE_STATUSES, status) { status = it }
            OutlinedTextField(value = institute, onValueChange = { institute = it.take(120) }, label = { Text(tr("College / company (chaaho to)")) }, singleLine = true, modifier = Modifier.fillMaxWidth().testTag("profile_institute_input"))
            OutlinedTextField(value = goal, onValueChange = { goal = it.take(120) }, label = { Text(tr("Career lakshya (chaaho to)")) }, singleLine = true, modifier = Modifier.fillMaxWidth().testTag("profile_goal_input"))
            val ageNum = ageText.trim().toIntOrNull() ?: 0
            if (ageNum in 5..17) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Checkbox(checked = guardianConsent, onCheckedChange = { guardianConsent = it }, modifier = Modifier.testTag("profile_guardian_consent"))
                    Text(tr("Meri umar 18 se kam hai aur mere mata-pita/abhibhavak ne account banane ki anumati di hai."), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
            }
            if (error != null) Text(tr(error!!), color = TrackResearchAccent, style = MaterialTheme.typography.bodySmall)
            Button(
                onClick = {
                    val age = ageText.trim().toIntOrNull() ?: 0
                    val cleanUsername = username.trim().lowercase()
                    when {
                        name.trim().length < 2 -> error = "Please enter your full name."
                        !cleanUsername.matches(Regex("^[a-z0-9_]{3,20}$")) ->
                            error = "Username 3-20 akshar rakho: chhote English akshar, number aur underscore."
                        age !in 5..120 -> error = "Sahi umar likho (5 se 120 ke beech)."
                        age < 18 && !guardianConsent -> error = "18 se kam umar ke liye mata-pita/abhibhavak ki anumati ka tick zaroori hai."
                        branch.isBlank() -> error = "Apni branch / field chuno."
                        status.isBlank() -> error = "Abhi aap kya kar rahe hain, ye chuno."
                        else -> {
                            saving = true; error = null
                            val profile = PersonalProfile(
                                name = name.trim(), username = cleanUsername, age = age,
                                branch = branch, status = status, goal = goal.trim(),
                                institute = institute.trim(), guardianConsent = guardianConsent
                            )
                            savePersonalProfile(context, profile) { ok, taken ->
                                saving = false
                                if (ok) onDone()
                                else error = if (taken)
                                    "Ye username kisi aur ne liya hua hai. Doosra username chun kar phir koshish karo — naam aur umar save ho chuke hain, dobara nahi bharna padega."
                                else
                                    "Save nahi ho paya — saari details bhar kar phir Save dabao."
                            }
                        }
                    }
                },
                enabled = !saving,
                modifier = Modifier.fillMaxWidth().height(52.dp).testTag("profile_save_button")
            ) { Text(tr(if (saving) "Save ho raha hai..." else "Save karo aur app kholo")) }
        }
    }
}

@Composable
private fun ProfileChoiceChips(options: List<String>, selected: String, onSelect: (String) -> Unit) {
    Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
        options.chunked(3).forEach { rowOptions ->
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.fillMaxWidth()) {
                rowOptions.forEach { option ->
                    val isSelected = selected == option
                    Surface(
                        modifier = Modifier.weight(1f).clickable { onSelect(option) }
                            .testTag("profile_choice_" + option.lowercase().replace(" ", "_").replace("/", "")),
                        shape = RoundedCornerShape(12.dp),
                        color = if (isSelected) TrackDeAccent.copy(alpha = 0.22f) else MaterialTheme.colorScheme.surface,
                        border = BorderStroke(1.dp, if (isSelected) TrackDeAccent else MaterialTheme.colorScheme.onSurfaceVariant.copy(alpha = 0.4f))
                    ) {
                        Text(
                            tr(option),
                            modifier = Modifier.padding(horizontal = 8.dp, vertical = 10.dp),
                            style = MaterialTheme.typography.labelMedium,
                            color = MaterialTheme.colorScheme.onBackground,
                            fontWeight = if (isSelected) FontWeight.Bold else FontWeight.Normal
                        )
                    }
                }
                repeat(3 - rowOptions.size) { Spacer(modifier = Modifier.weight(1f)) }
            }
        }
    }
}
