import { initializeApp } from 'firebase/app';
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyDjl4bqI6WGMl37f87Z3FJHA53WcMRV8a0",
    authDomain: "authentication-33cd8.firebaseapp.com",
    projectId: "authentication-33cd8",
    storageBucket: "authentication-33cd8.appspot.com",
    messagingSenderId: "129984437262",
    appId: "1:129984437262:web:81b5c9c5f2a0c966ba705f",
    measurementId: "G-SXFFNXDBZ2"
};

const app = initializeApp(firebaseConfig);

export const authentication = getAuth(app)