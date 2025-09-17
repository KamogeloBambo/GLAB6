// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDgPuEM1rbeM8rPpOSwXbMgWbaVrFHx_-Y",
  authDomain: "glab6-fb59c.firebaseapp.com",
  databaseURL: "https://glab6-fb59c-default-rtdb.firebaseio.com/",
  projectId: "glab6-fb59c",
  storageBucket: "glab6-fb59c.firebasestorage.app",
  messagingSenderId: "959952386116",
  appId: "1:959952386116:web:801fe5de19b860034be411"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Realtime Database
export const database = getDatabase(app);
