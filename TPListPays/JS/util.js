export default function displayCountries(list) {
  countriesContainer.textContent = "";
  if (list.length == 0) {
    countriesContainer.textContent = "Aucun pays trouvé";
  }
  list.forEach((country) => {
    const countrycontaint = document.createElement("div");
    countrycontaint.classList.add("countrycontaint");
    countrycontaint.innerHTML = `
    <img src="${country.flags.png}" alt="" data-name = ${country.name.common} class="flag">
    <div><p><span>🌏Pays:</span> ${country.name.common}</p>
    <p><span>🏛 Capital:</span> ${country.capital[0]}</p>
    <p><span>👥Population:</span> ${country.population}</p> </div>
    `;
    countriesContainer.appendChild(countrycontaint);
  });
}