import { auth, db } from "./firebase.js";
import { onAuthStateChanged, signOut } 
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { collection, getDocs, query, where } 
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

onAuthStateChanged(auth, async user => {
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  pEmail.innerText = user.email;

  const q = query(
    collection(db, "users"),
    where("email", "==", user.email)
  );

  const snap = await getDocs(q);
  if (!snap.empty) {
    const data = snap.docs[0].data();
    pName.innerText = data.name;
    pUsername.innerText = data.username;
    pPhone.innerText = data.phone;
  }
});

logoutBtn.onclick = async () => {
  await signOut(auth);
  window.location.href = "login.html";
};
