import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDeTdzh6uTpnzknGYkJpJkrf9PD4fM7Ksg",
  authDomain: "foody-69554.firebaseapp.com",
  projectId: "foody-69554",
  storageBucket: "foody-69554.firebasestorage.app",
  messagingSenderId: "208049891557",
  appId: "1:208049891557:web:28f672acb41cd772d6cc0c"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
