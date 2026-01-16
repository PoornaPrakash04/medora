import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, addDoc } 
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCXPZ8O-4_LaRqrmFrn9cyBrRDPCblFn4I",
  authDomain: "medora-project.firebaseapp.com",
  projectId: "medora-project",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
const div = document.getElementById("cartItems");

cartItems.forEach((item, i) => {
  div.innerHTML += `
    <div class="pharmacy-card">
      <h4>Item ${i + 1}</h4>
      <p><b>Medicine:</b> ${item.medicine}</p>
      <p><b>Pharmacy:</b> ${item.pharmacy}</p>
    </div>
  `;
});


document.getElementById("confirmBtn").onclick = async () => {
  for (let item of cartItems) {
    await addDoc(collection(db, "orders"), {
      pharmacyName: item.pharmacy,
      medicineName: item.medicine,
      status: "Pending",
      timestamp: new Date()
    });
  }

  localStorage.removeItem("cart");
  alert("Booking confirmed ✅");
  window.location.href = "index.html";
};
