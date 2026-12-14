import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { Expression } from "firebase/firestore/pipelines";

const firebaseConfig = {
  apiKey: "AIzaSyC_psNItGf5ESSWF2Xpf5nncy7fFtuR_AU",
  authDomain: "loginpage-52aa9.firebaseapp.com",
  projectId: "loginpage-52aa9",
  storageBucket: "loginpage-52aa9.firebasestorage.app",
  messagingSenderId: "566498284570",
  appId: "1:566498284570:web:3150f4fe6b9133a2edada3",
  measurementId: "G-RXWZQ5PH87",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
