const admin = require("firebase-admin");
const budgets = require("./budgets.json");
const serviceAccount = require("./service_key.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();
const userId = "57LQ2JeoqGYGXh5ecm21tcMHHqQ2";

async function addAllBudgets() {
  const batch = db.batch();
  const budgetsRef = db.collection(`users/${userId}/budgets`);

  for (const [docId, data] of Object.entries(budgets)) {
    batch.set(budgetsRef.doc(docId), data);
    console.log(`Adding: ${docId}`);
  }

  await batch.commit();
  console.log("✅ All budgets added!");
}

addAllBudgets().catch(console.error);
