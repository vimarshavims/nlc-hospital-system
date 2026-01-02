// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-analytics.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBHdxBOiwsyH4tQlbu-PH_XepJjXPruTsI",
  authDomain: "nlc-server-webapp.firebaseapp.com",
  projectId: "nlc-server-webapp",
  storageBucket: "nlc-server-webapp.firebasestorage.app",
  messagingSenderId: "1016336530752",
  appId: "1:1016336530752:web:75c677a28479c9b94c0ea5",
  measurementId: "G-Z1K97SLB8L"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const analytics = getAnalytics(app);

export { auth, db, analytics };
