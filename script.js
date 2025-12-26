const countriesDiv = document.getElementById("countries");
const searchInput = document.getElementById("search");
const regionFilter = document.getElementById("regionFilter");
const modal = document.getElementById("modal");
const detailsDiv = document.getElementById("details");
const closeBtn = document.getElementById("close");

let countriesData = [];

// ✅ Stable API call (NO coatOfArms bug)
fetch(
  "https://restcountries.com/v3.1/all?fields=name,flags,capital,region,population,currencies,languages"
)
  .then(res => res.json())
  .then(data => {
    countriesData = data.sort((a, b) => b.population - a.population);
    displayCountries(countriesData);
  })
  .catch(() => {
    countriesDiv.innerHTML = "<p>Failed to load countries</p>";
  });

// Display cards
function displayCountries(data) {
  countriesDiv.innerHTML = "";
  data.forEach(country => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${country.flags.png}">
      <h3>${country.name.common}</h3>
    `;

    card.onclick = () => showDetails(country);
    countriesDiv.appendChild(card);
  });
}

// Search + Filter
function applyFilters() {
  let filtered = countriesData;

  const searchValue = searchInput.value.toLowerCase();
  const regionValue = regionFilter.value;

  if (searchValue) {
    filtered = filtered.filter(c =>
      c.name.common.toLowerCase().includes(searchValue)
    );
  }

  if (regionValue !== "all") {
    filtered = filtered.filter(c => c.region === regionValue);
  }

  displayCountries(filtered);
}

searchInput.addEventListener("input", applyFilters);
regionFilter.addEventListener("change", applyFilters);

// Modal details
function showDetails(country) {
  const rank =
    countriesData.findIndex(c => c.name.common === country.name.common) + 1;

  const insight = Math.round(
    ((countriesData.length - rank) / countriesData.length) * 100
  );

  detailsDiv.innerHTML = `
    <h2>${country.name.common}</h2>
    <img src="${country.flags.png}" style="width:120px;margin:15px 0;">
    <p><b>Capital:</b> ${country.capital?.[0] || "N/A"}</p>
    <p><b>Region:</b> ${country.region}</p>
    <p><b>Population:</b> ${country.population.toLocaleString()}</p>
    <p><b>Currency:</b> ${
      country.currencies
        ? Object.values(country.currencies)[0].name
        : "N/A"
    }</p>
    <p><b>Languages:</b> ${
      country.languages
        ? Object.values(country.languages).join(", ")
        : "N/A"
    }</p>

    <hr style="margin:20px 0;opacity:0.3;">
    <p style="font-size:14px;opacity:0.9;">
      Population is higher than <b>${insight}%</b> of countries worldwide
    </p>
  `;

  modal.style.display = "block";
}

// Close modal
closeBtn.onclick = () => (modal.style.display = "none");
window.onclick = e => {
  if (e.target === modal) modal.style.display = "none";
};