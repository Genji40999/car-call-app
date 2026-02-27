// firebase.js
import { initializeApp } from 
"https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";

import { getAuth } from 
"https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

import { getFirestore } from 
"https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";


const firebaseConfig = {
  apiKey: "AIzaSyALICTYB-xP8ccwVyuTaQKDegyYPwrcDK4",
  authDomain: "car-call-system.firebaseapp.com",
  projectId: "car-call-system",
  storageBucket: "car-call-system.firebasestorage.app",
  messagingSenderId: "332645814114",
  appId: "1:332645814114:web:917db78a815e164300a63b"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };