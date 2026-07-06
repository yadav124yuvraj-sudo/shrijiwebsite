import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBNbFRW4jAmI2Ds7DxzP8XcgrHkXgRwJQE",
  authDomain: "shriji-computer.firebaseapp.com",
  projectId: "shriji-computer",
  storageBucket: "shriji-computer.firebasestorage.app",
  messagingSenderId: "486957861041",
  appId: "1:486957861041:web:2e7e250f2402e006d37a90",
  measurementId: "G-LXYR3ZWN28"
};

// Initialize Firebase only once
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Initialize Firestore
const db = getFirestore(app);

export { app, db };
