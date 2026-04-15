const container = document.getElementById("countries");
const search = document.getElementById("search");
const region = document.getElementById("region");
const modeBtn = document.getElementById("modeBtn");

let countries = [];

async function load() {
  const res = await fetch("https://restcountries.com/v3.1/all");
  countries = await res.json();
  show(countries);
}

function show(data) {
  container.innerHTML = "";

  data.forEach(c => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${c.flags.svg}">
      <div class="card-body">
        <h3>${c.name.common}</h3>
        <p>👥 ${c.population.toLocaleString()}</p>
        <p>🌎 ${c.region}</p>
      </div>
    `;

    
    card.onclick = () => {
      alert(
        "Country: " + c.name.common +
        "\\nCapital: " + (c.capital ? c.capital[0] : "No") +
        "\\nPopulation: " + c.population +
        "\\nRegion: " + c.region
      );
    };

    container.appendChild(card);
  });
}

window.onload = function () {
  let theme = localStorage.getItem("theme");

  if (theme) {
    document.body.className = theme;
    updateBtn(theme);
  } else {
    document.body.className = "light";
  }
};




search.addEventListener("input", () => {
  const val = search.value.toLowerCase();
  const filtered = countries.filter(c =>
    c.name.common.toLowerCase().includes(val)
  );
  show(filtered);
});


region.addEventListener("change", () => {
  const val = region.value;
  const filtered = countries.filter(c =>
    val === "" || c.region === val
  );
  show(filtered);
});


modeBtn.onclick = () => {
  document.body.classList.toggle("light");
};

load();