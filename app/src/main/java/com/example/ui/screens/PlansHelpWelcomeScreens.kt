package com.example

// MainActivity.kt se alag kiya gaya (2026-12-21 startup sudhaar):
// Plans, Help aur Welcome screen yahan hain taaki MainActivity chhota
// aur maintain karne layak rahe. Package abhi com.example hi hai;
// ui.screens me le jana agla kadam hai.

import com.example.ui.L10n
import com.example.ui.tr
import com.example.ui.trf
import android.os.Bundle
import android.widget.Toast
import android.net.Uri
import android.content.Intent
import android.content.Context
import android.content.ClipboardManager
import android.content.ClipData
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.tween
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.graphics.graphicsLayer
import com.example.ui.components.AnimatedProgressBar
import com.example.ui.components.rememberBreathingScale
import com.example.ui.components.rememberPressScale
import com.example.ui.components.rememberReducedMotion
import com.example.ui.components.LegendCreditText
import com.example.ui.components.LegendPhoto
import com.example.ui.components.DtLogoMark
import com.example.ui.components.LiveBadge
import com.example.ui.components.rememberLogoBlinkAlpha
import com.example.ui.screens.HackathonDemoScreen
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.ui.draw.clip
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBars
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawing
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.outlined.Logout
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material.icons.filled.Code
import androidx.compose.material.icons.filled.Public
import androidx.compose.material.icons.filled.School
import androidx.compose.material.icons.filled.SelfImprovement
import androidx.compose.material.icons.filled.Work
import androidx.compose.material.icons.filled.EmojiEvents
import androidx.compose.material.icons.filled.Help
import androidx.compose.material.icons.filled.Newspaper
import androidx.compose.material.icons.filled.SmartToy
import androidx.compose.material.icons.filled.WorkspacePremium
import androidx.compose.material.icons.outlined.AdminPanelSettings
import androidx.compose.material.icons.outlined.MoreVert
import kotlinx.coroutines.tasks.await
import androidx.compose.material.icons.outlined.Code
import androidx.compose.material.icons.outlined.DarkMode
import androidx.compose.material.icons.outlined.LightMode
import androidx.compose.material.icons.outlined.Person
import androidx.compose.material.icons.outlined.Public
import androidx.compose.material.icons.outlined.School
import androidx.compose.material.icons.outlined.SelfImprovement
import androidx.compose.material.icons.outlined.WorkOutline
import androidx.compose.material.icons.outlined.EmojiEvents
import androidx.compose.material.icons.outlined.HelpOutline
import androidx.compose.material.icons.outlined.Newspaper
import androidx.compose.material.icons.outlined.SmartToy
import androidx.compose.material.icons.outlined.WorkspacePremium
import androidx.compose.material.icons.outlined.ZoomIn
import androidx.compose.material.icons.outlined.ZoomOut
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.DropdownMenu
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.Button
import androidx.compose.runtime.mutableLongStateOf
import androidx.compose.material3.Checkbox
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.ExtendedFloatingActionButton
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.SnackbarHost
import androidx.compose.material3.SnackbarHostState
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.TopAppBar
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.key
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.unit.Density
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.credentials.CredentialManager
import androidx.lifecycle.ViewModelProvider.AndroidViewModelFactory.Companion.APPLICATION_KEY
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.lifecycle.viewmodel.initializer
import androidx.lifecycle.viewmodel.viewModelFactory
import com.example.data.ai.DhiTekhneAiService
import com.example.data.catalog.CareerAndWellnessCatalog
import com.example.data.catalog.CurriculumCatalog
import com.example.data.catalog.NotebookAndChallengeCatalog
import com.example.data.catalog.RefreshmentCatalog
import com.example.data.firebase.DhiTekhneRepository
import com.example.data.firebase.dhiTekhneFirestore
import com.example.data.firebase.configureAppCheck
import com.example.data.firebase.signOutUser
import com.example.data.model.UiState
import com.example.ui.screens.AuthScreen
import com.example.ui.screens.ProfileSetupScreen
import com.example.ui.screens.pendingPersonalProfile
import com.example.ui.screens.personalProfileDoneLocally
import com.example.ui.screens.savePersonalProfile
import com.example.ui.screens.CareerHubScreen
import com.example.ui.screens.LearnScreen
import com.example.ui.screens.LibraryScreen
import com.example.ui.screens.NotebookScreen
import com.example.ui.screens.OwnerDashboardScreen
import com.example.ui.screens.PracticeScreen
import com.example.ui.screens.ProgressReportScreen
import com.example.ui.screens.ResearchFeedScreen
import com.example.ui.screens.ReviewsSection
import com.example.ui.screens.RoadmapScreen
import com.example.ui.screens.TopicDetailScreen
import com.example.ui.screens.WandaScreen
import com.example.ui.screens.WellnessMotivationScreen
import com.example.ui.theme.DhiTekhneTheme
import com.example.viewmodel.DhiTekhneViewModel
import com.google.firebase.Firebase
import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.auth.auth
import kotlin.math.roundToInt

@Composable
internal fun PlansSection(
    onOpenProfile: () -> Unit,
    onOpenHelp: () -> Unit,
    userEmail: String = "",
    entitlement: com.example.data.firebase.PremiumEntitlement? = null,
    onSubmitPremium: (String, String, String) -> Unit = { _, _, _ -> },
    modifier: Modifier = Modifier
) {
    val context = LocalContext.current
    var payPlan by rememberSaveable { mutableStateOf("Premium ₹199") }
    var payEmail by rememberSaveable(userEmail) { mutableStateOf(userEmail) }
    var payTxn by rememberSaveable { mutableStateOf("") }
    // Demo-video coupon: bhugtan se pehle apply karo, keemat sach me kam
    // hoti hai (Premium ₹149, Pro ₹399). Galat code par keemat nahi badalti.
    var couponInput by rememberSaveable { mutableStateOf("") }
    var couponApplied by rememberSaveable { mutableStateOf(false) }
    var couponMessage by rememberSaveable { mutableStateOf("") }
    val premiumAmount = if (couponApplied) 149 else 199
    val proAmount = if (couponApplied) 399 else 499
    // Apna payment interface: coupon ke baad plan + tareeka chuno.
    // UPI asal hai; Card/Netbanking Razorpay DEMO hai — asal paisa nahi
    // lagega, card jaankari yahan kabhi nahi li jati, demo se Premium
    // sakriya nahi hota.
    var checkoutPlan by rememberSaveable { mutableStateOf("Premium") }
    var checkoutMethod by rememberSaveable { mutableStateOf("UPI") }
    // Payment page alag hai: Plans par click karne ke baad hi khulta hai,
    // coupon/QR sirf wahi dikhte hain. Band karne par QR bhi band.
    var showPaymentPage by rememberSaveable { mutableStateOf(false) }
    var showRazorpayDemo by rememberSaveable { mutableStateOf(false) }
    var demoMessage by rememberSaveable { mutableStateOf("") }
    // Apna gateway: QR baar-baar nahi dikhta. "Bhugtan karo" dabane par hi
    // chuni rakam ka QR 10 minute ke liye sakriya hota hai, phir khud band.
    var paySessionStartedAt by rememberSaveable { mutableLongStateOf(0L) }
    var paySessionPlan by rememberSaveable { mutableStateOf("") }
    var paySessionAmount by rememberSaveable { mutableIntStateOf(0) }
    var paySessionMessage by rememberSaveable { mutableStateOf("") }
    var payNowMs by remember { mutableLongStateOf(System.currentTimeMillis()) }
    val paySessionActive = com.example.data.firebase.PaymentGatewayPolicy
        .isSessionActive(paySessionStartedAt, payNowMs)
    LaunchedEffect(paySessionStartedAt) {
        while (paySessionStartedAt > 0L) {
            payNowMs = System.currentTimeMillis()
            if (!com.example.data.firebase.PaymentGatewayPolicy.isSessionActive(paySessionStartedAt, payNowMs)) {
                paySessionStartedAt = 0L
                paySessionMessage = "QR ka 10 minute poora ho gaya — QR band kar diya gaya hai. Naya QR chahiye to Bhugtan karo phir se dabao."
                break
            }
            kotlinx.coroutines.delay(500)
        }
    }
    fun stopPaySession(message: String = "") {
        if (paySessionStartedAt > 0L) paySessionMessage = message
        paySessionStartedAt = 0L
    }
    fun openUpi(amount: Int, planName: String) {
        payPlan = planName
        val uri = Uri.parse(com.example.data.firebase.PaymentGatewayPolicy.upiUri(amount, planName.substringBefore(" ")))
        try {
            context.startActivity(Intent(Intent.ACTION_VIEW, uri))
        } catch (e: Exception) {
            Toast.makeText(context, tr("No UPI app found. QR scan karo ya UPI ID copy karo."), Toast.LENGTH_LONG).show()
        }
    }
    Column(
        modifier = modifier.verticalScroll(rememberScrollState()).padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        if (!showPaymentPage) {
        Text(tr("Plans"), style = MaterialTheme.typography.headlineSmall, fontWeight = FontWeight.Bold)
        Text(
            tr("Core learning hamesha free hai. Premium/Pro me planner, analytics, offline pack aur certificate jaise saboot wale tools milte hain."),
            style = MaterialTheme.typography.bodyMedium,
            color = MaterialTheme.colorScheme.onSurfaceVariant
        )
        if (entitlement != null && entitlement.plan.isNotBlank()) {
            val live = entitlement.isLive()
            val expiryText = if (entitlement.expiresAtMs > 0L) {
                java.text.SimpleDateFormat("dd MMM yyyy, hh:mm a", java.util.Locale.getDefault())
                    .format(java.util.Date(entitlement.expiresAtMs))
            } else ""
            Surface(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(18.dp),
                color = MaterialTheme.colorScheme.surfaceContainerLow,
                border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant)
            ) {
                Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    Text(
                        tr(when {
                            live && entitlement.status == "active" ->
                                "Your account: " + entitlement.plan + " is active" + if (expiryText.isNotBlank()) " until " + expiryText + "." else "."
                            live ->
                                "Your account: provisional " + entitlement.plan + " access is active" + if (expiryText.isNotBlank()) " until " + expiryText else "" +
                                    " while payment verification is completed. The full month will be activated on this account after verification — no code is needed."
                            entitlement.status == "rejected" ->
                                "Your account: the last payment could not be verified. Please check the transaction ID or contact Help & Feedback."
                            else ->
                                "Your account: " + entitlement.plan + " access has ended. You may renew from the plans below; core learning remains free."
                        }),
                        style = MaterialTheme.typography.bodyMedium,
                        fontWeight = FontWeight.Bold
                    )
                }
            }
        }
        Surface(
            modifier = Modifier.fillMaxWidth().testTag("payment_entry"),
            shape = RoundedCornerShape(18.dp),
            color = MaterialTheme.colorScheme.surfaceContainerLow,
            border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant)
        ) {
            Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Text(tr("Payment page alag hai"), style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
                Text(
                    tr("Plan chuno aur click karo — alag payment page khulega. Coupon, bhugtan ka tareeka aur QR sirf usi payment page par dikhenge; Plans page par QR nahi dikhta."),
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
                Button(onClick = { checkoutPlan = "Premium"; checkoutMethod = "UPI"; showPaymentPage = true }, modifier = Modifier.fillMaxWidth().testTag("open_payment_page")) { Text(tr("Premium payment page kholo")) }
                OutlinedButton(onClick = { checkoutPlan = "Pro"; checkoutMethod = "UPI"; showPaymentPage = true }, modifier = Modifier.fillMaxWidth()) { Text(tr("Pro payment page kholo")) }
            }
        }
        listOf(
            Triple("Free ₹0", "Learn, Practice, Career, Refreshment, AI Helper, News, Hackathon aur Help — core learning free.", "Hamesha free"),
            Triple(if (couponApplied) "Premium ₹149/month" else "Premium ₹199/month", "Weekly planner, DSA analytics, offline pack and Progress Certificate.", "Share your profile for the certificate"),
            Triple(if (couponApplied) "Pro ₹399" else "Pro ₹499", "Premium sab kuch + Field Lab deep playbooks aur evaluation checklist.", "Gehri engineering soch ke liye")
        ).forEach { (title, body, note) ->
            Surface(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(18.dp),
                color = MaterialTheme.colorScheme.surfaceContainerLow,
                border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant)
            ) {
                Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    Text(tr(title), style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
                    Text(tr(body), style = MaterialTheme.typography.bodyMedium)
                    Text(tr(note), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.secondary, fontWeight = FontWeight.Bold)
                    if (title.startsWith("Premium")) {
                        Button(onClick = { checkoutPlan = "Premium"; checkoutMethod = "UPI"; showPaymentPage = true }, modifier = Modifier.fillMaxWidth().testTag("open_payment_premium")) { Text(tr("Premium payment page kholo")) }
                    }
                    if (title.startsWith("Pro")) {
                        Button(onClick = { checkoutPlan = "Pro"; checkoutMethod = "UPI"; showPaymentPage = true }, modifier = Modifier.fillMaxWidth().testTag("open_payment_pro")) { Text(tr("Pro payment page kholo")) }
                    }
                }
            }
        }
        Surface(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(18.dp),
            color = MaterialTheme.colorScheme.surfaceVariant,
            border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant)
        ) {
            Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Text(tr("Certificate kaise milega?"), style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
                Text(
                    tr("1) Complete and share your profile. 2) Choose Premium or Pro, pay by UPI and submit the transaction ID: provisional access starts on your account immediately, and the full month is activated after payment verification. 3) The certificate carries your name and progress. It is a self-progress certificate, not a university or company degree."),
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
                Button(onClick = onOpenProfile, modifier = Modifier.fillMaxWidth()) { Text(tr("Mera Profile kholo")) }
                OutlinedButton(onClick = onOpenHelp, modifier = Modifier.fillMaxWidth()) { Text(tr("Payment me madad chahiye? Help & Feedback")) }
            }
        }
        }
        if (showPaymentPage) {
        OutlinedButton(onClick = { stopPaySession(""); showPaymentPage = false }, modifier = Modifier.testTag("payment_back")) { Text(tr("Plans par wapas")) }
        Text(tr("Payment page"), style = MaterialTheme.typography.headlineSmall, fontWeight = FontWeight.Bold)
        Text(
            tr("Ye alag payment page hai. Coupon yahi lagega aur QR sirf yahi dikhega — Bhugtan karo dabane par 10 minute ke liye."),
            style = MaterialTheme.typography.bodyMedium,
            color = MaterialTheme.colorScheme.onSurfaceVariant
        )
        Surface(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(18.dp),
            color = MaterialTheme.colorScheme.surfaceContainerLow,
            border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant)
        ) {
            Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Text(tr("Coupon code hai? Bhugtan se pehle yahan lagao"), style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
                Text(
                    tr("Demo video wala coupon lagane par Premium ₹199 ki jagah ₹149 aur Pro ₹499 ki jagah ₹399 lagega — UPI button me kam rakam bhari milegi. Galat code par keemat nahi badlegi."),
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
                OutlinedTextField(
                    value = couponInput,
                    onValueChange = { couponInput = it.uppercase() },
                    label = { Text(tr("Coupon code")) },
                    modifier = Modifier.fillMaxWidth(),
                    singleLine = true,
                    enabled = !couponApplied
                )
                if (!couponApplied) {
                    Button(onClick = {
                        if (com.example.data.firebase.PremiumPolicy.isValidCoupon(couponInput)) {
                            couponApplied = true
                            stopPaySession("Coupon badal gaya — purana QR band kar diya gaya hai. Bhugtan karo dabane par nayi rakam ka QR aayega.")
                            couponMessage = "Coupon lag gaya — Premium ab ₹149, Pro ab ₹399. UPI button se kam rakam hi bhejo."
                        } else {
                            couponMessage = "Ye coupon code sahi nahi laga — keemat wahi hai. Code jaanch kar phir koshish karo."
                        }
                    }, modifier = Modifier.fillMaxWidth()) { Text(tr("Coupon lagao")) }
                } else {
                    OutlinedButton(onClick = {
                        couponApplied = false
                        stopPaySession("Coupon badal gaya — purana QR band kar diya gaya hai. Bhugtan karo dabane par nayi rakam ka QR aayega.")
                        couponInput = ""
                        couponMessage = "Coupon hat gaya — keemat Premium ₹199, Pro ₹499 hai."
                    }, modifier = Modifier.fillMaxWidth()) { Text(tr("Coupon hatao")) }
                }
                if (couponMessage.isNotBlank()) {
                    Text(tr(couponMessage), style = MaterialTheme.typography.bodyMedium, fontWeight = FontWeight.Bold)
                }
            }
        }
        Surface(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(18.dp),
            color = MaterialTheme.colorScheme.surfaceContainerLow,
            border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant)
        ) {
            Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Text(tr("Apna payment interface — coupon ke baad yahan se bhugtan chuno"), style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
                Text(
                    tr("UPI asal hai. Card aur Netbanking abhi Razorpay DEMO hai — asal paisa nahi lagega, card ki jaankari yahan kabhi mat likho, aur demo se Premium sakriya nahi hoga."),
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
                Text(tr("Plan chuno"), style = MaterialTheme.typography.labelLarge, fontWeight = FontWeight.Bold)
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    listOf("Premium", "Pro").forEach { plan ->
                        if (checkoutPlan == plan) {
                            Button(onClick = { if (checkoutPlan != plan) stopPaySession("Plan badal gaya — purana QR band kar diya gaya hai."); checkoutPlan = plan }, modifier = Modifier.weight(1f)) { Text(tr(plan)) }
                        } else {
                            OutlinedButton(onClick = { if (checkoutPlan != plan) stopPaySession("Plan badal gaya — purana QR band kar diya gaya hai."); checkoutPlan = plan }, modifier = Modifier.weight(1f)) { Text(tr(plan)) }
                        }
                    }
                }
                Text(tr("Bhugtan ka tareeka"), style = MaterialTheme.typography.labelLarge, fontWeight = FontWeight.Bold)
                listOf("UPI (asal)" to "UPI", "Card — Razorpay DEMO" to "CARD", "Netbanking — Razorpay DEMO" to "NETBANKING").forEach { (label, value) ->
                    if (checkoutMethod == value) {
                        Button(onClick = { if (checkoutMethod != value) stopPaySession("Bhugtan ka tareeka badal gaya — purana QR band kar diya gaya hai."); checkoutMethod = value }, modifier = Modifier.fillMaxWidth()) { Text(tr(label)) }
                    } else {
                        OutlinedButton(onClick = { if (checkoutMethod != value) stopPaySession("Bhugtan ka tareeka badal gaya — purana QR band kar diya gaya hai."); checkoutMethod = value }, modifier = Modifier.fillMaxWidth()) { Text(tr(label)) }
                    }
                }
                val listPrice = if (checkoutPlan == "Pro") 499 else 199
                val discount = if (couponApplied) (if (checkoutPlan == "Pro") 100 else 50) else 0
                val total = listPrice - discount
                Text(
                    tr(checkoutPlan + ": keemat ₹" + listPrice + " − chhoot ₹" + discount + " = kul ₹" + total),
                    style = MaterialTheme.typography.titleMedium,
                    fontWeight = FontWeight.Bold
                )
                Text(
                    tr("QR yahan hamesha nahi dikhta. Bhugtan karo dabane par hi chuni rakam ka QR 10 minute ke liye sakriya hoga."),
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
                Button(onClick = {
                    if (checkoutMethod == "UPI") {
                        paySessionPlan = checkoutPlan
                        paySessionAmount = total
                        payPlan = checkoutPlan + " ₹" + total
                        paySessionMessage = ""
                        payNowMs = System.currentTimeMillis()
                        paySessionStartedAt = payNowMs
                    } else {
                        stopPaySession()
                        showRazorpayDemo = true
                        demoMessage = ""
                    }
                }, modifier = Modifier.fillMaxWidth().testTag("pay_now_button")) { Text(tr("Bhugtan karo")) }
                if (paySessionMessage.isNotBlank() && !paySessionActive) {
                    Text(tr(paySessionMessage), style = MaterialTheme.typography.bodyMedium, fontWeight = FontWeight.Bold)
                }
                if (paySessionActive) {
                    val qrBitmap = remember(paySessionStartedAt, paySessionAmount, paySessionPlan) {
                        try {
                            val matrix = com.google.zxing.qrcode.QRCodeWriter().encode(
                                com.example.data.firebase.PaymentGatewayPolicy.upiUri(paySessionAmount, paySessionPlan),
                                com.google.zxing.BarcodeFormat.QR_CODE, 720, 720
                            )
                            val bmp = android.graphics.Bitmap.createBitmap(720, 720, android.graphics.Bitmap.Config.ARGB_8888)
                            for (x in 0 until 720) for (y in 0 until 720) {
                                bmp.setPixel(x, y, if (matrix[x, y]) android.graphics.Color.BLACK else android.graphics.Color.WHITE)
                            }
                            bmp
                        } catch (e: Exception) { null }
                    }
                    Surface(
                        modifier = Modifier.fillMaxWidth().testTag("pay_qr_session"),
                        shape = RoundedCornerShape(16.dp),
                        color = MaterialTheme.colorScheme.surfaceVariant,
                        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant)
                    ) {
                        Column(
                            modifier = Modifier.padding(14.dp),
                            verticalArrangement = Arrangement.spacedBy(8.dp),
                            horizontalAlignment = Alignment.CenterHorizontally
                        ) {
                            Text(
                                tr(paySessionPlan + " — ₹" + paySessionAmount + " ka QR sakriya hai"),
                                style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold
                            )
                            Text(
                                tr("Bacha samay: " + com.example.data.firebase.PaymentGatewayPolicy.countdownText(paySessionStartedAt, payNowMs)),
                                style = MaterialTheme.typography.titleLarge, fontWeight = FontWeight.Black,
                                modifier = Modifier.testTag("pay_qr_countdown")
                            )
                            Text(
                                tr("Chuni rakam QR me band hai — khud rakam mat likho. Bhugtan se pehle naam jaancho: KRISHRAJ SHUKLA."),
                                style = MaterialTheme.typography.bodySmall, textAlign = TextAlign.Center
                            )
                            if (qrBitmap != null) {
                                Image(bitmap = qrBitmap.asImageBitmap(), contentDescription = tr("UPI QR code"), modifier = Modifier.size(260.dp))
                            }
                            Button(onClick = { openUpi(paySessionAmount, paySessionPlan + " ₹" + paySessionAmount) }, modifier = Modifier.fillMaxWidth()) {
                                Text(tr("UPI app me ₹" + paySessionAmount + " bhugtan karo"))
                            }
                            OutlinedButton(onClick = {
                                val cm = context.getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager
                                cm.setPrimaryClip(ClipData.newPlainText("DhiTekhne UPI", com.example.data.firebase.PaymentGatewayPolicy.UPI_ID))
                                Toast.makeText(context, tr("UPI ID copied. Please verify the payee name: KRISHRAJ SHUKLA."), Toast.LENGTH_LONG).show()
                            }, modifier = Modifier.fillMaxWidth()) { Text(tr("Copy UPI ID")) }
                            OutlinedButton(onClick = { stopPaySession("QR band kar diya gaya hai.") }, modifier = Modifier.fillMaxWidth()) { Text(tr("QR band karo")) }
                        }
                    }
                }
                OutlinedButton(onClick = {
                    val subject = Uri.encode("DhiTekhne purchase jaankari — " + checkoutPlan + " ₹" + total + if (checkoutMethod == "UPI") "" else " (DEMO)")
                    val bodyText = Uri.encode(
                        "Namaste,\n\nDhiTekhne purchase ki poori jaankari:\nPlan: " + checkoutPlan +
                        "\nKeemat: ₹" + listPrice +
                        "\nCoupon: " + (if (couponApplied) "DEMOVIDEO" else "koi nahi") +
                        "\nChhoot: ₹" + discount +
                        "\nKul rakam: ₹" + total +
                        "\nBhugtan ka tareeka: " + checkoutMethod + (if (checkoutMethod == "UPI") " (asal)" else " (Razorpay DEMO — asal paisa nahi laga, ye asal purchase nahi hai)") +
                        "\nTransaction ID: " + payTxn.trim() +
                        "\nMera email: " + payEmail.trim() +
                        "\n\nDhanyavaad."
                    )
                    try {
                        context.startActivity(Intent(Intent.ACTION_SENDTO, Uri.parse("mailto:krishrajshukla@gmail.com?subject=" + subject + "&body=" + bodyText)))
                    } catch (e: Exception) {
                        Toast.makeText(context, tr("No email app found. Please contact us via Help & Feedback."), Toast.LENGTH_LONG).show()
                    }
                }, modifier = Modifier.fillMaxWidth()) { Text(tr("Purchase ki jaankari owner ko email karo")) }
                if (showRazorpayDemo) {
                    Surface(
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(16.dp),
                        color = MaterialTheme.colorScheme.surfaceVariant,
                        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant)
                    ) {
                        Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                            Text(tr("RAZORPAY DEMO — asal bhugtan nahi hai"), style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
                            Text(
                                tr("DEMO: " + checkoutPlan + " ₹" + listPrice + " − chhoot ₹" + discount + " = ₹" + total + " · " + checkoutMethod),
                                style = MaterialTheme.typography.bodyMedium
                            )
                            Button(onClick = {
                                demoMessage = "DEMO safal dikhaya gaya — ye asal purchase nahi hai, paisa nahi kata aur Premium sakriya nahi hua."
                            }, modifier = Modifier.fillMaxWidth()) { Text(tr("DEMO bhugtan safal dikhao")) }
                            OutlinedButton(onClick = { showRazorpayDemo = false }, modifier = Modifier.fillMaxWidth()) { Text(tr("Band karo")) }
                            if (demoMessage.isNotBlank()) {
                                Text(tr(demoMessage), style = MaterialTheme.typography.bodyMedium, fontWeight = FontWeight.Bold)
                            }
                        }
                    }
                }
            }
        }
        Surface(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(18.dp),
            color = MaterialTheme.colorScheme.surfaceContainerLow,
            border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant)
        ) {
            Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Text(tr("Submit your transaction ID after payment"), style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
                Text(
                    tr("Isi payment page par Bhugtan karo dabane par chuni rakam ka QR sirf 10 minute ke liye sakriya hota hai; UPI app me bhi wahi rakam bhari milti hai. Please verify the payee name before paying: KRISHRAJ SHUKLA. After payment, submit the transaction / UTR ID here while signed in: provisional access starts on your account immediately for 72 hours, and the full month is activated on the same account after payment verification — no activation code is needed. This is a manual UPI process, not an automated checkout."),
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
                Text(tr("UPI ID aur QR sirf Bhugtan karo dabane ke baad 10 minute ke liye dikhte hain — baar-baar nahi."), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                OutlinedTextField(value = payPlan, onValueChange = { payPlan = it }, label = { Text(tr("Plan")) }, modifier = Modifier.fillMaxWidth(), singleLine = true)
                OutlinedTextField(value = payEmail, onValueChange = { payEmail = it }, label = { Text(tr("Your account email")) }, modifier = Modifier.fillMaxWidth(), singleLine = true)
                OutlinedTextField(value = payTxn, onValueChange = { payTxn = it }, label = { Text(tr("UPI transaction / UTR ID")) }, modifier = Modifier.fillMaxWidth(), singleLine = true)
                Button(onClick = {
                    if (!com.example.data.firebase.PremiumPolicy.isValidTransactionId(payTxn)) {
                        Toast.makeText(context, tr("Please enter a valid UPI transaction / UTR ID."), Toast.LENGTH_LONG).show()
                    } else {
                        onSubmitPremium(if (payPlan.startsWith("Pro")) "PRO" else "PREMIUM", payTxn, if (couponApplied) com.example.data.firebase.PremiumPolicy.COUPON_CODE else "")
                    }
                }, modifier = Modifier.fillMaxWidth()) { Text(tr("Submit transaction ID — activate on my account")) }
                OutlinedButton(onClick = {
                    if (!payEmail.contains("@") || payTxn.trim().length < 6) {
                        Toast.makeText(context, tr("Sahi email aur transaction ID likho."), Toast.LENGTH_LONG).show()
                    } else {
                        val subject = Uri.encode(trf("DhiTekhne %1\$s activation — transaction %2\$s", payPlan, payTxn.trim()))
                        val bodyText = Uri.encode(trf("Namaste,\n\nMaine DhiTekhne %1\$s ke liye UPI payment kiya hai.\nMera email: %2\$s\nUPI transaction / UTR ID: %3\$s\n\nKripya bhugtan ki jaanch karke poora 30 din ka access isi account/email par sakriya kar dijiye. Provisional access ke baad full month activation chahiye; activation code nahi chahiye.\nDhanyavaad.", payPlan, payEmail.trim(), payTxn.trim()))
                        try {
                            context.startActivity(Intent(Intent.ACTION_SENDTO, Uri.parse("mailto:krishrajshukla@gmail.com?subject=" + subject + "&body=" + bodyText)))
                        } catch (e: Exception) {
                            Toast.makeText(context, tr("No email app found. Please contact us via Help & Feedback."), Toast.LENGTH_LONG).show()
                        }
                    }
                }, modifier = Modifier.fillMaxWidth()) { Text(tr("Email support instead")) }
            }
        }
        }
    }
}

@Composable
internal fun HelpSection(onOpenPlans: () -> Unit, modifier: Modifier = Modifier) {
    val context = LocalContext.current
    Column(
        modifier = modifier.verticalScroll(rememberScrollState()).padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        Text(tr("Help & Feedback"), style = MaterialTheme.typography.headlineSmall, fontWeight = FontWeight.Bold)
        Text(
            tr("Found an issue or have a suggestion? Email our support team and we will review it. No GitHub account is needed."),
            style = MaterialTheme.typography.bodyMedium,
            color = MaterialTheme.colorScheme.onSurfaceVariant
        )
        Text(tr("Contact Us: live79584@gmail.com"), style = MaterialTheme.typography.bodyLarge, fontWeight = FontWeight.Bold)
        Text(tr("Har field ke Telegram channel — asal public link"), style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
        Text(
            tr("Jo field chahiye, usi ka channel yahin se kholo — Data Science, AI, Python, GATE, Coding, Hackathon aur Jobs. Ye channel DhiTekhne ke nahi hain; link jaanch kar diye gaye asal public link hain. Job/internship ke liye paisa kabhi mat do aur apply se pehle company ki official website par jaancho."),
            style = MaterialTheme.typography.bodyMedium,
            color = MaterialTheme.colorScheme.onSurfaceVariant
        )
        Surface(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(16.dp),
            color = MaterialTheme.colorScheme.surfaceContainerLow,
            border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant)
        ) {
            Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                Text(tr("Data Science"), style = MaterialTheme.typography.labelLarge, fontWeight = FontWeight.Bold, color = MaterialTheme.colorScheme.primary)
                Text(tr("Data Science by ODS.ai"), style = MaterialTheme.typography.titleSmall, fontWeight = FontWeight.Bold)
                Text(tr("AI, Big Data, ML, Statistics — Data Science ki har badi khabar aur seekh."), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                Button(onClick = {
                    try { context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://t.me/opendatascience"))) }
                    catch (e: Exception) { Toast.makeText(context, tr("Telegram nahi khula. Link browser me kholo: https://t.me/opendatascience"), Toast.LENGTH_LONG).show() }
                }, modifier = Modifier.fillMaxWidth()) { Text(tr("Telegram channel kholo")) }
            }
        }
        Surface(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(16.dp),
            color = MaterialTheme.colorScheme.surfaceContainerLow,
            border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant)
        ) {
            Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                Text(tr("AI / Machine Learning"), style = MaterialTheme.typography.labelLarge, fontWeight = FontWeight.Bold, color = MaterialTheme.colorScheme.primary)
                Text(tr("KDnuggets"), style = MaterialTheme.typography.titleSmall, fontWeight = FontWeight.Bold)
                Text(tr("AI, ML aur Data Science ke naye trend aur seekhne wale article."), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                Button(onClick = {
                    try { context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://t.me/KDnuggets"))) }
                    catch (e: Exception) { Toast.makeText(context, tr("Telegram nahi khula. Link browser me kholo: https://t.me/KDnuggets"), Toast.LENGTH_LONG).show() }
                }, modifier = Modifier.fillMaxWidth()) { Text(tr("Telegram channel kholo")) }
            }
        }
        Surface(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(16.dp),
            color = MaterialTheme.colorScheme.surfaceContainerLow,
            border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant)
        ) {
            Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                Text(tr("Python"), style = MaterialTheme.typography.labelLarge, fontWeight = FontWeight.Bold, color = MaterialTheme.colorScheme.primary)
                Text(tr("Python / Django"), style = MaterialTheme.typography.titleSmall, fontWeight = FontWeight.Bold)
                Text(tr("Python aur Django ke upyogi post aur sansadhan."), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                Button(onClick = {
                    try { context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://t.me/pythonl"))) }
                    catch (e: Exception) { Toast.makeText(context, tr("Telegram nahi khula. Link browser me kholo: https://t.me/pythonl"), Toast.LENGTH_LONG).show() }
                }, modifier = Modifier.fillMaxWidth()) { Text(tr("Telegram channel kholo")) }
            }
        }
        Surface(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(16.dp),
            color = MaterialTheme.colorScheme.surfaceContainerLow,
            border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant)
        ) {
            Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                Text(tr("GATE CS/DA"), style = MaterialTheme.typography.labelLarge, fontWeight = FontWeight.Bold, color = MaterialTheme.colorScheme.primary)
                Text(tr("Gate Smashers"), style = MaterialTheme.typography.titleSmall, fontWeight = FontWeight.Bold)
                Text(tr("GATE CS/DA ki taiyaari, lecture aur update."), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                Button(onClick = {
                    try { context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://t.me/gatesmashersofficial"))) }
                    catch (e: Exception) { Toast.makeText(context, tr("Telegram nahi khula. Link browser me kholo: https://t.me/gatesmashersofficial"), Toast.LENGTH_LONG).show() }
                }, modifier = Modifier.fillMaxWidth()) { Text(tr("Telegram channel kholo")) }
            }
        }
        Surface(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(16.dp),
            color = MaterialTheme.colorScheme.surfaceContainerLow,
            border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant)
        ) {
            Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                Text(tr("GATE"), style = MaterialTheme.typography.labelLarge, fontWeight = FontWeight.Bold, color = MaterialTheme.colorScheme.primary)
                Text(tr("GATE Wallah official"), style = MaterialTheme.typography.titleSmall, fontWeight = FontWeight.Bold)
                Text(tr("GATE update, notes, strategy aur live session."), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                Button(onClick = {
                    try { context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://t.me/gatewallah_official"))) }
                    catch (e: Exception) { Toast.makeText(context, tr("Telegram nahi khula. Link browser me kholo: https://t.me/gatewallah_official"), Toast.LENGTH_LONG).show() }
                }, modifier = Modifier.fillMaxWidth()) { Text(tr("Telegram channel kholo")) }
            }
        }
        Surface(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(16.dp),
            color = MaterialTheme.colorScheme.surfaceContainerLow,
            border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant)
        ) {
            Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                Text(tr("GATE CS/DA"), style = MaterialTheme.typography.labelLarge, fontWeight = FontWeight.Bold, color = MaterialTheme.colorScheme.primary)
                Text(tr("GO Classes"), style = MaterialTheme.typography.titleSmall, fontWeight = FontWeight.Bold)
                Text(tr("GATE CS/DA test, DPP aur taiyaari update."), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                Button(onClick = {
                    try { context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://t.me/goclasses_cse"))) }
                    catch (e: Exception) { Toast.makeText(context, tr("Telegram nahi khula. Link browser me kholo: https://t.me/goclasses_cse"), Toast.LENGTH_LONG).show() }
                }, modifier = Modifier.fillMaxWidth()) { Text(tr("Telegram channel kholo")) }
            }
        }
        Surface(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(16.dp),
            color = MaterialTheme.colorScheme.surfaceContainerLow,
            border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant)
        ) {
            Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                Text(tr("Coding / DSA"), style = MaterialTheme.typography.labelLarge, fontWeight = FontWeight.Bold, color = MaterialTheme.colorScheme.primary)
                Text(tr("Learn programming with CodeChef"), style = MaterialTheme.typography.titleSmall, fontWeight = FontWeight.Bold)
                Text(tr("CodeChef ke course, practice path aur contest update — official group."), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                Button(onClick = {
                    try { context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://t.me/learncpwithcodechef"))) }
                    catch (e: Exception) { Toast.makeText(context, tr("Telegram nahi khula. Link browser me kholo: https://t.me/learncpwithcodechef"), Toast.LENGTH_LONG).show() }
                }, modifier = Modifier.fillMaxWidth()) { Text(tr("Telegram channel kholo")) }
            }
        }
        Surface(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(16.dp),
            color = MaterialTheme.colorScheme.surfaceContainerLow,
            border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant)
        ) {
            Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                Text(tr("Hackathon"), style = MaterialTheme.typography.labelLarge, fontWeight = FontWeight.Bold, color = MaterialTheme.colorScheme.primary)
                Text(tr("WeMakeDevs"), style = MaterialTheme.typography.titleSmall, fontWeight = FontWeight.Bold)
                Text(tr("Hackathon aur developer event ki khabar, khaaskar Bharat me."), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                Button(onClick = {
                    try { context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://t.me/WeMakeDevs"))) }
                    catch (e: Exception) { Toast.makeText(context, tr("Telegram nahi khula. Link browser me kholo: https://t.me/WeMakeDevs"), Toast.LENGTH_LONG).show() }
                }, modifier = Modifier.fillMaxWidth()) { Text(tr("Telegram channel kholo")) }
            }
        }
        Surface(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(16.dp),
            color = MaterialTheme.colorScheme.surfaceContainerLow,
            border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant)
        ) {
            Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                Text(tr("Jobs / Internships"), style = MaterialTheme.typography.labelLarge, fontWeight = FontWeight.Bold, color = MaterialTheme.colorScheme.primary)
                Text(tr("Jobs and Internships India"), style = MaterialTheme.typography.titleSmall, fontWeight = FontWeight.Bold)
                Text(tr("India me job aur internship ke mauke. Apply karne se pehle company ki official website par jaancho; job ke liye paisa kabhi mat do."), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                Button(onClick = {
                    try { context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://t.me/jobsandinternshipsindia"))) }
                    catch (e: Exception) { Toast.makeText(context, tr("Telegram nahi khula. Link browser me kholo: https://t.me/jobsandinternshipsindia"), Toast.LENGTH_LONG).show() }
                }, modifier = Modifier.fillMaxWidth()) { Text(tr("Telegram channel kholo")) }
            }
        }

        Text(
            tr("Jawab kab milega? Aam taur par 2–3 kaam wale din me jawab dene ki koshish karte hain. Ye pakka vaada nahi hai — chhoti team hai, par har sandesh padha jata hai."),
            style = MaterialTheme.typography.bodyLarge
        )
        // Review upar dikhe — sirf asal user ka, jaanch ke baad; nakli nahi
        ReviewsSection()
        var faqQuery by rememberSaveable { mutableStateOf("") }
        OutlinedTextField(
            value = faqQuery,
            onValueChange = { faqQuery = it },
            label = { Text(tr("Sawaal khojo")) },
            modifier = Modifier.fillMaxWidth().testTag("help_faq_search"),
            singleLine = true
        )
        val faqs = listOf(
            tr("Premium kaise milega? Plans section me UPI bhugtan ki jaanch ke baad Premium sakriya hota hai; core learning hamesha free hai."),
            tr("Certificate kaise milega? Pehle apna profile share karo taaki naam aur progress certificate par aaye."),
            tr("Wanda jawab nahi de rahi? Internet ho to Wanda online jawab deti hai, warna app ke andar ke gyaan se.")
        )
        val shownFaqs = faqs.filter { faqQuery.isBlank() || it.contains(faqQuery.trim(), ignoreCase = true) }
        if (shownFaqs.isEmpty()) {
            Text(tr("Koi sawaal nahi mila — neeche form se poochh lo."), style = MaterialTheme.typography.bodyLarge)
        }
        shownFaqs.forEach { faq ->
            Text(faq, style = MaterialTheme.typography.bodyLarge)
        }
        var helpMessage by rememberSaveable { mutableStateOf("") }
        var helpStatus by rememberSaveable { mutableStateOf("") }
        var helpError by rememberSaveable { mutableStateOf(false) }
        OutlinedTextField(
            value = helpMessage,
            onValueChange = { helpMessage = it },
            label = { Text(tr("Apni baat likho")) },
            supportingText = { Text(tr("Kya hua, kahan hua aur kis device par — itna likho to sudhaar tez hoga. Password ya OTP kabhi mat bhejo.")) },
            isError = helpError,
            modifier = Modifier.fillMaxWidth().testTag("help_message_input"),
            minLines = 3
        )
        if (helpStatus.isNotEmpty()) {
            Text(
                tr(helpStatus),
                style = MaterialTheme.typography.bodyLarge,
                fontWeight = FontWeight.Bold,
                color = if (helpError) MaterialTheme.colorScheme.error else MaterialTheme.colorScheme.primary
            )
        }
        Button(
            onClick = {
                if (helpMessage.trim().length < 10) {
                    helpError = true
                    helpStatus = "Apni baat thodi aur saaf likho — kam se kam 10 akshar."
                } else {
                    helpError = false
                    val body = android.net.Uri.encode(helpMessage.trim())
                    val opened = runCatching {
                        context.startActivity(
                            android.content.Intent(
                                android.content.Intent.ACTION_SENDTO,
                                android.net.Uri.parse("mailto:live79584@gmail.com?subject=DhiTekhne%20Feedback&body=" + body)
                            )
                        )
                    }.isSuccess
                    helpStatus = if (opened) {
                        "Email app khul gaya — wahan Send dabana hai, tabhi sandesh jayega. Jawab aam taur par 2–3 kaam wale din me dene ki koshish karte hain."
                    } else {
                        "Koi email app nahi mila. Kripya Help & Feedback par email karo: live79584@gmail.com"
                    }
                    helpError = !opened
                }
            },
            modifier = Modifier.fillMaxWidth().testTag("help_section_email_button")
        ) { Text(tr("Email bhejo")) }
        OutlinedButton(onClick = onOpenPlans, modifier = Modifier.fillMaxWidth()) { Text(tr("Plans dekho")) }
        OutlinedButton(onClick = {
            runCatching {
                context.startActivity(
                    android.content.Intent(
                        android.content.Intent.ACTION_VIEW,
                        android.net.Uri.parse("https://www.linkedin.com/in/krishraj-shukla-265998276")
                    )
                )
            }
        }, modifier = Modifier.fillMaxWidth()) { Text(tr("Connect on LinkedIn — Krishraj Shukla")) }
    }
}


@Composable
internal fun WelcomeScreen(lang: String, onLangChange: (String) -> Unit, onStart: () -> Unit) {
    val welcomeIds = listOf("kalam", "aryabhata", "ada_lovelace", "turing", "marie_curie", "ramanujan")
    val welcomeLines = mapOf(
        "kalam" to "Sapne, mehnat aur rocket vigyaan",
        "aryabhata" to "Ganit aur khagol ki neev",
        "ada_lovelace" to "Pehli programmer ki soch",
        "turing" to "Computer ki neev",
        "marie_curie" to "Shodh me lagan",
        "ramanujan" to "Ganit ki pratibha"
    )
    val legends = welcomeIds.mapNotNull { id -> RefreshmentCatalog.legends.firstOrNull { it.id == id } }
    var index by rememberSaveable { mutableIntStateOf(0) }
    androidx.compose.runtime.LaunchedEffect(Unit) {
        while (true) {
            kotlinx.coroutines.delay(2200)
            if (legends.isNotEmpty()) index = (index + 1) % legends.size
        }
    }
    val primaryColor = MaterialTheme.colorScheme.primary
    val secondaryColor = MaterialTheme.colorScheme.secondary
    val tertiaryColor = MaterialTheme.colorScheme.tertiary
    val colors = listOf(primaryColor, secondaryColor, tertiaryColor, secondaryColor)
    val legend = legends.getOrNull(index)
    var botTick by rememberSaveable { mutableStateOf(false) }
    var botInput by rememberSaveable { mutableStateOf("") }
    var botMsg by rememberSaveable { mutableStateOf<String?>(null) }
    var botSeed by rememberSaveable { mutableIntStateOf(kotlin.random.Random.nextInt(1000, 99999)) }
    var botIssuedAt by rememberSaveable { mutableLongStateOf(System.currentTimeMillis()) }
    var botFails by rememberSaveable { mutableIntStateOf(0) }
    var botLockedUntil by rememberSaveable { mutableLongStateOf(0L) }
    var botLockLeft by rememberSaveable { mutableIntStateOf(0) }
    androidx.compose.runtime.LaunchedEffect(botLockedUntil) {
        while (System.currentTimeMillis() < botLockedUntil) {
            botLockLeft = ((botLockedUntil - System.currentTimeMillis() + 999) / 1000).toInt()
            kotlinx.coroutines.delay(500)
        }
        botLockLeft = 0
    }
    val botNumA = (botSeed % 9) + 3
    val botNumB = ((botSeed / 7) % 8) + 2
    val botMinus = botSeed % 2 == 0
    val botBig = maxOf(botNumA, botNumB)
    val botSmall = minOf(botNumA, botNumB)
    val botAnswer = if (botMinus) botBig - botSmall else botNumA + botNumB
    val botLabel = if (botMinus) "$botBig − $botSmall" else "$botNumA + $botNumB"

    @Composable
    fun WelcomeContent(modifier: Modifier = Modifier, scrollable: Boolean = true) {
        Column(
            modifier = (if (scrollable) modifier.verticalScroll(rememberScrollState()) else modifier).padding(24.dp),
            verticalArrangement = Arrangement.Center,
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            val logoAlpha = rememberLogoBlinkAlpha()
            Text(
                tr("DT"),
                style = MaterialTheme.typography.displayLarge,
                color = colors[index % colors.size],
                fontWeight = FontWeight.Black,
                modifier = Modifier.graphicsLayer { alpha = logoAlpha }
            )
            Spacer(modifier = Modifier.height(8.dp))
                Text(tr("Welcome to DhiTekhne"), style = MaterialTheme.typography.headlineLarge, color = MaterialTheme.colorScheme.onBackground, textAlign = TextAlign.Center)
                Text(
                    tr("Welcome to Legend Organizational Unit"),
                    style = MaterialTheme.typography.titleLarge,
                    color = colors[0],
                    fontWeight = FontWeight.Black,
                    textAlign = TextAlign.Center
                )
                Text(
                    tr("Buddhi aur kaushal se apna raasta — roz sudhaar, roshni ki taraf"),
                    style = MaterialTheme.typography.titleMedium,
                    color = colors[3],
                    fontWeight = FontWeight.Bold,
                    textAlign = TextAlign.Center
                )
                Text(
                    tr("The Web Platform Designed for Engineers"),
                    style = MaterialTheme.typography.titleMedium,
                    color = colors[3],
                    fontWeight = FontWeight.Bold,
                    textAlign = TextAlign.Center
                )
                Spacer(modifier = Modifier.height(6.dp))
                val hour = java.util.Calendar.getInstance().get(java.util.Calendar.HOUR_OF_DAY)
                val greeting = when (lang) {
                    "english" -> (if (hour < 12) "Good morning" else if (hour < 17) "Good afternoon" else "Good evening") +
                        ". Welcome to DhiTekhne, where consistent daily effort builds a career. Let us take today's first step."
                    "hindi" -> (if (hour < 12) "सुप्रभात" else if (hour < 17) "शुभ दोपहर" else "शुभ संध्या") +
                        "। DhiTekhne में आपका स्वागत है — जहाँ रोज़ की निरंतर मेहनत करियर बनाती है। आइए, आज का पहला कदम लेते हैं।"
                    else -> (if (hour < 12) "Good morning" else if (hour < 17) "Good afternoon" else "Good evening") +
                        ". DhiTekhne me aapka swagat hai — jahan roz ki nirantar mehnat career banati hai. Aaiye, aaj ka pehla kadam lete hain."
                }
                Text(
                    // Greeting pehle se chuni bhasha me hai.
                    greeting,
                    style = MaterialTheme.typography.bodyLarge,
                    color = MaterialTheme.colorScheme.secondary,
                    textAlign = TextAlign.Center
                )
                Spacer(modifier = Modifier.height(10.dp))
                Text(tr("Language / भाषा"), style = MaterialTheme.typography.labelLarge, color = MaterialTheme.colorScheme.onBackground)
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    listOf("english" to "English", "hinglish" to "Hinglish", "hindi" to "भाषा").forEach { (code, label) ->
                        val selected = lang == code
                        OutlinedButton(
                            onClick = { onLangChange(code) },
                            colors = ButtonDefaults.outlinedButtonColors(
                                containerColor = if (selected) MaterialTheme.colorScheme.primaryContainer
                                    else MaterialTheme.colorScheme.surface,
                                contentColor = if (selected) MaterialTheme.colorScheme.onPrimaryContainer else MaterialTheme.colorScheme.onSurface
                            ),
                            border = BorderStroke(
                                2.dp,
                                if (selected) MaterialTheme.colorScheme.primary
                                else MaterialTheme.colorScheme.outline
                            )
                        ) { Text(tr(label), fontWeight = if (selected) FontWeight.Bold else FontWeight.Medium) }
                    }
                }
                Text(
                    tr("Designed by engineers, for engineers"),
                    style = MaterialTheme.typography.bodyLarge,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
                Spacer(modifier = Modifier.height(20.dp))
                if (legend != null) {
                    Surface(
                        shape = RoundedCornerShape(24.dp),
                        color = MaterialTheme.colorScheme.surface,
                        border = BorderStroke(1.dp, colors[index % colors.size])
                    ) {
                        Column(
                            modifier = Modifier.padding(20.dp),
                            horizontalAlignment = Alignment.CenterHorizontally,
                            verticalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            LegendPhoto(legend = legend, sizeDp = 84)
                            Text(tr(legend.name), style = MaterialTheme.typography.titleLarge, color = MaterialTheme.colorScheme.onBackground, textAlign = TextAlign.Center)
                            Text(tr(welcomeLines[legend.id] ?: legend.field), style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant, textAlign = TextAlign.Center)
                            LegendCreditText(
                                legend = legend,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        }
                    }
                }
                Spacer(modifier = Modifier.height(14.dp))
                Text(
                    tr("Please confirm you are human and solve the short sum to continue."),
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    textAlign = TextAlign.Center
                )
                Spacer(modifier = Modifier.height(8.dp))
                run {
                    // Bot checker: tick + jod-ghata sum + samay jaanch + galat koshish par rukawat.
                    Surface(
                        shape = RoundedCornerShape(18.dp),
                        color = MaterialTheme.colorScheme.surface,
                        border = BorderStroke(1.5.dp, MaterialTheme.colorScheme.outline),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(modifier = Modifier.padding(16.dp)) {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                Checkbox(
                                    checked = botTick,
                                    onCheckedChange = {
                                        botTick = it; botMsg = null
                                        if (it && botInput.trim().toIntOrNull() == botAnswer && botLockLeft == 0) onStart()
                                    },
                                    modifier = Modifier.testTag("welcome_not_robot_tick")
                                )
                                Text(
                                    tr("I am not a robot"),
                                    style = MaterialTheme.typography.titleMedium,
                                    fontWeight = FontWeight.Bold,
                                    color = MaterialTheme.colorScheme.onSurface
                                )
                                Spacer(modifier = Modifier.weight(1f))
                                Text(tr("🛡️"), fontSize = 24.sp)
                            }
                            Spacer(modifier = Modifier.height(8.dp))
                            Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                                OutlinedTextField(
                                    value = botInput,
                                    onValueChange = {
                                        val newValue = it.filter { ch -> ch.isDigit() }.take(3)
                                        botInput = newValue; botMsg = null
                                        // Tick aur sum kisi bhi kram me — sahi jawab + tick = turant aage.
                                        if (botTick && newValue.trim().toIntOrNull() == botAnswer && botLockLeft == 0) onStart()
                                    },
                                    label = { Text(trf("Sum: %1\$s = ?", botLabel)) },
                                    singleLine = true,
                                    keyboardOptions = androidx.compose.foundation.text.KeyboardOptions(
                                        keyboardType = androidx.compose.ui.text.input.KeyboardType.Number
                                    ),
                                    modifier = Modifier.weight(1f).testTag("welcome_bot_sum_input")
                                )
                                Button(
                                    onClick = {
                                        when {
                                            botLockLeft > 0 -> botMsg = trf("Ruko, %1\$s second baki hain.", botLockLeft)
                                            !botTick -> botMsg = "Please tick \u201cI am not a robot\u201d first."
                                            botInput.trim().toIntOrNull() == botAnswer -> onStart()
                                            else -> {
                                                botFails++
                                                botMsg = trf("Incorrect answer. A new sum has been generated. (%1\$s/3)", botFails)
                                                if (botFails >= 3) botLockedUntil = System.currentTimeMillis() + minOf(120, 30 * (1 shl (botFails - 3))) * 1000L
                                                botSeed = kotlin.random.Random.nextInt(1000, 99999); botTick = false; botInput = ""; botIssuedAt = System.currentTimeMillis()
                                            }
                                        }
                                    },
                                    enabled = botLockLeft == 0,
                                    modifier = Modifier.height(52.dp).testTag("welcome_start_button")
                                ) { Text(tr("Explore Now")) }
                            }
                            if (botLockLeft > 0) {
                                Spacer(modifier = Modifier.height(6.dp))
                                Text(
                                    trf("⏳ Bahut galat koshish ho gayi. %1\$s second ruko, phir naya sum milega.", botLockLeft),
                                    style = MaterialTheme.typography.bodySmall,
                                    color = MaterialTheme.colorScheme.error
                                )
                            }
                            if (botMsg != null) {
                                Spacer(modifier = Modifier.height(6.dp))
                                Text(tr(botMsg!!), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.error)
                            }
                            Spacer(modifier = Modifier.height(6.dp))
                            Text(
                                tr("This check deters automated access. Account security is enforced by Firebase Authentication and Firestore rules."),
                                style = MaterialTheme.typography.bodySmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        }
                    }
                }
            Spacer(modifier = Modifier.height(18.dp))
            Text(
                tr("Developed and designed by Krishraj Shukla"),
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
                textAlign = TextAlign.Center
            )
        }
    }

    Surface(modifier = Modifier.fillMaxSize(), color = MaterialTheme.colorScheme.background) {
        Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
            WelcomeContent(modifier = Modifier.widthIn(max = 620.dp).fillMaxWidth())
        }
    }
}
