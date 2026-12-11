importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyAzakWcPFICOYspkQFMc3HFH6UgTWg3J4E",
  authDomain: "usmania-madrasah.firebaseapp.com",
  projectId: "usmania-madrasah",
  storageBucket: "usmania-madrasah.firebasestorage.app",
  messagingSenderId: "961223695164",
  appId: "1:961223695164:web:f34a41442ea508cc2edc39"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const notif = payload.notification || {};
  const data = payload.data || {};
  const title = notif.title || data.title || "উসমানিয়া কওমিয়া আরাবিয়া মাদ্রাসা";
  const body = notif.body || data.body || "";
  const url = data.url || "./";

  self.registration.showNotification(title, {
    body,
    icon: "./logo.png",
    badge: "./badge.png",
    vibrate: [200, 100, 200],
    requireInteraction: true,
    data: { url }
  });
});
