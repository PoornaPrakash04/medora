import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, getDocs, query, where } 
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCXPZ8O-4_LaRqrmFrn9cyBrRDPCblFn4I",
  authDomain: "medora-project.firebaseapp.com",
  projectId: "medora-project",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// UI
const searchBtn = document.getElementById("searchBtn");
const medicineInput = document.getElementById("medicineInput");
const resultsList = document.getElementById("resultsList");
const altBox = document.getElementById("altBox");

const getLocationBtn = document.getElementById("getLocationBtn");
const locationText = document.getElementById("locationText");

let userLocation = null;

// CART
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Location
getLocationBtn.addEventListener("click", () => {
  navigator.geolocation.getCurrentPosition(pos => {
    userLocation = {
      lat: pos.coords.latitude,
      lng: pos.coords.longitude
    };
    locationText.innerText =
      `Location: ${userLocation.lat.toFixed(4)}, ${userLocation.lng.toFixed(4)}`;
  });
});

// Distance
function calcDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI/180;
  const dLon = (lon2 - lon1) * Math.PI/180;
  const a =
    Math.sin(dLat/2) ** 2 +
    Math.cos(lat1 * Math.PI/180) *
    Math.cos(lat2 * Math.PI/180) *
    Math.sin(dLon/2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// Demo AI alternatives
function getAlternatives(name) {
  const data = {
    paracetamol: ["Dolo 650", "Calpol"],
    cetirizine: ["Levocetirizine"]
  };
  return data[name] || ["No alternatives found"];
}

// Search
searchBtn.addEventListener("click", async () => {
  const medicineName = medicineInput.value.trim().toLowerCase();
  resultsList.innerHTML = "";

  if (!medicineName) return alert("Enter medicine name");

  altBox.innerHTML = `<b>Alternatives:</b> ${getAlternatives(medicineName).join(", ")}`;

  const q = query(
    collection(db, "pharmacies"),
    where("medicines", "array-contains", medicineName)
  );

  const snapshot = await getDocs(q);

  if (snapshot.empty) {
    resultsList.innerHTML = "<p>No pharmacies found</p>";
    return;
  }

  snapshot.forEach(doc => {
    const p = doc.data();
    let distance = "Enable location";

    if (userLocation) {
      distance =
        calcDistance(userLocation.lat, userLocation.lng, p.lat, p.lng).toFixed(2)
        + " km";
    }

    const card = document.createElement("div");
    card.className = "pharmacy-card";
    card.innerHTML = `
      <h3>${p.name}</h3>
      <p>${p.address}</p>
      <p>📍 ${distance}</p>
      <button class="cartBtn">Add to Cart</button>
    `;

    card.querySelector(".cartBtn").onclick = () => {
      cart.push({ pharmacy: p.name, medicine: medicineName });
      localStorage.setItem("cart", JSON.stringify(cart));
      alert("Added to cart 🛒");
    };

    resultsList.appendChild(card);
  });
});
const cartCount = document.getElementById("cartCount");

function updateCartCount() {
  cartCount.innerText = `(${cart.length})`;
}

updateCartCount();
