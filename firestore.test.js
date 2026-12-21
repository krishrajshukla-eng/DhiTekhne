const {
  initializeTestEnvironment,
  assertFails,
  assertSucceeds,
} = require("@firebase/rules-unit-testing");
const { test, before, after, beforeEach } = require("node:test");
const fs = require("node:fs");
// Server timestamp sentinel compat SDK se aata hai (rules-unit-testing
// ke saath firebase package aata hai). visitedAt == request.time wale
// niyam ki jaanch isi se hoti hai.
let serverTimestamp;
try {
  const firebase = require("firebase/compat/app");
  require("firebase/compat/firestore");
  serverTimestamp = () => firebase.firestore.FieldValue.serverTimestamp();
} catch (e) {
  serverTimestamp = () => new Date();
}

function todaySuffix() {
  const d = new Date();
  const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(d.getUTCDate()).padStart(2, "0");
  return `${d.getUTCFullYear()}${mm}${dd}`;
}

function aliceDb() {
  return testEnv
    .authenticatedContext(ALICE_UID, { name: "Alice Lin", email: "alice@example.com", email_verified: true })
    .firestore();
}
function bobDb() {
  return testEnv
    .authenticatedContext(BOB_UID, { name: "Bob Ray", email: "bob@example.com", email_verified: true })
    .firestore();
}

let testEnv;
const PROJECT_ID = process.env.GCP_PROJECT || "demo-no-project";
const ALICE_UID = "alice_ds_101";
const BOB_UID = "bob_de_202";
const OWNER_UID = "owner_krish_999";

const [emulatorHost, emulatorPortStr] = (
  process.env.FIRESTORE_EMULATOR_HOST || "127.0.0.1:8085"
).split(":");
const emulatorPort = parseInt(emulatorPortStr, 10);

function validProfilePayload(uid, ts) {
  return {
    userId: uid,
    displayName: "Alice Lin",
    track: "DATA_SCIENTIST",
    skillLevel: "INTERMEDIATE",
    dailyMinutes: 45,
    xp: 120,
    streakDays: 3,
    completedTopicIds: ["ds_stats_1"],
    solvedChallengeIds: [],
    bookmarkedResourceIds: [],
    upvotedPostIds: [],
    createdAt: ts,
    updatedAt: ts,
  };
}

before(async () => {
  const rules = fs.readFileSync("./firestore.rules", "utf8");
  testEnv = await initializeTestEnvironment({
    projectId: PROJECT_ID,
    firestore: {
      rules,
      host: emulatorHost,
      port: emulatorPort,
    },
  });
});

after(async () => {
  if (testEnv) {
    await testEnv.cleanup();
  }
});

beforeEach(async () => {
  if (testEnv) {
    await testEnv.clearFirestore();
  }
});

test("Unauthenticated users cannot read or write any collection", async () => {
  const unauthDb = testEnv.unauthenticatedContext().firestore();
  const now = new Date(Date.now() - 2000);
  await assertFails(unauthDb.collection("users").doc(ALICE_UID).get());
  await assertFails(unauthDb.collection("app_visits").get());
  await assertFails(
    unauthDb.collection("app_visits").doc(`${ALICE_UID}_${todaySuffix()}`).set({
      userId: ALICE_UID,
      track: "DATA_SCIENTIST",
      visitedAt: serverTimestamp(),
    })
  );
});

test("Owner Mode app_visits: users log own visit, only verified owner can list all visits, spoofed unverified email denied", async () => {
  const alice = aliceDb();
  const bob = bobDb();
  const spoofedOwnerDb = testEnv
    .authenticatedContext("spoof_uid", {
      email: "krishrajshukla@gmail.com",
      email_verified: false,
    })
    .firestore();
  const verifiedOwnerDb = testEnv
    .authenticatedContext(OWNER_UID, {
      email: "krishrajshukla@gmail.com",
      email_verified: true,
    })
    .firestore();

  // Alice logs her own visit: roz ka ek hi doc (uid_YYYYMMDD)
  await assertSucceeds(
    alice.collection("app_visits").doc(`${ALICE_UID}_${todaySuffix()}`).set({
      userId: ALICE_UID,
      track: "DATA_SCIENTIST",
      visitedAt: serverTimestamp(),
    })
  );
  // Doosra visit doc usi din nahi ban sakta (spam seema)
  await assertFails(
    alice.collection("app_visits").doc("visit_2").set({
      userId: ALICE_UID,
      track: "DATA_SCIENTIST",
      visitedAt: serverTimestamp(),
    })
  );

  // Regular user cannot list all visits (unfiltered)
  await assertFails(bob.collection("app_visits").get());

  // Spoofed owner with email_verified: false cannot list all visits
  await assertFails(spoofedOwnerDb.collection("app_visits").get());

  // Verified owner CAN list all visits in Owner Mode
  await assertSucceeds(verifiedOwnerDb.collection("app_visits").get());

  // Regular user CAN query only their own visits
  await assertSucceeds(
    alice.collection("app_visits").where("userId", "==", ALICE_UID).get()
  );
});

test("Interview reports: owner CRUD and cross-user denial", async () => {
  const aliceDb = testEnv.authenticatedContext(ALICE_UID).firestore();
  const bobDb = testEnv.authenticatedContext(BOB_UID).firestore();
  const ts = new Date(Date.now() - 2000);

  await assertSucceeds(
    aliceDb
      .collection("users")
      .doc(ALICE_UID)
      .collection("interview_reports")
      .doc("rep_1")
      .set({
        userId: ALICE_UID,
        mode: "RECRUITER",
        candidateName: "Rohan Verma",
        sector: "FinTech",
        roleTitle: "Senior Data Scientist",
        overallScore: 86,
        verdict: "CAPABLE",
        summary: "Strong SQL window optimization and clear A/B test power calculations.",
        createdAt: ts,
      })
  );

  await assertSucceeds(
    aliceDb.collection("users").doc(ALICE_UID).collection("interview_reports").get()
  );
  await assertFails(
    bobDb.collection("users").doc(ALICE_UID).collection("interview_reports").get()
  );
});

test("Research posts: expanded engineering domains & atomic upvote/comment work", async () => {
  const aliceDb = aliceDb();
  const bobDb = bobDb();
  const ts = new Date(Date.now() - 5000);

  await assertSucceeds(
    aliceDb.collection("research_posts").doc("eng_1").set({
      authorId: ALICE_UID,
      authorName: "Alice Lin",
      visibility: "public",
      title: "Self-Healing Concrete Using Micro-Encapsulated Bacteria",
      summary: "Civil engineering frontier to extend bridge lifespans by 3x and cut cement CO2 emissions.",
      domain: "CIVIL_MECHANICAL",
      status: "ACTIVE_RESEARCH",
      upvoteCount: 0,
      commentCount: 0,
      createdAt: ts,
      updatedAt: ts,
    })
  );

  await assertSucceeds(
    bobDb.collection("research_posts").where("visibility", "==", "public").get()
  );
  await assertFails(bobDb.collection("research_posts").get());

  const batch = bobDb.batch();
  const voteTs = new Date(Date.now() - 1000);
  batch.set(
    bobDb.collection("research_posts").doc("eng_1").collection("upvotes").doc(BOB_UID),
    { userId: BOB_UID, postId: "eng_1", createdAt: voteTs }
  );
  batch.update(bobDb.collection("research_posts").doc("eng_1"), {
    upvoteCount: 1,
    updatedAt: voteTs,
  });
  await assertSucceeds(batch.commit());

  // Exploit 1 (inflate): sirf upvote doc hata kar ginati wahi rakhna fail
  await assertFails(
    bobDb.collection("research_posts").doc("eng_1").collection("upvotes").doc(BOB_UID).delete()
  );
  // Sahi tareeka: doc + ginati ek saath ghate to chalega
  const unbatch = bobDb.batch();
  unbatch.delete(bobDb.collection("research_posts").doc("eng_1").collection("upvotes").doc(BOB_UID));
  unbatch.update(bobDb.collection("research_posts").doc("eng_1"), {
    upvoteCount: 0,
    updatedAt: new Date(),
  });
  await assertSucceeds(unbatch.commit());

  // Exploit 2 (deflate): akele upvote doc bana kar phir ginati ghatana fail
  await assertFails(
    bobDb.collection("research_posts").doc("eng_1").collection("upvotes").doc(BOB_UID)
      .set({ userId: BOB_UID, postId: "eng_1", createdAt: new Date() })
  );
  // Akele post ki ginati badhana bhi fail
  await assertFails(
    bobDb.collection("research_posts").doc("eng_1").update({ upvoteCount: 99, updatedAt: new Date() })
  );

  // Nakli naam: Bob, Alice ke naam se post nahi likh sakta
  await assertFails(
    bobDb.collection("research_posts").doc("eng_2").set({
      authorId: BOB_UID,
      authorName: "Alice Lin",
      visibility: "public",
      title: "Nakli naam wala post yahan",
      summary: "Ye post nakli naam se hai, rules ko rokna chahiye.",
      domain: "EVALUATION",
      status: "OPEN_PROBLEM",
      upvoteCount: 0,
      commentCount: 0,
      createdAt: ts,
      updatedAt: ts,
    })
  );
});

test("User profile: owner create & cross-user denial still enforced", async () => {
  const aliceDb = testEnv.authenticatedContext(ALICE_UID).firestore();
  const bobDb = testEnv.authenticatedContext(BOB_UID).firestore();
  const ts = new Date(Date.now() - 3000);
  await assertSucceeds(
    aliceDb.collection("users").doc(ALICE_UID).set(validProfilePayload(ALICE_UID, ts))
  );
  await assertFails(bobDb.collection("users").doc(ALICE_UID).get());
});

test("User activities tree & system_config: verified owner only for global list and scale config writes", async () => {
  const aliceDb = testEnv.authenticatedContext(ALICE_UID).firestore();
  const bobDb = testEnv.authenticatedContext(BOB_UID).firestore();
  const verifiedOwnerDb = testEnv
    .authenticatedContext(OWNER_UID, {
      email: "krishrajshukla@gmail.com",
      email_verified: true,
    })
    .firestore();
  const ts = new Date(Date.now() - 2000);

  // Alice logs her own activity
  await assertSucceeds(
    aliceDb.collection("user_activities").doc(`${ALICE_UID}_DRILLS_${todaySuffix()}`).set({
      userId: ALICE_UID,
      section: "DRILLS",
      createdAt: serverTimestamp(),
    })
  );
  // Usi section ka doosra doc usi din nahi (spam seema)
  await assertFails(
    aliceDb.collection("user_activities").doc("act_2").set({
      userId: ALICE_UID,
      section: "DRILLS",
      createdAt: serverTimestamp(),
    })
  );

  // Bob cannot list all activities
  await assertFails(bobDb.collection("user_activities").get());

  // Verified owner CAN list all activities
  await assertSucceeds(verifiedOwnerDb.collection("user_activities").get());

  // Regular user CANNOT write system_config
  await assertFails(
    aliceDb.collection("system_config").doc("scale_profile").set({
      maxConcurrentUsersTarget: 5000,
      autoRefreshMinutes: 5,
      queryPageSize: 100,
      botProtectionEnabled: true,
      offlineCacheEnabled: true,
      updatedBy: ALICE_UID,
      updatedAt: ts,
    })
  );

  // Verified owner CAN write system_config and signed-in users can read it
  await assertSucceeds(
    verifiedOwnerDb.collection("system_config").doc("scale_profile").set({
      maxConcurrentUsersTarget: 5000,
      autoRefreshMinutes: 5,
      queryPageSize: 100,
      botProtectionEnabled: true,
      offlineCacheEnabled: true,
      updatedBy: OWNER_UID,
      updatedAt: ts,
    })
  );
  await assertSucceeds(
    aliceDb.collection("system_config").doc("scale_profile").get()
  );
});


test("Reviews: ek user ek review, pending se shuru, owner approve kare tabhi public", async () => {
  const aliceDb = aliceDb();
  const bobDb = bobDb();
  const unauthDb = testEnv.unauthenticatedContext().firestore();
  const spoofedOwnerDb = testEnv
    .authenticatedContext("spoof_uid", {
      email: "krishrajshukla@gmail.com",
      email_verified: false,
    })
    .firestore();
  const verifiedOwnerDb = testEnv
    .authenticatedContext(OWNER_UID, {
      email: "krishrajshukla@gmail.com",
      email_verified: true,
    })
    .firestore();
  const ts = new Date(Date.now() - 2000);
  const aliceReview = {
    userId: ALICE_UID,
    userName: "Alice Lin",
    rating: 5,
    text: "Wanda aur roadmap bahut kaam ke hain.",
    status: "pending",
    createdAt: ts,
  };

  // Bina login review nahi ja sakta, aur doosre ke naam par bhi nahi
  await assertFails(unauthDb.collection("reviews").doc(ALICE_UID).set(aliceReview));
  await assertFails(bobDb.collection("reviews").doc(ALICE_UID).set(aliceReview));

  // Nakli naam se review nahi ja sakta
  await assertFails(
    aliceDb.collection("reviews").doc(ALICE_UID).set({ ...aliceReview, userName: "Bob Ray" })
  );
  // Seedha approved bana kar nakli review nahi ghus sakta
  await assertFails(
    aliceDb.collection("reviews").doc(ALICE_UID).set({ ...aliceReview, status: "approved" })
  );
  // Rating seema ke bahar nahi
  await assertFails(
    aliceDb.collection("reviews").doc(ALICE_UID).set({ ...aliceReview, rating: 6 })
  );
  await assertFails(
    aliceDb.collection("reviews").doc(ALICE_UID).set({ ...aliceReview, rating: 0 })
  );

  // Apna pending review ja sakta hai (doc id = userId, ek hi review)
  await assertSucceeds(aliceDb.collection("reviews").doc(ALICE_UID).set(aliceReview));
  // Doosra review/update apne aap approve nahi kar sakta
  await assertFails(
    aliceDb.collection("reviews").doc(ALICE_UID).update({ status: "approved", reviewedAt: ts })
  );

  // Pending review public ko nahi dikhta; apne user aur owner ko dikhta hai
  await assertFails(unauthDb.collection("reviews").doc(ALICE_UID).get());
  await assertFails(bobDb.collection("reviews").doc(ALICE_UID).get());
  await assertSucceeds(aliceDb.collection("reviews").doc(ALICE_UID).get());
  await assertSucceeds(verifiedOwnerDb.collection("reviews").get());
  await assertFails(bobDb.collection("reviews").get());

  // Nakli (unverified) owner approve nahi kar sakta; verified owner kar sakta hai,
  // lekin review ka text/rating owner bhi nahi badal sakta
  await assertFails(
    spoofedOwnerDb.collection("reviews").doc(ALICE_UID).update({ status: "approved", reviewedAt: ts })
  );
  await assertFails(
    verifiedOwnerDb.collection("reviews").doc(ALICE_UID).update({ text: "badla hua", reviewedAt: ts })
  );
  await assertSucceeds(
    verifiedOwnerDb.collection("reviews").doc(ALICE_UID).update({ status: "approved", reviewedAt: ts })
  );

  // Approve ke baad sabko dikhta hai, bina login bhi
  await assertSucceeds(unauthDb.collection("reviews").doc(ALICE_UID).get());
  await assertSucceeds(
    unauthDb.collection("reviews").where("status", "==", "approved").get()
  );

  // Doosra user review hata nahi sakta; apna user hata sakta hai
  await assertFails(bobDb.collection("reviews").doc(ALICE_UID).delete());
  await assertSucceeds(aliceDb.collection("reviews").doc(ALICE_UID).delete());
});

test("Usernames: ek account ek username, squatting band, profile se juda", async () => {
  const alice = aliceDb();
  const bob = bobDb();

  // Akele usernames doc nahi ban sakta (account record saath chahiye)
  await assertFails(
    alice.collection("usernames").doc("alice_ds").set({ uid: ALICE_UID, createdAt: serverTimestamp() })
  );
  // Dono doc ek batch me bane to chalega
  const batch = alice.batch();
  batch.set(alice.collection("usernames").doc("alice_ds"), { uid: ALICE_UID, createdAt: serverTimestamp() });
  batch.set(alice.collection("user_usernames").doc(ALICE_UID), { username: "alice_ds", createdAt: serverTimestamp() });
  await assertSucceeds(batch.commit());

  // Doosra username usi account ko nahi milega
  const batch2 = alice.batch();
  batch2.set(alice.collection("usernames").doc("alice_two"), { uid: ALICE_UID, createdAt: serverTimestamp() });
  batch2.set(alice.collection("user_usernames").doc(ALICE_UID), { username: "alice_two", createdAt: serverTimestamp() });
  await assertFails(batch2.commit());

  // Wahi username doosra account nahi le sakta
  const batch3 = bob.batch();
  batch3.set(bob.collection("usernames").doc("alice_ds"), { uid: BOB_UID, createdAt: serverTimestamp() });
  batch3.set(bob.collection("user_usernames").doc(BOB_UID), { username: "alice_ds", createdAt: serverTimestamp() });
  await assertFails(batch3.commit());

  // Profile me username wahi chalega jo claim kiya hai
  const ts = new Date(Date.now() - 2000);
  await assertFails(
    alice.collection("users").doc(ALICE_UID).set({ ...validProfilePayload(ALICE_UID, ts), username: "bob_ray" })
  );
  await assertSucceeds(
    alice.collection("users").doc(ALICE_UID).set({ ...validProfilePayload(ALICE_UID, ts), username: "alice_ds" })
  );
});

test("Premium: ek pending request, transaction ID ek hi baar, doc account se juda", async () => {
  const alice = aliceDb();
  const bob = bobDb();
  const owner = testEnv
    .authenticatedContext(OWNER_UID, { email: "krishrajshukla@gmail.com", email_verified: true })
    .firestore();

  function premiumBatch(db, uid, email, txn) {
    const requestId = `${uid}_${txn}`;
    const batch = db.batch();
    batch.set(db.collection("premium_requests").doc(requestId), {
      userId: uid, email, plan: "PREMIUM", amount: 199,
      transactionId: txn, requestId, status: "pending", createdAt: serverTimestamp(),
    });
    batch.set(db.collection("premium_pending").doc(uid), {
      userId: uid, transactionId: txn, requestId, createdAt: serverTimestamp(),
    });
    batch.set(db.collection("premium_txn_ids").doc(txn), {
      userId: uid, requestId, createdAt: serverTimestamp(),
    });
    return batch;
  }

  await assertSucceeds(premiumBatch(alice, ALICE_UID, "alice@example.com", "UTR123456").commit());

  // Doosri pending request usi account se nahi jayegi (spam seema)
  await assertFails(premiumBatch(alice, ALICE_UID, "alice@example.com", "UTR999999").commit());

  // Wahi transaction ID doosra account nahi jama kar sakta
  await assertFails(premiumBatch(bob, BOB_UID, "bob@example.com", "UTR123456").commit());

  // Akele request doc (bina pending/registry) nahi ban sakta
  await assertFails(
    bob.collection("premium_requests").doc(`${BOB_UID}_UTR555555`).set({
      userId: BOB_UID, email: "bob@example.com", plan: "PREMIUM", amount: 199,
      transactionId: "UTR555555", requestId: `${BOB_UID}_UTR555555`,
      status: "pending", createdAt: serverTimestamp(),
    })
  );

  // User apna pending slot akele hata kar spam nahi kar sakta
  await assertFails(alice.collection("premium_pending").doc(ALICE_UID).delete());

  // Owner jaanch ke saath pending slot khaali kare to agli request ja sakti hai
  const review = owner.batch();
  review.update(owner.collection("premium_requests").doc(`${ALICE_UID}_UTR123456`), {
    status: "rejected", reviewedAt: serverTimestamp(),
  });
  review.delete(owner.collection("premium_pending").doc(ALICE_UID));
  await assertSucceeds(review.commit());
  await assertSucceeds(premiumBatch(alice, ALICE_UID, "alice@example.com", "UTR777777").commit());
});

test("Quiz score correctCount se bandha, kam umar par guardian anumati, list seema", async () => {
  const alice = aliceDb();
  const ts = new Date(Date.now() - 2000);
  await assertSucceeds(alice.collection("users").doc(ALICE_UID).set(validProfilePayload(ALICE_UID, ts)));

  const attempt = {
    userId: ALICE_UID, quizId: "q1", topicTitle: "Stats", track: "DATA_SCIENTIST",
    score: 100, correctCount: 0, totalQuestions: 10, createdAt: ts,
  };
  // Score 100 aur correct 0 ek saath nahi chalega
  await assertFails(
    alice.collection("users").doc(ALICE_UID).collection("quiz_attempts").doc("a1").set(attempt)
  );
  await assertSucceeds(
    alice.collection("users").doc(ALICE_UID).collection("quiz_attempts").doc("a2")
      .set({ ...attempt, score: 70, correctCount: 7 })
  );

  // 18 se kam umar bina guardian anumati ke save nahi hogi
  await assertFails(
    alice.collection("users").doc(ALICE_UID).update({ age: 15, updatedAt: ts })
  );
  await assertSucceeds(
    alice.collection("users").doc(ALICE_UID).update({ age: 15, guardianConsent: true, updatedAt: ts })
  );

  // List me pehla item string na ho to profile nahi bachega
  await assertFails(
    alice.collection("users").doc(ALICE_UID).update({ completedTopicIds: [123], updatedAt: ts })
  );
});
