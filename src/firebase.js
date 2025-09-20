import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAqMnFgOiA5j_gY8kgHmL6siED1quBhezQ",
  authDomain: "filipinoemigrantsdb-402f5.firebaseapp.com",
  projectId: "filipinoemigrantsdb-402f5",
  storageBucket: "filipinoemigrantsdb-402f5.firebasestorage.app",
  messagingSenderId: "927073119985",
  appId: "1:927073119985:web:328d8ab24d2036a0b28350",
  measurementId: "G-14N6WVJGBH" // ok to keep; we won't call getAnalytics
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
