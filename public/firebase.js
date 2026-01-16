import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCXPZ8O-4_LaRqrmFrn9cyBrRDPCblFn4I",
  authDomain: "medora-project.firebaseapp.com",
  projectId: "medora-project",
  storageBucket: "medora-project.firebasestorage.app",
  messagingSenderId: "678335737498",
  appId: "1:678335737498:web:c26540119dc11aff11f923",
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
