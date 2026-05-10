// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyAb3E4mrPDEM7-e85kRJqXRk3K6X4OCcLo",
    authDomain: "ggez-4edb3.firebaseapp.com",
    projectId: "ggez-4edb3",
    storageBucket: "ggez-4edb3.firebasestorage.app",
    messagingSenderId: "386784685487",
    appId: "1:386784685487:web:325e7adacbce804a00935a",
    measurementId: "G-4LK841RF2X"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
// Initialize Firebase

// Firebase Auth
export const auth = getAuth(app);

export default app;