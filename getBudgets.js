// getBudgets.js
const admin = require("firebase-admin");

// Initialize Firebase Admin SDK
const serviceAccount = require("./service_key.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

async function getBudgets() {
  const userId = "57LQ2JeoqGYGXh5ecm21tcMHHqQ2"; // your user ID

  try {
    const budgetsRef = db.collection(`users/${userId}/budgets`);
    const snapshot = await budgetsRef.get();

    if (snapshot.empty) {
      console.log("No budgets found for this user.");
      return;
    }

    // Convert to a clean JSON object
    const budgets = {};
    snapshot.forEach((doc) => {
      budgets[doc.id] = doc.data();
    });

    // Print as formatted JSON
    console.log(JSON.stringify(budgets, null, 2));

  } catch (error) {
    console.error("❌ Error fetching budgets:", error);
  }
}

getBudgets();
