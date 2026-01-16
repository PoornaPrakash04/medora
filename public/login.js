import { auth, db } from "./firebase.js";
import { signInWithEmailAndPassword } 
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { collection, getDocs, query, where } 
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

loginBtn.onclick = async () => {
  const userInput = loginUsername.value.trim();
  const password = loginPassword.value.trim();
  loginMsg.innerText = "";

  if (!userInput || !password) {
    loginMsg.innerText = "❌ Enter credentials";
    return;
  }

  let email = userInput;

  try {
    // 🔍 Check Firestore first
    if (!userInput.includes("@")) {
      const q = query(collection(db, "users"), where("username", "==", userInput));
      const snap = await getDocs(q);

      if (snap.empty) {
        loginMsg.innerText = "❌ User not authorized";
        return;
      }

      email = snap.docs[0].data().email;
    } else {
      const q = query(collection(db, "users"), where("email", "==", userInput));
      const snap = await getDocs(q);

      if (snap.empty) {
        loginMsg.innerText = "❌ User not authorized";
        return;
      }
    }

    // 🔐 Auth login only after Firestore verification
    await signInWithEmailAndPassword(auth, email, password);
    window.location.href = "index.html";

  } catch (err) {
    loginMsg.innerText = "❌ Invalid credentials";
  }
};
