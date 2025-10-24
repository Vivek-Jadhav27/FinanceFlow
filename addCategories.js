// addCategories.js
const admin = require("firebase-admin");
const categories = require("./categories.json");
const serviceAccount = require("./service_key.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

async function uploadCategories() {
  const batch = db.batch();
  const ref = db.collection("categories");

  for (const [id, data] of Object.entries(categories)) {
    batch.set(ref.doc(id), data);
  }

  await batch.commit();
  console.log("✅ Categories added successfully!");
  process.exit(0);
}

uploadCategories().catch((err) => {
  console.error("❌ Error adding categories:", err);
  process.exit(1);
});
