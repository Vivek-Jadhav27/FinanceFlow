import admin from "firebase-admin";
import { Message } from "firebase-admin/messaging";
import { NextResponse, NextRequest } from "next/server";
import serviceAccount from "../../../service_key.json";  // <- adjust path based on file location

if (!admin.apps.length) {
  const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY as string);

  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

export async function POST(request: NextRequest) {
  const { token , title, message , link} = await request.json();
  const payload: Message = {
    token,
    notification: {
      title: title,
      body: message,
    },
    webpush: link && {
      fcmOptions: {
        link,
      }
    },
  };

  try {
    await admin.messaging().send(payload);
    return NextResponse.json({ message: "Notification sent successfully" });
  } catch (error) {
    console.error("Error sending notification:", error);
    return NextResponse.json({ error: "Failed to send notification" }, { status: 500 });
  }
}