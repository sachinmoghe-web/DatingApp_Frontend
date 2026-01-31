import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBCyZOm2E00aYOeA7Qc_HaSbinKYfRMXW0",
  authDomain: "punematch-4ff69.firebaseapp.com",
  projectId: "punematch-4ff69",
  storageBucket: "punematch-4ff69.firebasestorage.app",
  messagingSenderId: "611789238021",
  appId: "1:611789238021:web:a82f274eb6f1066d52d16c",
  measurementId: "G-SC438XZJEE",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
