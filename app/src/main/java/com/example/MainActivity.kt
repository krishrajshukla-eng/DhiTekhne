package com.example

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
import androidx.compose.foundation.clickable
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.lazy.rememberLazyListState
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
import androidx.compose.foundation.layout.PaddingValues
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
import androidx.compose.material.icons.filled.Lock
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
import androidx.compose.material.icons.outlined.Lock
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
import com.example.data.catalog.ReelsCatalog
import com.example.data.firebase.DhiTekhneRepository
import com.example.data.firebase.dhiTekhneFirestore
import com.example.data.firebase.configureAppCheck
import com.example.data.firebase.signOutUser
import com.example.data.model.UiState
import com.example.ui.screens.AuthScreen
import com.example.ui.screens.ProfileSetupScreen
import com.example.ui.screens.pendingPersonalProfileFull
import com.example.ui.screens.PersonalProfile
import com.example.ui.screens.savePendingPersonalProfile
import com.example.data.catalog.BrandSlogans
import com.example.data.catalog.SpecialGreetings
import com.example.ui.screens.savePersonalProfile
import com.example.ui.screens.CareerHubScreen
import com.example.ui.screens.LearnScreen
import com.example.ui.screens.LibraryScreen
import com.example.ui.screens.NotebookScreen
import com.example.ui.screens.OwnerDashboardScreen
import com.example.ui.screens.PracticeScreen
import com.example.ui.screens.ReelsScreen
import com.example.ui.screens.UpscScreen
import com.example.ui.screens.ProgressReportScreen
import com.example.ui.screens.ResearchFeedScreen
import com.example.ui.screens.ReviewsSection
import com.example.ui.screens.RoadmapScreen
import com.example.ui.screens.TopicDetailScreen
import com.example.ui.screens.WandaScreen
import com.example.ui.screens.WellnessMotivationScreen
import com.example.ui.theme.DhiTekhneTheme
import com.example.update.AppUpdate
import com.example.update.AppUpdateAlert
import com.example.update.AppUpdateLogic
import com.example.update.AppUpdateSectionDialog
import com.example.update.UpdateInfo
import com.example.update.UpdatePush
import com.example.viewmodel.DhiTekhneViewModel
import com.google.firebase.Firebase
import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.auth.auth
import kotlin.math.roundToInt

private const val OWNER_EMAIL = "krishrajshukla@gmail.com"
private const val MIN_ZOOM = 0.8f
private const val MAX_ZOOM = 1.4f

private enum class MainTab(
    val route: String,
    val label: String,
    val activitySection: String,
    val selectedIcon: ImageVector,
    val unselectedIcon: ImageVector
) {
    LEARN("learn", "Learn", "LEARN", Icons.Filled.School, Icons.Outlined.School),
    PRACTICE("practice", "Practice", "DRILLS", Icons.Filled.Code, Icons.Outlined.Code),
    CAREER("career", "Career", "CAREER", Icons.Filled.Work, Icons.Outlined.WorkOutline),
    WELLNESS("wellness", "Refreshment", "REFRESH", Icons.Filled.SelfImprovement, Icons.Outlined.SelfImprovement),
    PLANS("plans", "Plans", "PLANS", Icons.Filled.WorkspacePremium, Icons.Outlined.WorkspacePremium),
    AI_HELPER("ai-helper", "AI Helper", "AI_HELPER", Icons.Filled.SmartToy, Icons.Outlined.SmartToy),
    NEWS("news", "News", "NEWS", Icons.Filled.Newspaper, Icons.Outlined.Newspaper),
    HACKATHON("hackathon", "Hackathon", "HACKATHON", Icons.Filled.EmojiEvents, Icons.Outlined.EmojiEvents),
    REELS("reels", "Reels", "REELS", Icons.Filled.SmartToy, Icons.Outlined.SmartToy),
    UPSC("upsc", "Civil Services", "CIVIL", Icons.Filled.Lock, Icons.Outlined.Lock),
    HELP("help", "Help & Feedback", "HELP", Icons.Filled.Help, Icons.Outlined.HelpOutline)
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // STEP 1: Configure Firebase App Check with launch intent before any UI or ViewModel creation
        configureAppCheck(this, intent)

        enableEdgeToEdge()

        // Bhasha ki pasand pehli screen se pehle laagu karo, taaki Welcome
        // bhi wahi bhasha dikhaye jo pichhli baar chuni gayi thi.
        L10n.changeLang(
            getSharedPreferences("df_settings", Context.MODE_PRIVATE)
                .getString("app_lang", "hinglish") ?: "hinglish"
        )

        setContent {
            val themePrefs = remember { getSharedPreferences("df_settings", Context.MODE_PRIVATE) }
            val setLang: (String) -> Unit = { code ->
                L10n.changeLang(code)
                themePrefs.edit().putString("app_lang", code).putBoolean("lang_chosen", true).apply()
            }
            var themeMode by rememberSaveable {
                mutableStateOf(themePrefs.getString("theme_mode", "light") ?: "light")
            } // light (safed, default) | dark | eye | system — pasand ek baar save, har baar nahi poochhte
            val setThemeMode: (String) -> Unit = { mode ->
                themeMode = mode
                themePrefs.edit().putString("theme_mode", mode).putBoolean("theme_chosen", true).apply()
            }
            val systemDark = isSystemInDarkTheme()
            val isDarkTheme = themeMode == "dark" || (themeMode == "system" && systemDark)
            var zoomScale by rememberSaveable { mutableFloatStateOf(1.0f) }

            val baseDensity = LocalDensity.current
            val scaledDensity = remember(baseDensity, zoomScale) {
                Density(
                    density = baseDensity.density * zoomScale,
                    fontScale = baseDensity.fontScale * zoomScale
                )
            }

            CompositionLocalProvider(LocalDensity provides scaledDensity) {
                DhiTekhneTheme(darkTheme = isDarkTheme, eyeComfort = themeMode == "eye") {
                    Surface(
                        modifier = Modifier.fillMaxSize(),
                        color = MaterialTheme.colorScheme.background
                    ) {
                        AppNavigation(
                            isDarkTheme = isDarkTheme,
                            zoomScale = zoomScale,
                            onZoomIn = { zoomScale = (zoomScale + 0.1f).coerceAtMost(MAX_ZOOM) },
                            onZoomOut = { zoomScale = (zoomScale - 0.1f).coerceAtLeast(MIN_ZOOM) },
                            onResetZoom = { zoomScale = 1.0f },
                            onToggleTheme = { setThemeMode(when (themeMode) { "dark" -> "light"; "light" -> "eye"; "eye" -> "system"; else -> "dark" }) },
                            themeMode = themeMode,
                            onThemeChange = setThemeMode,
                            onLangChange = setLang
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun AppNavigation(
    themeMode: String,
    onThemeChange: (String) -> Unit,
    isDarkTheme: Boolean,
    zoomScale: Float,
    onZoomIn: () -> Unit,
    onZoomOut: () -> Unit,
    onResetZoom: () -> Unit,
    onToggleTheme: () -> Unit,
    onLangChange: (String) -> Unit
) {
    var currentUser by remember { mutableStateOf(Firebase.auth.currentUser) }

    DisposableEffect(Unit) {
        val listener = FirebaseAuth.AuthStateListener { auth ->
            currentUser = auth.currentUser
        }
        Firebase.auth.addAuthStateListener(listener)
        onDispose { Firebase.auth.removeAuthStateListener(listener) }
    }

    val navContext = androidx.compose.ui.platform.LocalContext.current
    val navPrefs = remember {
        navContext.getSharedPreferences("df_settings", android.content.Context.MODE_PRIVATE)
    }
    // Har baar wahi chunne ko nahi: Welcome (bhasha + theme) sirf pehli
    // baar. Ek baar Explore dabate hi pasand save — agli baar seedha
    // login/app, bhasha/theme Profile se kabhi bhi badal sakte ho.
    var welcomeDone by rememberSaveable {
        mutableStateOf(navPrefs.getBoolean("welcome_done", false))
    }
    if (!welcomeDone) {
        // Welcome parda: swagat, Legend, bhasha, theme aur Explore.
        // Login/captcha sirf ek login page par.
        WelcomeScreen(
            lang = L10n.lang,
            onLangChange = onLangChange,
            themeMode = themeMode,
            onThemeChange = onThemeChange,
            onStart = {
                navPrefs.edit()
                    .putBoolean("welcome_done", true)
                    .putBoolean("lang_chosen", true)
                    .putBoolean("theme_chosen", true)
                    .apply()
                welcomeDone = true
            }
        )
        return
    }
    val user = currentUser
    if (user == null) {
        AuthScreen(onAuthSuccess = { currentUser = Firebase.auth.currentUser })
    } else {
        // Personal account poora hue bina app nahi khulta (Insta jaisa):
        // naam + umar pehle, phir andar. Password kabhi manga/dikhaya nahi jata.
        val gateContext = androidx.compose.ui.platform.LocalContext.current
        var profileState by remember(user.uid) { mutableStateOf("checking") }
        LaunchedEffect(user.uid) {
            // Ek baar save, hamesha yaad: pehle phone ki save ki hui
            // profile, phir account (Firestore) ki. Naam/umar/username
            // dobara tabhi manga jayega jab sach me kahin save na ho.
            val local = pendingPersonalProfileFull(gateContext, user.uid)
            if (local?.isComplete == true) {
                // Account me bhi pakka kar do (chup-chaap, user ko roke bina).
                savePersonalProfile(gateContext, local) { _, _ -> }
                profileState = "done"
                return@LaunchedEffect
            }
            var decided = false
            for (attempt in 0 until 3) {
                try {
                    val snap = com.google.firebase.firestore.FirebaseFirestore.getInstance()
                        .collection("users").document(user.uid).get().await()
                    val age = (snap.getLong("age") ?: 0L).toInt()
                    val name = snap.getString("displayName").orEmpty()
                        .ifBlank { user.displayName.orEmpty() }
                    val username = snap.getString("username").orEmpty()
                    if (snap.exists() && age in 5..120 && name.isNotBlank()) {
                        // Account me pehle se save hai (web/app kahin se bhi):
                        // phone me bhi yaad kar lo, dobara kabhi mat maango.
                        val fromAccount = PersonalProfile(
                            name = name,
                            username = username.ifBlank { local?.username.orEmpty() },
                            age = age,
                            branch = snap.getString("branch").orEmpty()
                                .ifBlank { local?.branch.orEmpty() },
                            status = snap.getString("professionalStatus").orEmpty()
                                .ifBlank { local?.status.orEmpty() },
                            goal = snap.getString("careerGoal").orEmpty()
                                .ifBlank { local?.goal.orEmpty() },
                            institute = snap.getString("institute").orEmpty()
                                .ifBlank { local?.institute.orEmpty() },
                            guardianConsent = snap.getBoolean("guardianConsent") ?: false
                        )
                        savePendingPersonalProfile(gateContext, user.uid, fromAccount)
                        if (fromAccount.isComplete) {
                            profileState = "done"
                            decided = true
                            break
                        }
                        // Naam/umar save hai, sirf username/professional
                        // details baki hain — setup par wahi bhare milenge.
                        break
                    }
                } catch (e: Exception) {
                    // Internet band ho to thodi der phir jaancho; local
                    // save upar jaanch liya gaya hai.
                }
                if (attempt < 2) kotlinx.coroutines.delay(400)
            }
            if (!decided && profileState == "checking") profileState = "needed"
        }
        // Account seedha khulta hai (levantine, 2026-12-23): profile
        // jaanch peeche chalti hai, "account khul raha hai" wali screen
        // par user ko roka nahi jata. Jaanch me profile adhoori nikle
        // tabhi setup screen aati hai.
        if (profileState == "needed") {
            ProfileSetupScreen(
                initialName = user.displayName.orEmpty(),
                onDone = { profileState = "done" }
            )
            return
        }
        val uid = user.uid
        val userEmail = user.email.orEmpty()
        // STRICT OWNER GATE: User/Owner mode switcher ONLY exists for verified krishrajshukla@gmail.com
        val isOwnerAccount = userEmail.equals(OWNER_EMAIL, ignoreCase = true) && user.isEmailVerified
        key(uid) {
            DhiTekhneMainShell(
                currentUserId = uid,
                userEmail = userEmail,
                userDisplayName = user.displayName ?: "Data Explorer",
                isOwnerAccount = isOwnerAccount,
                isDarkTheme = isDarkTheme,
                zoomScale = zoomScale,
                onZoomIn = onZoomIn,
                onZoomOut = onZoomOut,
                onResetZoom = onResetZoom,
                onToggleTheme = onToggleTheme,
                themeMode = themeMode,
                onThemeChange = onThemeChange,
                onLangChange = onLangChange
            )
        }
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun DhiTekhneMainShell(
    currentUserId: String,
    userEmail: String,
    userDisplayName: String,
    isOwnerAccount: Boolean,
    isDarkTheme: Boolean,
    zoomScale: Float,
    onZoomIn: () -> Unit,
    onZoomOut: () -> Unit,
    onResetZoom: () -> Unit,
    onToggleTheme: () -> Unit,
    themeMode: String = "dark",
    onThemeChange: (String) -> Unit = {},
    onLangChange: (String) -> Unit = {}
) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    val credentialManager = remember(context) { CredentialManager.create(context) }

    val viewModel: DhiTekhneViewModel = viewModel(
        key = currentUserId,
        factory = viewModelFactory {
            initializer {
                val app = checkNotNull(this[APPLICATION_KEY]) {
                    "APPLICATION_KEY missing from CreationExtras"
                }
                val db = dhiTekhneFirestore(app)
                DhiTekhneViewModel(
                    repository = DhiTekhneRepository(db),
                    aiService = DhiTekhneAiService(),
                    currentUserId = currentUserId,
                    isOwnerAccount = isOwnerAccount
                )
            }
        }
    )

    val profileState by viewModel.userProfileState.collectAsStateWithLifecycle()
    val roadmapState by viewModel.roadmapState.collectAsStateWithLifecycle()
    val quizAttemptsState by viewModel.quizAttemptsState.collectAsStateWithLifecycle()
    val researchPostsState by viewModel.researchPostsState.collectAsStateWithLifecycle()
    val interviewReportsState by viewModel.interviewReportsState.collectAsStateWithLifecycle()
    val premiumEntitlementState by viewModel.premiumEntitlementState.collectAsStateWithLifecycle()
    val ownerVisitsState by viewModel.ownerVisitsState.collectAsStateWithLifecycle()
    val ownerActivitiesState by viewModel.ownerActivitiesState.collectAsStateWithLifecycle()
    val scaleConfig by viewModel.scaleConfigState.collectAsStateWithLifecycle()
    val healthReport by viewModel.healthReport.collectAsStateWithLifecycle()
    val secondsUntilNextRefresh by viewModel.secondsUntilNextRefresh.collectAsStateWithLifecycle()
    val codeReviewState by viewModel.codeReviewState.collectAsStateWithLifecycle()
    val notebookMentorState by viewModel.notebookMentorState.collectAsStateWithLifecycle()
    val roadmapGenState by viewModel.roadmapGenState.collectAsStateWithLifecycle()
    val interviewEvalState by viewModel.interviewEvalState.collectAsStateWithLifecycle()
    val wandaMessages by viewModel.wandaMessages.collectAsStateWithLifecycle()
    val wandaStreamingText by viewModel.wandaStreamingText.collectAsStateWithLifecycle()
    val wandaLoading by viewModel.wandaLoading.collectAsStateWithLifecycle()
    val snackbarMessage by viewModel.snackbarMessage.collectAsStateWithLifecycle()

    val snackbarHostState = remember { SnackbarHostState() }
    LaunchedEffect(snackbarMessage) {
        if (!snackbarMessage.isNullOrBlank()) {
            snackbarHostState.showSnackbar(tr(snackbarMessage!!))
            viewModel.clearSnackbar()
        }
    }

    // App ke andar update (levantine, 2026-12-29): launch par jaanch,
    // naya version mile to turant alert + phone notification, aur
    // three-dot/Settings me permanent App Update section. Baad me
    // dabane par usi version ke liye dobara pareshan nahi karte.
    var updateInfo by remember { mutableStateOf<UpdateInfo?>(null) }
    var showUpdateAlert by remember { mutableStateOf(false) }
    var showUpdateSection by remember { mutableStateOf(false) }
    var pendingNotifyInfo by remember { mutableStateOf<UpdateInfo?>(null) }
    val notificationPermissionLauncher = rememberLauncherForActivityResult(
        ActivityResultContracts.RequestPermission()
    ) { granted ->
        val pending = pendingNotifyInfo
        pendingNotifyInfo = null
        if (granted && pending != null) {
            AppUpdate.notifyUpdate(context, pending, L10n.lang)
        }
    }
    val requestNotificationPermission: () -> Unit = {
        if (android.os.Build.VERSION.SDK_INT >= 33 &&
            !AppUpdate.hasNotificationPermission(context)
        ) {
            notificationPermissionLauncher.launch(
                android.Manifest.permission.POST_NOTIFICATIONS
            )
        }
    }
    LaunchedEffect(Unit) {
        AppUpdate.schedulePeriodicCheck(context)
        UpdatePush.subscribe(context)
        val prefs = context.getSharedPreferences(AppUpdate.PREFS, Context.MODE_PRIVATE)
        val openedFromNotification = (context as? ComponentActivity)
            ?.intent?.getBooleanExtra(AppUpdate.EXTRA_OPEN_UPDATE, false) == true
        if (openedFromNotification) showUpdateSection = true
        val lastCheck = prefs.getLong(AppUpdate.KEY_LAST_CHECK, 0L)
        val sixHoursMs = 6L * 60L * 60L * 1000L
        if (!openedFromNotification &&
            System.currentTimeMillis() - lastCheck < sixHoursMs
        ) {
            return@LaunchedEffect
        }
        val found = AppUpdate.checkLatest() ?: return@LaunchedEffect
        prefs.edit()
            .putLong(AppUpdate.KEY_LAST_CHECK, System.currentTimeMillis())
            .apply()
        updateInfo = found
        if (AppUpdateLogic.isNewer(found.version, AppUpdate.currentVersion())) {
            if (prefs.getString(AppUpdate.KEY_DISMISSED, "") != found.version &&
                !openedFromNotification
            ) {
                showUpdateAlert = true
            }
            if (AppUpdate.hasNotificationPermission(context)) {
                AppUpdate.notifyUpdate(context, found, L10n.lang)
            } else if (!prefs.getBoolean(AppUpdate.KEY_NOTIF_ASKED, false)) {
                prefs.edit().putBoolean(AppUpdate.KEY_NOTIF_ASKED, true).apply()
                pendingNotifyInfo = found
                requestNotificationPermission()
            }
        }
    }

    var isOwnerMode by rememberSaveable { mutableStateOf(false) }
    // Ensure non-owner accounts can never enter Owner Mode even across state restoration
    val effectiveOwnerMode = isOwnerAccount && isOwnerMode

    var currentTab by rememberSaveable { mutableStateOf(MainTab.LEARN) }
    var learnSubTab by rememberSaveable { mutableIntStateOf(0) }
    var activeTopicId by rememberSaveable { mutableStateOf<String?>(null) }
    var activeNotebookId by rememberSaveable { mutableStateOf<String?>(null) }
    var showPortfoliosLibrary by rememberSaveable { mutableStateOf(false) }
    var showWanda by rememberSaveable { mutableStateOf(false) }
    var showHackathonDemo by rememberSaveable { mutableStateOf(false) }
    var showProgressReport by rememberSaveable { mutableStateOf(false) }
    var showProfileDialog by remember { mutableStateOf(false) }
    var showDotsMenu by remember { mutableStateOf(false) }
    var showLangDialog by remember { mutableStateOf(false) }
    var showZoomDialog by remember { mutableStateOf(false) }
    var settingsSection by remember { mutableStateOf<String?>(null) }
    var showHelpDialog by remember { mutableStateOf(false) }
    var showDeleteDataDialog by remember { mutableStateOf(false) }
    var isWideScreenDevice by remember { mutableStateOf(false) }

    val profile = (profileState as? UiState.Success)?.data
    val zoomPercent = (zoomScale * 100f).roundToInt()

    // Full-screen sub-routes with BackHandler
    val activeTopic = activeTopicId?.let { CurriculumCatalog.findTopic(it) }
    val activeNotebook = activeNotebookId?.let { id ->
        NotebookAndChallengeCatalog.notebooks.firstOrNull { it.id == id }
    }

    if (showHackathonDemo) {
        BackHandler { showHackathonDemo = false }
        HackathonDemoScreen(
            onClose = { showHackathonDemo = false },
            onOpenWanda = { showHackathonDemo = false; showWanda = true }
        )
        return
    }

    if (showWanda) {
        BackHandler { showWanda = false }
        WandaScreen(
            messages = wandaMessages,
            streamingText = wandaStreamingText,
            isLoading = wandaLoading,
            onSendMessage = { msg -> viewModel.sendWandaMessage(msg) },
            onClearChat = { viewModel.clearWandaChat() },
            onBack = { showWanda = false },
            themeMode = themeMode,
            onLangChange = onLangChange
        )
        return
    }

    if (showProgressReport) {
        BackHandler { showProgressReport = false }
        ProgressReportScreen(
            quizAttemptsState = quizAttemptsState,
            interviewReportsState = interviewReportsState,
            onBack = { showProgressReport = false },
            onStartQuiz = {
                showProgressReport = false
                currentTab = MainTab.LEARN
                learnSubTab = 0
            },
            onPracticeTopic = { topicTitle ->
                val topic = CurriculumCatalog.topics.firstOrNull { it.title == topicTitle }
                showProgressReport = false
                if (topic != null) {
                    activeTopicId = topic.id
                } else {
                    currentTab = MainTab.PRACTICE
                }
            }
        )
        return
    }

    if (activeTopic != null) {
        BackHandler { activeTopicId = null }
        TopicDetailScreen(
            topic = activeTopic,
            isCompleted = profile?.completedTopicIds?.contains(activeTopic.id) == true,
            onBack = { activeTopicId = null },
            onMarkCompleted = {
                viewModel.logUserActivity("TOPIC")
                viewModel.completeTopic(activeTopic.id)
            },
            onQuizSubmitted = { quizId, title, track, correct, total ->
                viewModel.logUserActivity("TOPIC")
                viewModel.saveQuizAttempt(quizId, title, track, correct, total)
            }
        )
        return
    }

    if (activeNotebook != null) {
        BackHandler { activeNotebookId = null }
        NotebookScreen(
            notebook = activeNotebook,
            mentorState = notebookMentorState,
            onAskMentor = { cellTitle, cellCode, output ->
                viewModel.logUserActivity("NOTEBOOK")
                viewModel.requestNotebookMentor(activeNotebook.title, cellTitle, cellCode, output)
            },
            onResetMentor = { viewModel.resetNotebookMentor() },
            onBack = { activeNotebookId = null }
        )
        return
    }

    if (showPortfoliosLibrary) {
        BackHandler { showPortfoliosLibrary = false }
        Scaffold(
            contentWindowInsets = WindowInsets.safeDrawing,
            topBar = {
                TopAppBar(
                    navigationIcon = {
                        IconButton(
                            onClick = { showPortfoliosLibrary = false },
                            modifier = Modifier.testTag("library_back_button")
                        ) {
                            Icon(Icons.AutoMirrored.Rounded.ArrowBack, contentDescription = tr("Back"))
                        }
                    },
                    title = { Text(tr("Portfolios, GitHub & Books")) }
                )
            }
        ) { inner ->
            LibraryScreen(
                profile = profile,
                onToggleBookmark = { id, bookmarked -> viewModel.toggleBookmark(id, bookmarked) },
                modifier = Modifier
                    .fillMaxSize()
                    .padding(inner)
            )
        }
        return
    }

    if (effectiveOwnerMode) {
        BackHandler { isOwnerMode = false }
    }

    BoxWithConstraints(modifier = Modifier.fillMaxSize()) {
        val useNavRail = maxWidth >= 680.dp
        isWideScreenDevice = useNavRail
        val compactBar = maxWidth < 400.dp

        LaunchedEffect(currentUserId) {
            viewModel.logSessionVisit()
            // Active login device record: naam + platform + last seen, sirf khud ke account me
            runCatching {
                val androidId = android.provider.Settings.Secure.getString(
                    context.contentResolver, android.provider.Settings.Secure.ANDROID_ID
                ).orEmpty()
                val deviceId = java.security.MessageDigest.getInstance("SHA-256")
                    .digest(androidId.toByteArray())
                    .joinToString("") { "%02x".format(it) }.take(32)
                val deviceName = (android.os.Build.MANUFACTURER + " " + android.os.Build.MODEL).trim().take(80)
                val ref = dhiTekhneFirestore(context)
                    .collection("users").document(currentUserId)
                    .collection("devices").document(deviceId)
                val snap = ref.get().await()
                if (!snap.exists()) {
                    ref.set(
                        mapOf(
                            "userId" to currentUserId,
                            "deviceName" to deviceName,
                            "platform" to "Android app",
                            "createdAt" to com.google.firebase.firestore.FieldValue.serverTimestamp(),
                            "lastSeenAt" to com.google.firebase.firestore.FieldValue.serverTimestamp()
                        )
                    ).await()
                } else {
                    ref.update(
                        mapOf(
                            "deviceName" to deviceName,
                            "platform" to "Android app",
                            "lastSeenAt" to com.google.firebase.firestore.FieldValue.serverTimestamp()
                        )
                    ).await()
                }
            }
        }

        LaunchedEffect(currentTab, effectiveOwnerMode) {
            if (!effectiveOwnerMode) {
                viewModel.logUserActivity(currentTab.activitySection)
            }
        }

        Scaffold(
            contentWindowInsets = WindowInsets.safeDrawing,
            snackbarHost = { SnackbarHost(snackbarHostState) },
            topBar = {
                TopAppBar(
                    title = {
                        Column {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                // Phone par sab ek dusre par na chadhe: chhoti
                                // screen par logo/naam compact, three-dot ke
                                // liye jagah hamesha bachi rehti hai.
                                DtLogoMark(size = if (compactBar) 34.dp else 42.dp)
                                Spacer(modifier = Modifier.width(if (compactBar) 7.dp else 10.dp))
                                Text(
                                    text = tr("DhiTekhne"),
                                    style = if (compactBar) MaterialTheme.typography.titleLarge
                                        else MaterialTheme.typography.headlineSmall,
                                    fontWeight = FontWeight.Bold,
                                    maxLines = 1
                                )
                                Spacer(modifier = Modifier.width(8.dp))
                                LiveBadge()
                            }
                            Text(
                                // Website ki tarah login email upar header me
                                // bhi dikhe, taaki user ko apna account saaf
                                // pata rahe. Email na ho to purani line hi.
                                text = when {
                                    effectiveOwnerMode && userEmail.isNotBlank() ->
                                        tr("Owner Mode") + " • " + userEmail + " • " + zoomPercent + "%"
                                    effectiveOwnerMode -> trf("Owner Mode • %1\$s%%", zoomPercent)
                                    userEmail.isNotBlank() ->
                                        tr(currentTab.label) + " • " + userEmail + " • " + zoomPercent + "%"
                                    else -> trf("%1\$s • DhiTekhne • %2\$s%%", tr(currentTab.label), zoomPercent)
                                },
                                style = MaterialTheme.typography.labelSmall,
                                color = if (effectiveOwnerMode) MaterialTheme.colorScheme.secondary else MaterialTheme.colorScheme.primary,
                                maxLines = 1,
                                overflow = androidx.compose.ui.text.style.TextOverflow.Ellipsis
                            )
                        }
                    },
                    actions = {
                        // STRICT OWNER VISIBILITY: Only rendered when signed in as verified krishrajshukla@gmail.com
                        if (isOwnerAccount) {
                            IconButton(
                                onClick = { isOwnerMode = !isOwnerMode },
                                modifier = Modifier.testTag("owner_mode_toggle_button")
                            ) {
                                Icon(
                                    imageVector = Icons.Outlined.AdminPanelSettings,
                                    contentDescription = if (effectiveOwnerMode) tr("Switch to User Mode") else tr("Switch to Owner Mode"),
                                    tint = if (effectiveOwnerMode) MaterialTheme.colorScheme.secondary else MaterialTheme.colorScheme.onSurface
                                )
                            }
                        }
                        Box {
                            IconButton(
                                onClick = { showDotsMenu = true },
                                modifier = Modifier.testTag("three_dots_button")
                            ) {
                                Icon(
                                    imageVector = Icons.Outlined.MoreVert,
                                    contentDescription = tr("Menu")
                                )
                            }
                            DropdownMenu(
                                expanded = showDotsMenu,
                                onDismissRequest = { showDotsMenu = false }
                            ) {
                                DropdownMenuItem(
                                    text = { Text(tr("👤 Profile")) },
                                    onClick = { showDotsMenu = false; showProfileDialog = true },
                                    modifier = Modifier.testTag("dots_profile")
                                )
                                DropdownMenuItem(
                                    text = { Text(tr("⚙️ Settings")) },
                                    onClick = { showDotsMenu = false; settingsSection = "Settings" },
                                    modifier = Modifier.testTag("dots_settings")
                                )
                                DropdownMenuItem(
                                    text = { Text(tr("🌐 Language / भाषा")) },
                                    onClick = { showDotsMenu = false; showLangDialog = true },
                                    modifier = Modifier.testTag("dots_language")
                                )
                                DropdownMenuItem(
                                    text = { Text(tr("🔍 Zoom")) },
                                    onClick = { showDotsMenu = false; showZoomDialog = true },
                                    modifier = Modifier.testTag("dots_zoom")
                                )
                                DropdownMenuItem(
                                    text = { Text(tr("🎨 Theme")) },
                                    onClick = { showDotsMenu = false; settingsSection = "Theme Setting" },
                                    modifier = Modifier.testTag("dots_theme")
                                )
                                DropdownMenuItem(
                                    text = { Text(tr("🆘 Help & Feedback")) },
                                    onClick = { showDotsMenu = false; showHelpDialog = true },
                                    modifier = Modifier.testTag("dots_help")
                                )
                                DropdownMenuItem(
                                    text = { Text(tr("⬆️ App Update")) },
                                    onClick = { showDotsMenu = false; showUpdateSection = true },
                                    modifier = Modifier.testTag("dots_update")
                                )
                            }
                        }
                    }
                )
            },
            floatingActionButton = {
                if (!effectiveOwnerMode) {
                    WandaFab(themeMode = themeMode, onClick = { showWanda = true })
                }
            },
        ) { innerPadding ->
            Column(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(innerPadding)
            ) {
                if (!effectiveOwnerMode) {
                    SectionNavRow(
                        currentTab = currentTab,
                        onSelect = { currentTab = it }
                    )
                    TopicDecorStrip(currentTab = currentTab)
                    // Samay ke anusaar professional swagat/protsaahan:
                    // aate hi, phir har 15 minute par — chuni bhasha
                    // me, naam ke saath.
                    // Band karne par sirf wahi sandesh band hota hai,
                    // agla samay wala phir aayega.
                    val greetingStart = remember { System.currentTimeMillis() }
                    var greetingMinutes by remember { mutableIntStateOf(0) }
                    var dismissedGreetingBucket by rememberSaveable { mutableIntStateOf(-1) }
                    LaunchedEffect(Unit) {
                        while (true) {
                            greetingMinutes = ((System.currentTimeMillis() - greetingStart) / 60000L).toInt()
                            kotlinx.coroutines.delay(30000)
                        }
                    }
                    val greetingBucket = greetingMinutes / 15
                    if (dismissedGreetingBucket != greetingBucket) {
                        Surface(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(horizontal = 12.dp, vertical = 6.dp)
                                .testTag("special_greeting"),
                            shape = RoundedCornerShape(16.dp),
                            color = MaterialTheme.colorScheme.primaryContainer
                        ) {
                            Row(
                                modifier = Modifier.padding(start = 14.dp, end = 4.dp, top = 8.dp, bottom = 8.dp),
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Text(
                                    text = SpecialGreetings.message(
                                        minutes = greetingMinutes,
                                        lang = L10n.lang,
                                        name = (profile?.displayName ?: userDisplayName),
                                        hour = java.util.Calendar.getInstance()
                                            .get(java.util.Calendar.HOUR_OF_DAY)
                                    ),
                                    style = MaterialTheme.typography.bodyMedium,
                                    fontWeight = FontWeight.SemiBold,
                                    color = MaterialTheme.colorScheme.onPrimaryContainer,
                                    modifier = Modifier.weight(1f)
                                )
                                TextButton(
                                    onClick = { dismissedGreetingBucket = greetingBucket },
                                    modifier = Modifier.testTag("special_greeting_close")
                                ) { Text("✕") }
                            }
                        }
                    }
                }
                Box(
                    modifier = Modifier
                        .weight(1f)
                        .padding(bottom = if (effectiveOwnerMode) 0.dp else 84.dp)
                ) {
                TabEntranceBox(currentTab = currentTab) {
                    val contentModifier = Modifier
                        .fillMaxSize()
                        .widthIn(max = 920.dp)

                    if (effectiveOwnerMode) {
                        OwnerDashboardScreen(
                            userEmail = userEmail,
                            visitsState = ownerVisitsState,
                            activitiesState = ownerActivitiesState,
                            researchPostsState = researchPostsState,
                            scaleConfig = scaleConfig,
                            healthReport = healthReport,
                            secondsUntilNextRefresh = secondsUntilNextRefresh,
                            onRefreshHealthNow = { viewModel.refreshHealthProbe() },
                            onSaveScaleConfig = { users, mins, pageSz, botOn, cacheOn ->
                                viewModel.saveScaleConfig(users, mins, pageSz, botOn, cacheOn)
                            },
                            onSwitchToUserMode = { isOwnerMode = false },
                            modifier = contentModifier
                        )
                    } else {
                        when (currentTab) {
                            MainTab.LEARN -> {
                                Column(modifier = contentModifier) {
                                    // Equal tabs: dono hamesha barabar width/height, text overlap nahi.
                                    Row(
                                        modifier = Modifier
                                            .fillMaxWidth()
                                            .padding(horizontal = 16.dp, vertical = 10.dp)
                                            .clip(RoundedCornerShape(14.dp))
                                            .background(MaterialTheme.colorScheme.surfaceContainerLow)
                                            .padding(4.dp),
                                        horizontalArrangement = Arrangement.spacedBy(4.dp)
                                    ) {
                                        EqualLearnTab(
                                            label = "Curriculum",
                                            selected = learnSubTab == 0,
                                            onClick = { learnSubTab = 0 },
                                            modifier = Modifier.weight(1f).testTag("learn_subtab_curriculum")
                                        )
                                        EqualLearnTab(
                                            label = "Roadmap",
                                            selected = learnSubTab == 1,
                                            onClick = {
                                                learnSubTab = 1
                                                viewModel.logUserActivity("ROADMAP")
                                            },
                                            modifier = Modifier.weight(1f).testTag("learn_subtab_roadmap")
                                        )
                                        EqualLearnTab(
                                            label = "Explore",
                                            selected = learnSubTab == 2,
                                            onClick = {
                                                learnSubTab = 2
                                                viewModel.logUserActivity("RESEARCH")
                                            },
                                            modifier = Modifier.weight(1f).testTag("learn_subtab_explore")
                                        )
                                    }
                                    if (learnSubTab == 0) {
                                        LearnScreen(
                                            profile = profile,
                                            onOpenTopic = { topicId ->
                                                val t = CurriculumCatalog.findTopic(topicId)
                                                viewModel.logUserActivity("TOPIC")
                                                activeTopicId = topicId
                                            },
                                            onOpenNotebook = { nbId ->
                                                val nb = NotebookAndChallengeCatalog.notebooks.firstOrNull { it.id == nbId }
                                                viewModel.logUserActivity("NOTEBOOK")
                                                activeNotebookId = nbId
                                            },
                                            onQuickOpenCoding = { currentTab = MainTab.PRACTICE },
                                            onQuickOpenCareer = { currentTab = MainTab.CAREER },
                                            onQuickOpenPeace = { currentTab = MainTab.WELLNESS },
                                            onQuickOpenAiSathi = {
                                                // AI Sathi hata diya: ek hi AI dost Wanda hai,
                                                // online na chale to offline gyaan se jawab deti hai.
                                                viewModel.logUserActivity("WANDA")
                                                showWanda = true
                                            },
                                            modifier = Modifier.weight(1f)
                                        )
                                    } else if (learnSubTab == 1) {
                                        RoadmapScreen(
                                            profile = profile,
                                            roadmapState = roadmapState,
                                            quizAttemptsState = quizAttemptsState,
                                            roadmapGenState = roadmapGenState,
                                            onGenerateAiPlan = { track, level, mins, goal ->
                                                viewModel.logUserActivity("ROADMAP")
                                                viewModel.generateAndSaveAiRoadmap(track, level, mins, goal)
                                            },
                                            onAddCustomItem = { title, desc, track, wk, slot, mins, tip ->
                                                viewModel.addCustomRoadmapItem(title, desc, track, wk, slot, mins, tip)
                                            },
                                            onToggleCompleted = { id, done -> viewModel.toggleRoadmapCompleted(id, done) },
                                            onDeleteItem = { id -> viewModel.deleteRoadmapItem(id) },
                                            modifier = Modifier.weight(1f)
                                        )
                                    } else {
                                        ResearchFeedScreen(
                                            profile = profile,
                                            postsState = researchPostsState,
                                            observeComments = { postId -> viewModel.observeCommentsForPost(postId) },
                                            onCreatePost = { title, summary, domain, status, url ->
                                                viewModel.logUserActivity("RESEARCH")
                                                viewModel.createResearchPost(title, summary, domain, status, url)
                                            },
                                            onToggleUpvote = { postId, upvoted ->
                                                viewModel.toggleResearchUpvote(postId, upvoted)
                                            },
                                            onPostComment = { postId, body, onSuccess ->
                                                viewModel.logUserActivity("RESEARCH")
                                                viewModel.postComment(postId, body, onSuccess)
                                            },
                                            modifier = Modifier.weight(1f)
                                        )
                                    }
                                }
                            }
                            MainTab.PRACTICE -> PracticeScreen(
                                profile = profile,
                                codeReviewState = codeReviewState,
                                onChallengeSolved = { id, xp ->
                                    viewModel.logUserActivity("DRILLS")
                                    viewModel.markChallengeSolved(id, xp)
                                },
                                onToggleChallengeSolved = { id, solved, xp ->
                                    viewModel.logUserActivity("DRILLS")
                                    viewModel.toggleChallengeSolved(id, solved, xp)
                                },
                                onRequestAiReview = { title, prompt, lang, code ->
                                    viewModel.logUserActivity("DRILLS")
                                    viewModel.requestAiCodeReview(title, prompt, lang, code)
                                },
                                onResetAiReview = { viewModel.resetCodeReview() },
                                modifier = contentModifier
                            )
                            MainTab.CAREER -> CareerHubScreen(
                                interviewEvalState = interviewEvalState,
                                interviewReportsState = interviewReportsState,
                                onEvaluateInterview = { mode, name, sector, role, q, ans ->
                                    viewModel.logUserActivity("INTERVIEW")
                                    viewModel.evaluateAndSaveInterview(mode, name, sector, role, q, ans)
                                },
                                onResetInterviewEval = { viewModel.resetInterviewEval() },
                                onOpenPortfoliosHub = {
                                    viewModel.logUserActivity("CAREER")
                                    showPortfoliosLibrary = true
                                },
                                modifier = contentModifier,
                                initialTab = 0
                            )
                            MainTab.WELLNESS -> WellnessMotivationScreen(
                                modifier = contentModifier
                            )
                            MainTab.PLANS -> PlansSection(
                                onOpenProfile = { showProfileDialog = true },
                                onOpenHelp = { currentTab = MainTab.HELP },
                                userEmail = userEmail,
                                entitlement = (premiumEntitlementState as? com.example.data.model.UiState.Success)?.data,
                                onSubmitPremium = { plan, txn, coupon -> viewModel.submitPremiumRequest(plan, txn, coupon) },
                                modifier = contentModifier
                            )
                            MainTab.AI_HELPER, MainTab.NEWS, MainTab.HACKATHON -> {
                                key(currentTab) {
                                    CareerHubScreen(
                                        interviewEvalState = interviewEvalState,
                                        interviewReportsState = interviewReportsState,
                                        onEvaluateInterview = { mode, name, sector, role, q, ans ->
                                            viewModel.logUserActivity("INTERVIEW")
                                            viewModel.evaluateAndSaveInterview(mode, name, sector, role, q, ans)
                                        },
                                        onResetInterviewEval = { viewModel.resetInterviewEval() },
                                        onOpenPortfoliosHub = {
                                            viewModel.logUserActivity("CAREER")
                                            showPortfoliosLibrary = true
                                        },
                                        modifier = contentModifier,
                                        initialTab = when (currentTab) {
                                            MainTab.AI_HELPER -> 6
                                            MainTab.NEWS -> 7
                                            else -> 5
                                        }
                                    )
                                }
                            }
                            MainTab.REELS -> ReelsScreen(modifier = contentModifier)
                            MainTab.UPSC -> UpscScreen(modifier = contentModifier)
                            MainTab.HELP -> HelpSection(
                                onOpenPlans = { currentTab = MainTab.PLANS },
                                modifier = contentModifier
                            )
                        }
                    }
                }
                }
            }
        }
    }

    if (showLangDialog) {
        AlertDialog(
            onDismissRequest = { showLangDialog = false },
            title = { Text(tr("🌐 Language / भाषा")) },
            text = {
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    listOf("english" to "English", "hinglish" to "Hinglish", "hindi" to "भाषा").forEach { (code, label) ->
                        OutlinedButton(
                            onClick = { onLangChange(code); showLangDialog = false },
                            modifier = Modifier.fillMaxWidth().testTag("dots_lang_" + code)
                        ) { Text((if (L10n.lang == code) "✓ " else "") + label) }
                    }
                }
            },
            confirmButton = {
                TextButton(onClick = { showLangDialog = false }) { Text(tr("Close")) }
            }
        )
    }
    if (showZoomDialog) {
        AlertDialog(
            onDismissRequest = { showZoomDialog = false },
            title = { Text(trf("🔍 Zoom %1\$s%%", zoomPercent)) },
            text = {
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    OutlinedButton(
                        onClick = onZoomOut,
                        enabled = zoomScale > MIN_ZOOM + 0.01f,
                        modifier = Modifier.weight(1f).testTag("dots_zoom_out")
                    ) { Text("−") }
                    OutlinedButton(
                        onClick = onResetZoom,
                        modifier = Modifier.weight(1f).testTag("dots_zoom_reset")
                    ) { Text("100%") }
                    OutlinedButton(
                        onClick = onZoomIn,
                        enabled = zoomScale < MAX_ZOOM - 0.01f,
                        modifier = Modifier.weight(1f).testTag("dots_zoom_in")
                    ) { Text("+") }
                }
            },
            confirmButton = {
                TextButton(onClick = { showZoomDialog = false }) { Text(tr("Close")) }
            }
        )
    }

    val currentSettingsSection = settingsSection
    if (currentSettingsSection != null) {
        AlertDialog(
            onDismissRequest = { settingsSection = null },
            title = { Text(tr(currentSettingsSection)) },
            text = {
                Column(
                    modifier = Modifier.verticalScroll(rememberScrollState()),
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    when (currentSettingsSection) {
                        "Theme Setting" -> {
                            Text(tr("Apne hisaab se theme chuno. Pasand yaad rahegi."))
                            listOf(
                                "dark" to "Dark — raat / kam roshni",
                                "light" to "Light — din / kagaz jaisa",
                                "eye" to "Eye Comfort — aankh ke liye naram",
                                "system" to "System — phone ke hisaab se"
                            ).forEach { (mode, label) ->
                                OutlinedButton(
                                    onClick = { onThemeChange(mode) },
                                    modifier = Modifier.fillMaxWidth().testTag("theme_option_" + mode)
                                ) {
                                    Text((if (themeMode == mode) "✓ " else "") + tr(label))
                                }
                            }
                        }
                        "Specification" -> {
                            Text(tr("App: DhiTekhne"))
                            Text(tr("Version: ") + com.example.BuildConfig.VERSION_NAME + tr(" (") + com.example.BuildConfig.VERSION_CODE + tr(")"))
                            Text(tr("Device: ") + android.os.Build.MANUFACTURER + tr(" ") + android.os.Build.MODEL)
                            Text(tr("Android: ") + android.os.Build.VERSION.RELEASE + tr(" (API ") + android.os.Build.VERSION.SDK_INT + tr(")"))
                            Text(tr("DhiTekhne Android App"))
                            Text(tr("Sections: Learn, Practice, Career, Refreshment, Plans, AI Helper, News, Hackathon, Help & Feedback"))
                            Text(tr("Coding challenges: ") + (CareerAndWellnessCatalog.leetCodeAndHackerRankProblems.size + NotebookAndChallengeCatalog.challenges.size))
                            Text(tr("GATE questions: ") + CareerAndWellnessCatalog.gateQuestions.size)
                        }
                        "App History" -> {
                            Text(tr("Your learning progress on this account:"))
                            Text(tr("Modules completed: ") + (profile?.completedTopicIds?.size ?: 0) + tr("/") + CurriculumCatalog.topics.size)
                            Text(tr("Problems solved: ") + (profile?.solvedChallengeIds?.size ?: 0))
                            Text(tr("Quiz attempts: ") + ((quizAttemptsState as? UiState.Success)?.data?.size ?: 0))
                            Text(tr("XP: ") + (profile?.xp ?: 0))
                            Text(
                                tr("AI sawal ka text history me nahi rakha jata."),
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                            OutlinedButton(
                                onClick = { settingsSection = null; showProgressReport = true },
                                modifier = Modifier.fillMaxWidth()
                            ) { Text(tr("Progress Report kholo")) }
                        }
                        "Modification" -> {
                            Text(tr("Version 1.9.5 me kya badla:"))
                            Text(tr("• App ka naya naam DhiTekhne — Sanskrit Dhi (buddhi) + Greek Techne (kala aur kaushal)"))
                            Text(tr("• Hindi Marg (raasta), Japanese Kaizen (roz sudhaar), French Lumière (roshni) — naam ki poori kahani"))
                            Text(tr("• Naya DT logo, wahi garam human-made rang; LIVE nishan"))
                            Text(tr("• Email se login, password reset aur email verification joda gaya"))
                            Text(tr("• Suraksha aur sachche daave: premium sirf account entitlement se, App Check abhi enforced nahi"))
                            Text(tr("• Poora anuvaad: English chuno to poora English, भाषा chuno to poori Hindi, Hinglish professional"))
                            Text(tr("• Wanda Hinglish / Hindi / English, asal jawab, baar-baar bahaana nahi"))
                            Text(tr("• Three-dots Settings menu profile se alag"))
                        }
                        "Logo" -> {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                DtLogoMark(size = 56.dp)
                                Spacer(modifier = Modifier.width(12.dp))
                                Column {
                                    Row(verticalAlignment = Alignment.CenterVertically) {
                                        Text(tr("DhiTekhne"), style = MaterialTheme.typography.titleLarge)
                                        Spacer(modifier = Modifier.width(8.dp))
                                        LiveBadge()
                                    }
                                    Text(tr("Buddhi aur kaushal se apna raasta — roz sudhaar, roshni ki taraf"))
                                    Text(tr("Kaizen: Aaj ka lakshya, roz thoda sudhaar. Lumière: logo ka roshni bindu aur Wanda ki madad."))
                                    Text(tr("Legend Organizational Unit"))
                                    Text(tr("Developed and Designed by Krishraj Shukla"))
                                }
                            }
                        }
                        "General" -> {
                            Text(tr("Language / भाषा"))
                            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                                listOf("english" to "English", "hinglish" to "Hinglish", "hindi" to "भाषा").forEach { (code, label) ->
                                    OutlinedButton(
                                        onClick = { onLangChange(code) },
                                        modifier = Modifier.testTag("lang_option_" + code)
                                    ) {
                                        Text((if (L10n.lang == code) "✓ " else "") + label)
                                    }
                                }
                            }
                            Text(tr("Bhasha poore app par laagu hoti hai aur yaad rehti hai."))
                            Text(tr("Current zoom: ") + zoomPercent + tr("%"))
                            OutlinedButton(onClick = onResetZoom, modifier = Modifier.fillMaxWidth()) {
                                Text(tr("Reset zoom to 100%"))
                            }
                            OutlinedButton(
                                onClick = { settingsSection = null; showHelpDialog = true },
                                modifier = Modifier.fillMaxWidth()
                            ) { Text(tr("Help & Feedback")) }
                        }
                        else -> {
                            Text(tr("Theme, zoom aur madad — sab yahin se."))
                            OutlinedButton(
                                onClick = { settingsSection = "Theme Setting" },
                                modifier = Modifier.fillMaxWidth()
                            ) { Text(tr("Theme Setting")) }
                            OutlinedButton(onClick = onResetZoom, modifier = Modifier.fillMaxWidth()) {
                                Text(tr("Reset zoom to 100% (currently ") + zoomPercent + tr("%)"))
                            }
                            OutlinedButton(
                                onClick = { settingsSection = null; showHelpDialog = true },
                                modifier = Modifier.fillMaxWidth()
                            ) { Text(tr("Help & Feedback")) }
                            OutlinedButton(
                                onClick = { settingsSection = null; showUpdateSection = true },
                                modifier = Modifier.fillMaxWidth()
                            ) { Text(tr("App Update")) }
                            OutlinedButton(
                                onClick = { settingsSection = null; showDeleteDataDialog = true },
                                modifier = Modifier.fillMaxWidth()
                            ) { Text(tr("Delete My Data")) }
                        }
                    }
                }
            },
            confirmButton = {
                TextButton(onClick = { settingsSection = null }) { Text(tr("Close")) }
            }
        )
    }

    if (showProfileDialog) {
        val totalProblems = NotebookAndChallengeCatalog.challenges.size +
            CareerAndWellnessCatalog.leetCodeAndHackerRankProblems.size
        AlertDialog(
            onDismissRequest = { showProfileDialog = false },
            title = { Text(tr("Account & Display")) },
            text = {
                Column(
                    modifier = Modifier.verticalScroll(rememberScrollState()),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    // Telegram jaisa gol avatar: apni photo lagao, badlo ya hatao.
                    // Photo chhoti (256px) karke khud ke account profile me rehti
                    // hai, isliye web par lagayi photo app me bhi dikhti hai.
                    val photoPrefs = androidx.compose.runtime.remember {
                        context.getSharedPreferences("df_profile", android.content.Context.MODE_PRIVATE)
                    }
                    var photoData by rememberSaveable {
                        mutableStateOf(profile?.photoData?.takeIf { it.isNotBlank() }
                            ?: photoPrefs.getString("photoData", "") ?: "")
                    }
                    LaunchedEffect(profile?.photoData) {
                        val remote = profile?.photoData.orEmpty()
                        if (remote.isNotBlank() && remote != photoData) {
                            photoData = remote
                            photoPrefs.edit().putString("photoData", remote).apply()
                        }
                    }
                    fun savePhoto(dataUrl: String) {
                        photoData = dataUrl
                        photoPrefs.edit().putString("photoData", dataUrl).apply()
                        dhiTekhneFirestore(context).collection("users").document(currentUserId)
                            .update(mapOf("photoData" to dataUrl,
                                "updatedAt" to com.google.firebase.firestore.FieldValue.serverTimestamp()))
                    }
                    val photoPicker = rememberLauncherForActivityResult(
                        ActivityResultContracts.GetContent()
                    ) { uri ->
                        if (uri != null) {
                            try {
                                val input = context.contentResolver.openInputStream(uri)
                                val original = android.graphics.BitmapFactory.decodeStream(input)
                                input?.close()
                                if (original != null) {
                                    val side = minOf(original.width, original.height)
                                    val cropped = android.graphics.Bitmap.createBitmap(
                                        original, (original.width - side) / 2, (original.height - side) / 2, side, side
                                    )
                                    val small = android.graphics.Bitmap.createScaledBitmap(cropped, 256, 256, true)
                                    val out = java.io.ByteArrayOutputStream()
                                    small.compress(android.graphics.Bitmap.CompressFormat.JPEG, 82, out)
                                    val encoded = android.util.Base64.encodeToString(out.toByteArray(), android.util.Base64.NO_WRAP)
                                    savePhoto("data:image/jpeg;base64," + encoded)
                                    Toast.makeText(context, tr("Photo lag gayi — avatar ab tumhari photo dikhayega."), Toast.LENGTH_LONG).show()
                                }
                            } catch (e: Exception) {
                                Toast.makeText(context, tr("Photo nahi lagi. Doosri photo chun kar koshish karo."), Toast.LENGTH_LONG).show()
                            }
                        }
                    }
                    // Professional profile header (WhatsApp/Insta jaisa):
                    // upar cover banner, gol photo, uske saath user ka naam.
                    val displayName = (profile?.displayName ?: userDisplayName).ifBlank { "DhiTekhne Learner" }
                    Box(
                        modifier = Modifier.fillMaxWidth().height(84.dp)
                            .clip(RoundedCornerShape(18.dp))
                            .background(Brush.linearGradient(listOf(
                                androidx.compose.ui.graphics.Color(0xFF1D4ED8),
                                androidx.compose.ui.graphics.Color(0xFF0EA5E9),
                                androidx.compose.ui.graphics.Color(0xFFF97316))))
                            .testTag("profile_cover_banner"),
                        contentAlignment = Alignment.CenterEnd
                    ) {
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(10.dp),
                            modifier = Modifier.padding(end = 16.dp)
                        ) {
                            DtLogoMark(size = 46.dp)
                            Column {
                                Text(
                                    text = "DhiTekhne",
                                    style = MaterialTheme.typography.titleLarge,
                                    fontWeight = FontWeight.Bold,
                                    color = androidx.compose.ui.graphics.Color.White
                                )
                                Text(
                                    text = tr(BrandSlogans.accountLine),
                                    style = MaterialTheme.typography.labelSmall,
                                    color = androidx.compose.ui.graphics.Color.White.copy(alpha = 0.9f)
                                )
                            }
                        }
                    }
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(14.dp),
                        modifier = Modifier.padding(start = 6.dp)
                    ) {
                        val photoBitmap = androidx.compose.runtime.remember(photoData) {
                            try {
                                if (photoData.startsWith("data:image")) {
                                    val bytes = android.util.Base64.decode(photoData.substringAfter(","), android.util.Base64.DEFAULT)
                                    android.graphics.BitmapFactory.decodeByteArray(bytes, 0, bytes.size)
                                } else null
                            } catch (e: Exception) { null }
                        }
                        Box(contentAlignment = Alignment.BottomEnd) {
                            if (photoBitmap != null) {
                                Image(
                                    bitmap = photoBitmap.asImageBitmap(),
                                    contentDescription = tr("Meri profile photo"),
                                    contentScale = androidx.compose.ui.layout.ContentScale.Crop,
                                    modifier = Modifier.size(64.dp).clip(androidx.compose.foundation.shape.CircleShape)
                                        .background(MaterialTheme.colorScheme.primaryContainer)
                                        .clickable { photoPicker.launch("image/*") }
                                        .testTag("profile_photo_avatar")
                                )
                            } else {
                                Box(
                                    modifier = Modifier.size(64.dp).clip(androidx.compose.foundation.shape.CircleShape)
                                        .background(MaterialTheme.colorScheme.primaryContainer)
                                        .clickable { photoPicker.launch("image/*") }
                                        .testTag("profile_photo_avatar"),
                                    contentAlignment = Alignment.Center
                                ) {
                                    Text(
                                        text = displayName.trim().split(" ").mapNotNull { it.firstOrNull() }
                                            .take(2).joinToString("").uppercase().ifBlank { "DT" },
                                        style = MaterialTheme.typography.headlineMedium,
                                        fontWeight = FontWeight.Bold,
                                        color = MaterialTheme.colorScheme.onPrimaryContainer
                                    )
                                }
                            }
                            Box(
                                modifier = Modifier.size(28.dp).clip(androidx.compose.foundation.shape.CircleShape)
                                    .background(MaterialTheme.colorScheme.primary)
                                    .clickable { photoPicker.launch("image/*") },
                                contentAlignment = Alignment.Center
                            ) {
                                Text("📷", style = MaterialTheme.typography.labelSmall)
                            }
                        }
                        Column(verticalArrangement = Arrangement.spacedBy(3.dp), modifier = Modifier.weight(1f)) {
                            // Jahan pehle "Cover photo" likha tha, wahan ab user ka naam hai.
                            Text(
                                text = displayName,
                                style = MaterialTheme.typography.titleLarge,
                                fontWeight = FontWeight.Bold,
                                maxLines = 2
                            )
                            if (userEmail.isNotBlank()) {
                                Text(userEmail, style = MaterialTheme.typography.bodySmall,
                                    color = MaterialTheme.colorScheme.onSurfaceVariant, maxLines = 1)
                            }
                            val savedProfile = androidx.compose.runtime.remember(currentUserId) {
                                pendingPersonalProfileFull(context, currentUserId)
                            }
                            if (!savedProfile?.username.isNullOrBlank()) {
                                Text(
                                    "@" + savedProfile!!.username +
                                        if (savedProfile.branch.isNotBlank()) " • " + tr(savedProfile.branch) else "",
                                    style = MaterialTheme.typography.bodySmall,
                                    fontWeight = FontWeight.Bold,
                                    color = MaterialTheme.colorScheme.primary,
                                    maxLines = 1,
                                    modifier = Modifier.testTag("profile_username_line")
                                )
                            }
                            if (!savedProfile?.status.isNullOrBlank()) {
                                Text(
                                    tr(savedProfile!!.status) +
                                        if (savedProfile.institute.isNotBlank()) " • " + savedProfile.institute else "",
                                    style = MaterialTheme.typography.bodySmall,
                                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                                    maxLines = 2
                                )
                            }
                            Text(
                                tr("Photo badalne ke liye gol photo dabao."),
                                style = MaterialTheme.typography.bodySmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                            if (photoData.isNotBlank()) {
                                OutlinedButton(onClick = { savePhoto("") }, modifier = Modifier.testTag("profile_photo_remove")) {
                                    Text(tr("Photo hatao"))
                                }
                            }
                        }
                    }
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.fillMaxWidth()) {
                        listOf(
                            "XP" to "${profile?.xp ?: 0}",
                            tr("Modules") to "${profile?.completedTopicIds?.size ?: 0}/${CurriculumCatalog.topics.size}",
                            tr("Problems") to "${profile?.solvedChallengeIds?.size ?: 0}/$totalProblems"
                        ).forEach { (label, value) ->
                            Surface(
                                modifier = Modifier.weight(1f),
                                shape = RoundedCornerShape(14.dp),
                                color = MaterialTheme.colorScheme.surfaceContainerLow,
                                border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant)
                            ) {
                                Column(
                                    modifier = Modifier.padding(vertical = 10.dp),
                                    horizontalAlignment = Alignment.CenterHorizontally
                                ) {
                                    Text(value, style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
                                    Text(label, style = MaterialTheme.typography.labelSmall,
                                        color = MaterialTheme.colorScheme.onSurfaceVariant)
                                }
                            }
                        }
                    }
                    Text(
                        tr("Photo sirf tumhare account me rehti hai aur web-app dono par dikhti hai. Share karne par photo nahi jati."),
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                    AnimatedProgressBar(
                        progress = run {
                            val done = (profile?.completedTopicIds?.size ?: 0) +
                                (profile?.solvedChallengeIds?.size ?: 0)
                            val total = CurriculumCatalog.topics.size + totalProblems
                            if (total > 0) done.toFloat() / total.toFloat() else 0f
                        }
                    )
                    Text(
                        text = trf("Modules: %1\$s/%2\$s • Problems Solved: %3\$s/%4\$s", profile?.completedTopicIds?.size ?: 0, CurriculumCatalog.topics.size, profile?.solvedChallengeIds?.size ?: 0, totalProblems),
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                    // Settings sab yahin: bhasha, zoom, theme aur baaki section
                    Text(tr("Settings"), style = MaterialTheme.typography.titleSmall)
                    Text(tr("🌐 Language / भाषा"), style = MaterialTheme.typography.labelLarge)
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        listOf("english" to "English", "hinglish" to "Hinglish", "hindi" to "भाषा").forEach { (code, label) ->
                            OutlinedButton(
                                onClick = { onLangChange(code) },
                                modifier = Modifier.testTag("profile_lang_" + code)
                            ) {
                                Text((if (L10n.lang == code) "✓ " else "") + label)
                            }
                        }
                    }
                    Text(trf("Zoom %1\$s%%", zoomPercent), style = MaterialTheme.typography.labelLarge)
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        OutlinedButton(
                            onClick = onZoomOut,
                            enabled = zoomScale > MIN_ZOOM + 0.01f,
                            modifier = Modifier.weight(1f).testTag("profile_zoom_out")
                        ) { Text("−") }
                        OutlinedButton(
                            onClick = onResetZoom,
                            modifier = Modifier.weight(1f).testTag("profile_zoom_reset")
                        ) { Text(tr("Reset zoom to 100%")) }
                        OutlinedButton(
                            onClick = onZoomIn,
                            enabled = zoomScale < MAX_ZOOM - 0.01f,
                            modifier = Modifier.weight(1f).testTag("profile_zoom_in")
                        ) { Text("+") }
                    }
                    Text(tr("Theme Setting"), style = MaterialTheme.typography.labelLarge)
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        listOf("dark" to "Dark", "light" to "Light", "eye" to "Eye Comfort", "system" to "System").forEach { (mode, label) ->
                            OutlinedButton(
                                onClick = { onThemeChange(mode) },
                                modifier = Modifier.testTag("profile_theme_" + mode)
                            ) {
                                Text((if (themeMode == mode) "✓ " else "") + tr(label))
                            }
                        }
                    }
                    listOf(
                        "Settings", "General", "App History", "Specification",
                        "Modification", "Logo", "Theme Setting"
                    ).forEach { item ->
                        OutlinedButton(
                            onClick = {
                                showProfileDialog = false
                                settingsSection = item
                            },
                            modifier = Modifier.fillMaxWidth()
                                .testTag("profile_settings_" + item.lowercase().replace(" ", "_"))
                        ) { Text(tr(item)) }
                    }
                    val reelPrefs = androidx.compose.runtime.remember {
                        context.getSharedPreferences("dhitekhne_reels", android.content.Context.MODE_PRIVATE)
                    }
                    val likedReels = ReelsCatalog.reels.filter {
                        it.id in (reelPrefs.getStringSet("liked_reel_ids", emptySet()) ?: emptySet())
                    }
                    val savedReels = ReelsCatalog.reels.filter {
                        it.id in (reelPrefs.getStringSet("saved_reel_ids", emptySet()) ?: emptySet())
                    }
                    Text(tr("Liked") + " (" + likedReels.size + ")", style = MaterialTheme.typography.titleSmall)
                    Text(
                        if (likedReels.isEmpty()) tr("Abhi koi reel pasand nahi ki hai.")
                        else likedReels.joinToString("\n") { "♥ " + tr(it.title) },
                        style = MaterialTheme.typography.bodySmall,
                        modifier = Modifier.testTag("profile_liked_reels")
                    )
                    Text(tr("Saved") + " (" + savedReels.size + ")", style = MaterialTheme.typography.titleSmall)
                    Text(
                        if (savedReels.isEmpty()) tr("Abhi koi reel save nahi hai.")
                        else savedReels.joinToString("\n") { "★ " + tr(it.title) },
                        style = MaterialTheme.typography.bodySmall,
                        modifier = Modifier.testTag("profile_saved_reels")
                    )
                    Text(tr("Active login devices"), style = MaterialTheme.typography.titleSmall)
                    Text(
                        tr("Jis device par ye account login hai, wo yahan device naam ke saath dikhta hai. Sirf tumhe dikhta hai."),
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                    var devicesText by rememberSaveable { mutableStateOf("Device list load ho rahi hai…") }
                    androidx.compose.runtime.LaunchedEffect(Unit) {
                        devicesText = runCatching {
                            val androidId = android.provider.Settings.Secure.getString(
                                context.contentResolver, android.provider.Settings.Secure.ANDROID_ID
                            ).orEmpty()
                            val myDeviceId = java.security.MessageDigest.getInstance("SHA-256")
                                .digest(androidId.toByteArray())
                                .joinToString("") { "%02x".format(it) }.take(32)
                            val docs = dhiTekhneFirestore(context)
                                .collection("users").document(currentUserId)
                                .collection("devices")
                                .orderBy("lastSeenAt", com.google.firebase.firestore.Query.Direction.DESCENDING)
                                .limit(20).get().await().documents
                            if (docs.isEmpty()) "Abhi koi device record nahi hai."
                            else {
                                val fmt = java.text.SimpleDateFormat("dd MMM, hh:mm a", java.util.Locale.ENGLISH)
                                docs.joinToString("\n") { d ->
                                    val seen = d.getTimestamp("lastSeenAt")?.toDate()
                                    "📱 " + d.getString("deviceName").orEmpty() +
                                        " · " + d.getString("platform").orEmpty() +
                                        (if (d.id == myDeviceId) " · Ye device" else "") +
                                        (if (seen != null) " · Last seen: " + fmt.format(seen) else "")
                                }
                            }
                        }.getOrElse { "Device list abhi nahi khuli — nayi Firestore rules publish hone ke baad dikhegi." }
                    }
                    Text(devicesText, style = MaterialTheme.typography.bodySmall)
                    // Professional profile card (Naukri/LinkedIn jaisa) — user bhare, wahi share ho
                    val profContext = androidx.compose.ui.platform.LocalContext.current
                    val profPrefs = androidx.compose.runtime.remember {
                        profContext.getSharedPreferences("df_profile", android.content.Context.MODE_PRIVATE)
                    }
                    var profHeadline by rememberSaveable { mutableStateOf(profPrefs.getString("headline", "Data Science Student") ?: "Data Science Student") }
                    var profSkills by rememberSaveable { mutableStateOf(profPrefs.getString("skills", "") ?: "") }
                    var profGoal by rememberSaveable { mutableStateOf(profPrefs.getString("goal", "") ?: "") }
                    var profProject by rememberSaveable { mutableStateOf(profPrefs.getString("project", "") ?: "") }
                    Text(tr("Mera Profile Card"), style = MaterialTheme.typography.titleSmall)
                    Text(
                        tr("Share your profile for the certificate. After upgrading to Premium or Pro, the certificate will carry this name and your verified progress. It certifies self-progress; it is not a degree."),
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                    OutlinedTextField(
                        value = profHeadline,
                        onValueChange = { profHeadline = it; profPrefs.edit().putString("headline", it).apply() },
                        label = { Text(tr("Headline — jaise Data Science Student")) },
                        modifier = Modifier.fillMaxWidth(), singleLine = true
                    )
                    OutlinedTextField(
                        value = profSkills,
                        onValueChange = { profSkills = it; profPrefs.edit().putString("skills", it).apply() },
                        label = { Text(tr("Skills — Python, SQL, DSA")) },
                        modifier = Modifier.fillMaxWidth(), singleLine = true
                    )
                    OutlinedTextField(
                        value = profProject,
                        onValueChange = { profProject = it; profPrefs.edit().putString("project", it).apply() },
                        label = { Text(tr("Sabse achha project")) },
                        modifier = Modifier.fillMaxWidth(), singleLine = true
                    )
                    OutlinedTextField(
                        value = profGoal,
                        onValueChange = { profGoal = it; profPrefs.edit().putString("goal", it).apply() },
                        label = { Text(tr("Career lakshya")) },
                        modifier = Modifier.fillMaxWidth(), singleLine = true
                    )
                    OutlinedButton(
                        onClick = {
                            val shareText = buildString {
                                appendLine(profile?.displayName ?: userDisplayName)
                                appendLine(profHeadline)
                                appendLine(trf("XP: %1\$s · Modules: %2\$s/%3\$s · Problems Solved: %4\$s/%5\$s", profile?.xp ?: 0, profile?.completedTopicIds?.size ?: 0, CurriculumCatalog.topics.size, profile?.solvedChallengeIds?.size ?: 0, totalProblems))
                                if (profSkills.isNotBlank()) appendLine(trf("Skills: %1\$s", profSkills))
                                if (profProject.isNotBlank()) appendLine(trf("Project: %1\$s", profProject))
                                if (profGoal.isNotBlank()) appendLine(trf("Lakshya: %1\$s", profGoal))
                                appendLine(tr("Certificate ke liye ye profile share kiya hai — naam/progress certificate par aayega (Premium/Pro Plans)."))
                                append(tr("DhiTekhne par seekh raha hu — From Learning to Engineering"))
                            }
                            val sendIntent = android.content.Intent(android.content.Intent.ACTION_SEND).apply {
                                type = "text/plain"
                                putExtra(android.content.Intent.EXTRA_TEXT, shareText)
                            }
                            runCatching {
                                profContext.startActivity(
                                    android.content.Intent.createChooser(sendIntent, tr("Share profile"))
                                )
                            }
                        },
                        modifier = Modifier.fillMaxWidth().testTag("share_profile_button")
                    ) { Text(tr("Share profile")) }
                    // Meri bheji khabar — Verified / Unverified nishan ke saath, sirf khud ko
                    var myNewsText by rememberSaveable { mutableStateOf("Meri bheji khabar load ho rahi hai…") }
                    androidx.compose.runtime.LaunchedEffect(Unit) {
                        val uid = com.google.firebase.auth.FirebaseAuth.getInstance().currentUser?.uid
                        myNewsText = if (uid == null) {
                            "News you submit will appear here with a Verified or Under Review status after sign-in."
                        } else {
                            runCatching {
                                val docs = dhiTekhneFirestore(profContext)
                                    .collection("news_submissions")
                                    .whereEqualTo("userId", uid).limit(20).get().await().documents
                                if (docs.isEmpty()) "Tumne abhi koi khabar nahi bheji. News section se bhejo."
                                else docs.joinToString("\n") { d ->
                                    val badge = when (d.getString("status")) {
                                        "approved" -> "✅ Verified — site par gayi"
                                        "rejected" -> "❌ Asweekar — " + (d.getString("reviewNote") ?: "source pakka nahi laga")
                                        else -> "⏳ Unverified — jaanch me hai"
                                    }
                                    badge + "\n" + d.getString("headline").orEmpty()
                                }
                            }.getOrElse { "Bheji khabar nahi khuli — internet ya rules publish jaancho." }
                        }
                    }
                    Text(tr("Meri bheji khabar"), style = MaterialTheme.typography.titleSmall)
                    // Bheji khabar ka asal text — dictionary-translate mat karo.
                    Text(myNewsText, style = MaterialTheme.typography.bodySmall)
                    var historyText by rememberSaveable { mutableStateOf("History load ho rahi hai…") }
                    androidx.compose.runtime.LaunchedEffect(Unit) {
                        val uid = com.google.firebase.auth.FirebaseAuth.getInstance().currentUser?.uid
                        historyText = if (uid == null) {
                            "Your activity history will appear here after sign-in."
                        } else {
                            runCatching {
                                val db = dhiTekhneFirestore(profContext)
                                val lines = mutableListOf<Pair<Long, String>>()
                                db.collection("user_activities").whereEqualTo("userId", uid).limit(30).get().await()
                                    .documents.forEach { d ->
                                        val t = d.getTimestamp("createdAt")?.toDate()?.time ?: 0L
                                        lines.add(t to "Section gaya: " + d.getString("section").orEmpty())
                                    }
                                db.collection("users").document(uid).collection("quiz_attempts").limit(20).get().await()
                                    .documents.forEach { d ->
                                        val t = d.getTimestamp("createdAt")?.toDate()?.time ?: 0L
                                        lines.add(t to "Quiz diya: " + d.getString("topicTitle").orEmpty() +
                                            " (" + (d.getLong("correctCount") ?: 0) + "/" + (d.getLong("totalQuestions") ?: 0) + ")")
                                    }
                                db.collection("news_submissions").whereEqualTo("userId", uid).limit(20).get().await()
                                    .documents.forEach { d ->
                                        val t = d.getTimestamp("createdAt")?.toDate()?.time ?: 0L
                                        lines.add(t to "Khabar bheji: " + d.getString("headline").orEmpty() +
                                            " (" + d.getString("status").orEmpty() + ")")
                                    }
                                val fmt = java.text.SimpleDateFormat("dd MMM, hh:mm a", java.util.Locale.ENGLISH)
                                if (lines.isEmpty()) "Abhi koi activity save nahi hai. Kuch seekho, quiz do, history yahi banegi."
                                else lines.sortedByDescending { it.first }.take(30)
                                    .joinToString("\n") { (t, text) ->
                                        (if (t > 0) fmt.format(java.util.Date(t)) + " — " else "") + text
                                    }
                            }.getOrElse { "History nahi khuli — internet ya rules publish jaancho." }
                        }
                    }
                    Text(tr("Meri History"), style = MaterialTheme.typography.titleSmall)
                    Text(
                        tr("Jo tumne app me kiya, samay ke saath. AI sawal ka text history me nahi rakha jata."),
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                    Text(historyText, style = MaterialTheme.typography.bodySmall)
                    Text(
                        tr("Email, password and AI questions are never included in a share. Nothing is shared without your action."),
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                    Spacer(modifier = Modifier.height(4.dp))
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        OutlinedButton(
                            onClick = onToggleTheme,
                            modifier = Modifier.weight(1f)
                        ) {
                            Icon(
                                imageVector = if (isDarkTheme) Icons.Outlined.LightMode else Icons.Outlined.DarkMode,
                                contentDescription = null,
                                modifier = Modifier.size(16.dp)
                            )
                            Spacer(modifier = Modifier.width(4.dp))
                            Text(tr(if (isDarkTheme) "Light / Eye Comfort" else "Dark / Eye Comfort"))
                        }
                        OutlinedButton(
                            onClick = onResetZoom,
                            modifier = Modifier.weight(1f)
                        ) {
                            Text(trf("Zoom %1\$s%%", zoomPercent))
                        }
                    }
                    // STRICT OWNER VISIBILITY: Only shown when signed in with verified krishrajshukla@gmail.com
                    if (isOwnerAccount) {
                        OutlinedButton(
                            onClick = {
                                isOwnerMode = !isOwnerMode
                                showProfileDialog = false
                            },
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Icon(Icons.Outlined.AdminPanelSettings, contentDescription = null, modifier = Modifier.size(16.dp))
                            Spacer(modifier = Modifier.width(6.dp))
                            Text(tr(if (effectiveOwnerMode) "Switch to User Mode" else "Open Owner Mode"))
                        }
                    }
                    Button(
                        onClick = {
                            showProfileDialog = false
                            showProgressReport = true
                        },
                        modifier = Modifier.fillMaxWidth().testTag("open_progress_report_button")
                    ) {
                        Text(tr("⭐ Meri Progress Report"))
                    }
                    OutlinedButton(
                        onClick = { showProfileDialog = false; showHackathonDemo = true },
                        modifier = Modifier.fillMaxWidth().testTag("hackathon_demo_button")
                    ) {
                        Text(tr("Hackathon Demo (2 min, offline)"))
                    }
                    OutlinedButton(
                        onClick = { showProfileDialog = false; currentTab = MainTab.PLANS },
                        modifier = Modifier.fillMaxWidth().testTag("open_plans_button")
                    ) {
                        Text(tr("Plans aur Certificate dekho"))
                    }
                    OutlinedButton(
                        onClick = { showProfileDialog = false; showHelpDialog = true },
                        modifier = Modifier.fillMaxWidth().testTag("help_feedback_button")
                    ) {
                        Text(tr("Help & Feedback"))
                    }
                    OutlinedButton(
                        onClick = {
                            showProfileDialog = false
                            showDeleteDataDialog = true
                        },
                        modifier = Modifier.fillMaxWidth().testTag("delete_my_data_button")
                    ) {
                        Text(tr("Delete My Data"))
                    }
                }
            },
            confirmButton = {
                Button(
                    onClick = {
                        showProfileDialog = false
                        signOutUser(credentialManager = credentialManager, scope = scope)
                    },
                    modifier = Modifier.testTag("sign_out_button")
                ) {
                    Icon(Icons.AutoMirrored.Outlined.Logout, contentDescription = null, modifier = Modifier.size(16.dp))
                    Spacer(modifier = Modifier.width(6.dp))
                    Text(tr("Sign Out"))
                }
            },
            dismissButton = {
                TextButton(onClick = { showProfileDialog = false }) {
                    Text(tr("Close"))
                }
            }
        )
    }

    if (showHelpDialog) {
        val helpContext = androidx.compose.ui.platform.LocalContext.current
        AlertDialog(
            onDismissRequest = { showHelpDialog = false },
            title = { Text(tr("Help & Feedback")) },
            text = {
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text(tr("Found an issue or have a suggestion? Email our support team and we will review it. No GitHub account is needed."))
                    Text(tr("Contact Us: live79584@gmail.com"), style = MaterialTheme.typography.bodyMedium)
                    Text(
                        tr("Aam sawaal: Premium Plans section se UPI ke baad activate hota hai, core learning free hai. Wanda internet ho to online chat karti hai, na ho to offline gyaan se jawab deti hai."),
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
            },
            confirmButton = {
                Button(
                    onClick = {
                        runCatching {
                            helpContext.startActivity(
                                android.content.Intent(
                                    android.content.Intent.ACTION_SENDTO,
                                    android.net.Uri.parse("mailto:live79584@gmail.com?subject=DhiTekhne%20Feedback")
                                )
                            )
                        }
                    },
                    modifier = Modifier.testTag("help_email_button")
                ) { Text(tr("Email bhejo")) }
            },
            dismissButton = {
                TextButton(onClick = { showHelpDialog = false }) { Text(tr("Close")) }
            }
        )
    }

    val alertInfo = updateInfo
    if (showUpdateAlert && alertInfo != null) {
        AppUpdateAlert(
            info = alertInfo,
            onUpdateNow = {
                showUpdateAlert = false
                showUpdateSection = true
            },
            onLater = {
                showUpdateAlert = false
                context.getSharedPreferences(AppUpdate.PREFS, Context.MODE_PRIVATE)
                    .edit()
                    .putString(AppUpdate.KEY_DISMISSED, alertInfo.version)
                    .apply()
            }
        )
    }

    if (showUpdateSection) {
        AppUpdateSectionDialog(
            initialInfo = updateInfo,
            onInfoFound = { found -> updateInfo = found },
            onRequestNotificationPermission = requestNotificationPermission,
            onClose = { showUpdateSection = false }
        )
    }

    if (showDeleteDataDialog) {
        AlertDialog(
            onDismissRequest = { showDeleteDataDialog = false },
            title = { Text(tr("Delete my data?")) },
            text = {
                Text(
                    tr("This permanently deletes your profile, XP, quiz attempts, roadmap, ") +
                        tr("interview reports and activity logs, then signs you out. ") +
                        tr("Public research posts you published will remain; see PRIVACY.md. ") +
                        tr("This cannot be undone.")
                )
            },
            confirmButton = {
                Button(
                    onClick = {
                        showDeleteDataDialog = false
                        viewModel.deleteMyData { success ->
                            if (success) signOutUser(credentialManager = credentialManager, scope = scope)
                        }
                    },
                    modifier = Modifier.testTag("confirm_delete_my_data_button")
                ) { Text(tr("Delete permanently")) }
            },
            dismissButton = {
                TextButton(onClick = { showDeleteDataDialog = false }) { Text(tr("Cancel")) }
            }
        )
    }
}


@Composable
private fun SectionNavRow(currentTab: MainTab, onSelect: (MainTab) -> Unit) {
    // Sab section ek patti me; Help & Feedback three-dot list me hai.
    // Patti ungli se slide hoti hai aur chuna hua section apne aap
    // screen par aa jata hai — koi section kata hua nahi rehta.
    val tabs = MainTab.entries.filter { it != MainTab.HELP }
    val listState = rememberLazyListState()
    LaunchedEffect(currentTab) {
        val index = tabs.indexOf(currentTab)
        if (index >= 0) listState.animateScrollToItem(index)
    }
    LazyRow(
        state = listState,
        modifier = Modifier.fillMaxWidth().testTag("section_nav_row"),
        contentPadding = PaddingValues(horizontal = 12.dp, vertical = 8.dp),
        horizontalArrangement = Arrangement.spacedBy(8.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        itemsIndexed(tabs, key = { _, tab -> tab.route }) { _, tab ->
            val selected = currentTab == tab
            // Video jaisi rang-birangi tile: har section ka apna rang,
            // chuna hua bhara hua, baaki halke rang par.
            val tileColor = when (tab) {
                MainTab.LEARN -> androidx.compose.ui.graphics.Color(0xFF0B4FD6)
                MainTab.PRACTICE -> androidx.compose.ui.graphics.Color(0xFF0284C7)
                MainTab.CAREER -> androidx.compose.ui.graphics.Color(0xFF0E3A8A)
                MainTab.WELLNESS -> androidx.compose.ui.graphics.Color(0xFFF97316)
                MainTab.PLANS -> androidx.compose.ui.graphics.Color(0xFF0891B2)
                MainTab.AI_HELPER -> androidx.compose.ui.graphics.Color(0xFF6D4BD8)
                MainTab.NEWS -> androidx.compose.ui.graphics.Color(0xFF2563EB)
                MainTab.HACKATHON -> androidx.compose.ui.graphics.Color(0xFFEA580C)
                MainTab.REELS -> androidx.compose.ui.graphics.Color(0xFFDB2777)
                MainTab.UPSC -> androidx.compose.ui.graphics.Color(0xFF334155)
                MainTab.HELP -> androidx.compose.ui.graphics.Color(0xFF0B4FD6)
            }
            Box(
                modifier = Modifier
                    .clip(RoundedCornerShape(16.dp))
                    .background(
                        if (selected) tileColor
                        else tileColor.copy(alpha = 0.13f)
                    )
                    .selectable(selected = selected, role = Role.Tab) { onSelect(tab) }
                    .padding(horizontal = 14.dp, vertical = 11.dp)
                    .testTag("nav_tab_${tab.route}"),
                contentAlignment = Alignment.Center
            ) {
                Row(
                    horizontalArrangement = Arrangement.spacedBy(6.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Icon(
                        imageVector = if (selected) tab.selectedIcon else tab.unselectedIcon,
                        contentDescription = tr(tab.label),
                        modifier = Modifier.size(17.dp),
                        tint = if (selected) androidx.compose.ui.graphics.Color.White
                            else tileColor
                    )
                    Text(
                        text = tr(tab.label),
                        style = MaterialTheme.typography.labelLarge.copy(
                            fontWeight = if (selected) FontWeight.Bold else FontWeight.Medium
                        ),
                        color = if (selected) androidx.compose.ui.graphics.Color.White
                            else MaterialTheme.colorScheme.onSurface,
                        maxLines = 1
                    )
                }
            }
        }
    }
}

@Composable
private fun EqualLearnTab(
    label: String,
    selected: Boolean,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    Box(
        modifier = modifier
            .height(48.dp)
            .clip(RoundedCornerShape(11.dp))
            .background(
                if (selected) MaterialTheme.colorScheme.primary
                else MaterialTheme.colorScheme.surfaceContainerLow
            )
            .selectable(selected = selected, role = Role.Tab) { onClick() }
            .padding(horizontal = 8.dp, vertical = 6.dp),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = tr(label),
            style = MaterialTheme.typography.labelLarge.copy(
                fontWeight = if (selected) FontWeight.Bold else FontWeight.Medium
            ),
            color = if (selected) MaterialTheme.colorScheme.onPrimary
                else MaterialTheme.colorScheme.onSurfaceVariant,
            textAlign = TextAlign.Center,
            maxLines = 2,
            overflow = TextOverflow.Ellipsis
        )
    }
}

@Composable
private fun WandaFab(themeMode: String = "light", onClick: () -> Unit) {
    val interaction = remember { MutableInteractionSource() }
    val pulse = rememberBreathingScale(enabled = false)
    val press = rememberPressScale(interaction)
    ExtendedFloatingActionButton(
        onClick = onClick,
        interactionSource = interaction,
        containerColor = com.example.ui.screens.wandaColorFor(themeMode),
        contentColor = androidx.compose.ui.graphics.Color.White,
        icon = { Text(tr("🕵️‍♀️"), fontSize = 18.sp) },
        text = { Text(tr("Wanda")) },
        modifier = Modifier
            .graphicsLayer {
                val combined = pulse * press
                scaleX = combined
                scaleY = combined
            }
            .testTag("open_wanda_fab")
    )
}

@Composable
private fun TabEntranceBox(currentTab: MainTab, content: @Composable () -> Unit) {
    val reducedMotion = rememberReducedMotion()
    val entrance = remember { Animatable(1f) }
    LaunchedEffect(currentTab) {
        if (!reducedMotion) {
            entrance.snapTo(0f)
            entrance.animateTo(1f, animationSpec = tween(durationMillis = 280))
        } else {
            entrance.snapTo(1f)
        }
    }
    Box(
        modifier = Modifier
            .fillMaxSize()
            .graphicsLayer {
                alpha = entrance.value
                translationX = (1f - entrance.value) * 36f
            },
        contentAlignment = Alignment.TopCenter
    ) { content() }
}



/* Har section me sambandhit original drawing sajawat — emoji drishya, koi copy tasveer nahi.
   Khali jagah bhari lagti hai, halki harkat, reduced-motion par sthir. */
@Composable
private fun TopicDecorStrip(currentTab: MainTab) {
    // Chinh ke saath naam bhi: branch/column saaf dikhe, sirf emoji nahi.
    val scene = when (currentTab) {
        MainTab.LEARN -> listOf("🎓" to "College", "🐍" to "Python", "📊" to "Data", "☕" to "Chai", "🌱" to "Growth")
        MainTab.PRACTICE -> listOf("🧩" to "DSA", "⌨️" to "Coding", "🤖" to "AI", "🔁" to "Revision", "🏆" to "GATE")
        MainTab.CAREER -> listOf("💼" to "Job", "📈" to "Growth", "🏢" to "Company", "🎯" to "Target", "🤝" to "Network")
        MainTab.WELLNESS -> listOf("🧘" to "Dhyaan", "🎵" to "Geet", "🍵" to "Chai", "🌸" to "Phool", "😌" to "Aaram")
        MainTab.PLANS -> listOf("💳" to "Payment", "🎓" to "Seekh", "⭐" to "Premium", "📜" to "Certificate", "🤝" to "Bharosa")
        MainTab.AI_HELPER -> listOf("🤖" to "AI Tools", "🧠" to "Buddhi", "✨" to "Naya", "🛠️" to "Kaam", "📚" to "Guide")
        MainTab.NEWS -> listOf("📰" to "News", "📡" to "Live", "🌍" to "Duniya", "💹" to "Trading", "🏢" to "Business")
        MainTab.HACKATHON -> listOf("🏆" to "Jeet", "⏰" to "Samay", "👥" to "Team", "💻" to "Demo", "🎉" to "Khushi")
        MainTab.REELS -> listOf("🎬" to "Reels", "💡" to "Seekh", "🔥" to "Josh", "🌍" to "GK", "🧩" to "Tricky")
        MainTab.UPSC -> listOf("🏛️" to "Civil", "👮" to "IPS", "🧑‍💼" to "Collector", "🏦" to "Banking", "📝" to "SSC")
        MainTab.HELP -> listOf("💬" to "Baat", "📩" to "Email", "🙏" to "Dhanyavaad", "🛠️" to "Sudhaar", "❤️" to "Saath")
    }
    val reducedMotion = rememberReducedMotion()
    val bob = remember { Animatable(0f) }
    androidx.compose.runtime.LaunchedEffect(currentTab, reducedMotion) {
        if (reducedMotion) { bob.snapTo(0f) } else {
            while (true) {
                bob.animateTo(1f, animationSpec = tween(durationMillis = 1800))
                bob.animateTo(0f, animationSpec = tween(durationMillis = 1800))
            }
        }
    }
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 16.dp, vertical = 6.dp)
            .clip(RoundedCornerShape(24.dp))
            .background(
                Brush.horizontalGradient(
                    listOf(
                        androidx.compose.ui.graphics.Color(0xFF0B4FD6),
                        androidx.compose.ui.graphics.Color(0xFF38BDF8)
                    )
                )
            )
            .padding(horizontal = 20.dp, vertical = 12.dp),
        horizontalArrangement = Arrangement.SpaceEvenly,
        verticalAlignment = Alignment.CenterVertically
    ) {
        scene.forEachIndexed { i, (emoji, label) ->
            val lift = if (i % 2 == 0) bob.value else 1f - bob.value
            Column(horizontalAlignment = Alignment.CenterHorizontally) {
                Text(
                    tr(emoji),
                    fontSize = if (i == 2) 28.sp else 22.sp,
                    modifier = Modifier.graphicsLayer {
                        translationY = -lift * 7f
                        rotationZ = (lift - 0.5f) * 5f
                    }
                )
                Text(
                    tr(label),
                    fontSize = 11.sp,
                    fontWeight = FontWeight.Bold,
                    color = androidx.compose.ui.graphics.Color.White,
                    maxLines = 1
                )
            }
        }
    }
}
