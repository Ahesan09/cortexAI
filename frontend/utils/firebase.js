// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "cortexai-fce0c.firebaseapp.com",
  projectId: "cortexai-fce0c",
  storageBucket: "cortexai-fce0c.firebasestorage.app",
  messagingSenderId: "916457400126",
  appId: "1:916457400126:web:6d2fbde0aa9b3e8fb2ee6f",
  measurementId: "G-ECYNE3P8FB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig)
export const auth=getAuth(app)
export const googleProvider=new GoogleAuthProvider()