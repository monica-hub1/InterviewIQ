
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "demo2-d9f88.firebaseapp.com",
  projectId: "demo2-d9f88",
  storageBucket: "demo2-d9f88.firebasestorage.app",
  messagingSenderId: "1075057964300",
  appId: "1:1075057964300:web:1e5431891493e43a274529"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth , provider}