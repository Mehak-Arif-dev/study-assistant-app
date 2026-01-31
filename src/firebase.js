// Import the functions you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBmJDwjlGuNbxSh4oFLHJw-6NON4XVmJew",
  authDomain: "study-assistant-b8090.firebaseapp.com",
  projectId: "study-assistant-b8090",
  storageBucket: "study-assistant-b8090.firebasestorage.app",
  messagingSenderId: "822569549756",
  appId: "1:822569549756:web:087d848a251204795ab5b9",
  measurementId: "G-937Q8LGR3T"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Firebase services so we can use them in other files
export const auth = getAuth(app);
export const db = getFirestore(app);
