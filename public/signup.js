import { auth, db } from "./firebase.js";
import { createUserWithEmailAndPassword } 
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { collection, addDoc, getDocs, query, where } 
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

signupBtn.onclick = async () => {
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  signupMsg.innerText = "";

  if (!name || !phone || !username || !email || !password) {
    signupMsg.innerText = "❌ Fill all fields";
    return;
  }

  // 🔍 Check username uniqueness
  const q = query(collection(db, "users"), where("username", "==", username));
  const snap = await getDocs(q);
  if (!snap.empty) {
    signupMsg.innerText = "❌ Username already exists";
    return;
  }

  try {
    // 🔐 Create Auth user (PASSWORD STORED HERE)
    await createUserWithEmailAndPassword(auth, email, password);

    // 📦 Store profile in Firestore (NO PASSWORD)
    await addDoc(collection(db, "users"), {
      name,
      phone,
      username,
      email,
      role: "user",
      createdAt: new Date()
    });

    window.location.href = "index.html";
  } catch (err) {
    signupMsg.innerText = "❌ Signup failed";
  }
};
