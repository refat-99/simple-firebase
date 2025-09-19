
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAw2eJCKnc9K7T1-nzIGvq08Cp4TwG0kKA",
  authDomain: "simple-firebase-7f4d1.firebaseapp.com",
  projectId: "simple-firebase-7f4d1",
  storageBucket: "simple-firebase-7f4d1.firebasestorage.app",
  messagingSenderId: "421530618577",
  appId: "1:421530618577:web:cbf3aab532d5908cfd13f0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);