importScripts("https://www.gstatic.com/firebasejs/8.10.0/firebase-app.js");
importScripts("https://www.gstatic.com/firebasejs/8.10.0/firebase-messaging.js");

const firebaseConfig = {
  apiKey: "AIzaSyD2Hh-3HO0ctRblv15C5chei5WA3d7Z8fw",
  authDomain: "studio-439315979-f1cf4.firebaseapp.com",
  projectId: "studio-439315979-f1cf4",
  storageBucket: "studio-439315979-f1cf4.appspot.com",
  messagingSenderId: "178536193420",
  appId: "1:178536193420:web:72415ce4f1cc314a8ecaa9",
};

firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
    console.log(
        "[firebase-messaging-sw.js] Received background message ",
        payload
    );

    const link = payload.fcmOptions?.link || payload.data?.link;
    const notificationTitle = payload.notification?.title;
    const notificationOptions = {
        body: payload.notification?.body,
        data : { url : link }
    }

    self.registration.showNotification(notificationTitle, notificationOptions);
});


self.addEventListener("notificationclick", function (event) {
    console.log(
        "[firebase-messaging-sw.js] Notification click received.",
        event
    )

    event.notification.close();

    event.waitUntil(
        clients.
        matchAll({
            type: "window",
            includeUncontrolled: true
        })
        .then(function (clientList) {
            const url = event.notification.data.url;

            if(!url) return;

            for(const client of clientList) {
                if (client.url === url && "focus" in client) {
                    return client.focus();
                }
            }    

            if (clients.openWindow) {
                console.log("clients.openWindow");
                return clients.openWindow(url);
            }
        })

    );
})