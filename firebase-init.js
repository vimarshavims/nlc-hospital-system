// Firebase Configuration & Initialization (Global Scope)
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
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

console.log("Firebase Initialized Globally");
