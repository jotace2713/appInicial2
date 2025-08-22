// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBBYHXelJkZ2FXxfhJLxYPsDB1BopY4DcI",
  authDomain: "etec-601d3.firebaseapp.com",
  projectId: "etec-601d3",
  storageBucket: "etec-601d3.firebasestorage.app",
  messagingSenderId: "207802223748",
  appId: "1:207802223748:web:af00d2a3bf20d129e386d1",
  measurementId: "G-DSEMF0WBGC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);