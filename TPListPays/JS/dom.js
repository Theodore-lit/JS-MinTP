import {
  countries,
  filteredCountries,
  currentIndex,
  allRegion,
  allLanguage,
  allPopulation,
  decroissantePopulation,
} from "./state.js";

export const countriesContainer = document.getElementById("countriesContainer");
export const searchInput = document.querySelector("#search");
export const body = document.querySelector("body");
export const modalContainer = document.querySelector(".modalContainer");
export const population = document.getElementById("population").value;
// import { allPopulation } from "./state";

export const selects = {
  region: document.getElementById("region"),
  language: document.getElementById("language"),
  population: document.getElementById("population"),
};

export function displayCountries(list) {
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
    // console.log(country);
    countriesContainer.appendChild(countrycontaint);
  });
}

export function addOption(allOption, select) {
  allOption.forEach((x) => {
    let option = document.createElement("option");
    option.textContent = x;
    option.value = x;
    selects[select].appendChild(option);
  });
}

export function applyfilters() {
  const region = document.getElementById("region").value;
  const language = document.getElementById("language").value;
  const searchValut = searchInput.value.trim().toLowerCase();

  filteredCountries.push(countries);

  if (searchValut != "") {
    filteredCountries.push(
      ...countries.filter((c) => {
        return (
          c.name.common.toLowerCase() || c.name.official.toLowerCase()
        ).includes(searchValut);
      }),
    );
  }

  if (region !== "allRegion") {
    filteredCountries.length == 0
      ? (countriesContainer.textContent = "Aucun pays trouvé")
      : (filteredCountries.push(filteredCountries.filter((c) => {
          return region == c.region;
        })));
  }

  if (language !== "allLanguage") {
    filteredCountries.length == 0
      ? (countriesContainer.textContent = "Aucun pays trouvé")
      : (filteredCountries = filteredCountries.filter((c) => {
          return Object.values(c.languages).includes(language);
        }));
      }
      
      
      console.log(filteredCountries);

  displayCountries(filteredCountries);
}

export function applySort() {
  let orderedCountries = [];
  decroissantePopulation.push(...allPopulation.sort((a, b) => b.pop - a.pop));

  if (population == "allPopulation") {
    filteredCountries.length == 0
      ? displayCountries(countries)
      : displayCountries(filteredCountries);
  } else if (population == "decroissante") {
    if (filteredCountries.length == 0) {
      decroissantePopulation.forEach((x) => {
        countries.forEach((y) => {
          if (y.name.common == x.name && y.population == x.pop) {
            orderedCountries.push(y);
          }
        });
      });
    } else {
      decroissantePopulation.forEach((x) => {
        filteredCountries.forEach((y) => {
          if (y.name.common == x.name && y.population == x.pop) {
            orderedCountries.push(y);
          }
        });
      });
    }

    displayCountries(orderedCountries);
  } else if (population == "croissante") {
    if (filteredCountries.length == 0) {
      decroissantePopulation.forEach((x) => {
        countries.forEach((y) => {
          if (y.name.common == x.name && y.population == x.pop) {
            orderedCountries.unshift(y);
          }
        });
      });
    } else {
      decroissantePopulation.forEach((x) => {
        filteredCountries.forEach((y) => {
          if (y.name.common == x.name && y.population == x.pop) {
            orderedCountries.unshift(y);
          }
        });
      });
    }
    displayCountries(orderedCountries);
  }
}

export function addModal(ctry) {
  const modal = document.createElement("div");
  const devise = Object.values(ctry.currencies);
  let dvse = [];
  Object.values(devise).forEach((x) => {
    dvse.push(x.name);
  });

  modalContainer.innerHTML = "";
  modal.classList.add("modal");
  modal.innerHTML = `
    <button class="closer">❌</button>
    <img src="${ctry.flags.png}" alt="" width= 50px height= 50px>
    <h3>${ctry.name.common}</h3>
    <p>🏛 Capitale: ${ctry.capital}</p>
    <p>🌏Région: ${ctry.region}</p>
    <p>🗾 Sous Région: ${ctry.subregion}</p>
    <p>👥 Population: ${ctry.population} hbts</p>
    <p>🗣 Langues: ${Object.values(ctry.languages)}</p>
    <p>💰 Devises: ${dvse.join(", ")}</p>
    <a href="${
      ctry.maps.googleMaps
    }" target="_blank" rel="noopener noreferrer">📍Voir sur Google Maps</a>
    `;
  modalContainer.append(modal);
  modalContainer.style.display = "block";
  countriesContainer.style.opacity = "0.5";
  document.querySelector("header").style.opacity = "0.5";
  body.style.overflow = "hidden";
}

export function removeModal() {
  modalContainer.style.display = "none";
  countriesContainer.style.opacity = "initial";
  document.querySelector("header").style.opacity = "initial";
  body.style.overflow = "auto";
  modalContainer.innerHTML = "";
}
