// src/firebase.js
import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  signInWithEmailAndPassword,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDXfTPi0Oqljv5ng-QSnG6ILaXue-pFpIw",
  authDomain: "grassproject-9ce84.firebaseapp.com",
  projectId: "grassproject-9ce84",
  storageBucket: "grassproject-9ce84.appspot.com",
  messagingSenderId: "492820735800",
  appId: "1:492820735800:web:e2d311f6b7a6989fc783cd",
};

const app = initializeApp(firebaseConfig);

// AUTH
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export {
  auth,
  provider,
  signInWithPopup,
  signInWithEmailAndPassword,
  signOut,
};
