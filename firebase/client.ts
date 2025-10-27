import { initializeApp,getApp,getApps, } from "firebase/app";
import {getAuth} from "firebase/auth";
import { getFirestore} from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyATR8XAUTWNYHQULIU5G1OaY5uC50yn_Ps",
    authDomain: "vocalq-75e90.firebaseapp.com",
    projectId: "vocalq-75e90",
    storageBucket: "vocalq-75e90.firebasestorage.app",
    messagingSenderId: "79461146693",
    appId: "1:79461146693:web:31742cdfcc3e0fdc94032c",
    measurementId: "G-267S4E3JPV"
};

// Initialize Firebase
const app = !getApps.length ? initializeApp(firebaseConfig): getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);