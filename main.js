const routes = [
  { from: "Tanta", to: "El Santa", time: "30 min", price: 20 },
  { from: "Tanta", to: "Zefta", time: "45 min", price: 25 },
  { from: "Tanta", to: "Basyoun", time: "40 min", price: 23 },
  { from: "Tanta", to: "Kafr El Zayat", time: "25 min", price: 18 },
  { from: "Tanta", to: "El Mahalla El Kubra", time: "35 min", price: 23 }
];

const searchBtn = document.querySelector(".search-btn");
const resultsDiv = document.getElementById("results");

searchBtn.addEventListener("click", () => {
  const from = document.getElementById("from").value;
  const to = document.getElementById("to").value;

  const results = routes.filter(r => r.from === from && r.to === to);

  if (results.length === 0) {
    resultsDiv.innerHTML = "<p style='color:black'>No buses found</p>";
    return;
  }

  resultsDiv.innerHTML = results.map(r => `
    <div class="card">
      <div class="route">${r.from} → ${r.to}</div>
      <div class="card-row">
        <div class="time">⏱ ${r.time}</div>
        <div class="buses">Available</div>
      </div>
      <div class="price">
        <span>${r.price} EGP</span>
        <button class="book-btn">Book Now</button>
      </div>
    </div>
  `).join("");
});
