import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCXPZ8O-4_LaRqrmFrn9cyBrRDPCblFn4I",
  authDomain: "medora-project.firebaseapp.com",
  projectId: "medora-project",
  storageBucket: "medora-project.firebasestorage.app",
  messagingSenderId: "678335737498",
  appId: "1:678335737498:web:c26540119dc11aff11f923",
  measurementId: "G-6EFFPGYGCW"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ✅ Read URL params
const urlParams = new URLSearchParams(window.location.search);
const pharmacy = urlParams.get("pharmacy");
const medicine = urlParams.get("medicine");

// UI
document.getElementById("pharmacyName").innerText = pharmacy || "Not Found";
document.getElementById("medicineName").innerText = medicine || "Not Found";

const confirmBookingBtn = document.getElementById("confirmBookingBtn");
const statusText = document.getElementById("statusText");

confirmBookingBtn.addEventListener("click", async () => {
  const userName = document.getElementById("userName").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (!userName || !phone) {
    statusText.innerText = "❌ Please enter name and phone number!";
    return;
  }

  try {
    await addDoc(collection(db, "orders"), {
      userName,
      phone,
      pharmacyName: pharmacy,
      medicineName: medicine,
      status: "Pending",
      timestamp: new Date()
    });

    statusText.innerText = "✅ Booking Confirmed Successfully!";
  } catch (error) {
    console.error(error);
    statusText.innerText = "❌ Booking Failed. Try again!";
  }
});
