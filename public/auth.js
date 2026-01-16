import { auth } from "../firebase.js";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 
"https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

document.getElementById("signupBtn")?.addEventListener("click", async () => {
  const email = email.value;
  const password = password.value;
  await createUserWithEmailAndPassword(auth, email, password);
  window.location.href = "index.html";
});
