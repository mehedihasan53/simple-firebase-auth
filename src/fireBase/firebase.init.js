// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyA_f4DK5OUaY55P5HHXpve-rzVTsGfsg3I",
    authDomain: "simple-firebase-auth-3b931.firebaseapp.com",
    projectId: "simple-firebase-auth-3b931",
    storageBucket: "simple-firebase-auth-3b931.firebasestorage.app",
    messagingSenderId: "675784289111",
    appId: "1:675784289111:web:a506c24cf9b793bac0ec12"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app); // getAuth() is a function that returns the authentication object