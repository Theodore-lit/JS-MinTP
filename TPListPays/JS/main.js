//  1/ SELECTEUR DU DOM
import {
  countriesContainer,
  searchInput,
  body,
  modalContainer,
  selects,
} from "./dom.js";
// 2/ CONSTANTES ET CONFIG ...

//  3/ ETAT GLOBAL
import {
  countries,
  filteredCountries,
  currentIndex,
  allRegion,
  allLanguage,
  allPopulation,
  decroissantePopulation,
} from "./state.js";

//  4/ FETCH
import { URL } from "./fetch.js";
async function loaderCountry() {
  try {
    countriesContainer.textContent = "Veuillez patienter...";
    const response = await fetch(URL);
    const data = await response.json();
    countries.push(...data);
    displayCountries(countries);
    let reg = new Set();
    let lang = new Set();
    countries.forEach((country) => {
      reg.add(country.region);
      let l = Object.values(country.languages);
      l.forEach((y) => {
        lang.add(y);
      });
      allPopulation.push({
        pop: country.population,
        name: country.name.common,
      });
      document.addEventListener("click", (ev) => {
        if (
          ev.target.classList.contains("flag") &&
          country.name.common == ev.target.dataset.name
        ) {
          addModal(country);
        }
        if (ev.target.classList.contains("closer")) {
          removeModal();
        }
      });
    });
    applySort();
    allRegion.push(...reg);
    allLanguage.push(...lang);
    addOption(allRegion.sort(), "region");
    addOption(allLanguage.sort(), "language");
  } catch (error) {
    console.error("Contries unavailable", error);
  }
}
loaderCountry();

// 5/ UI - AFFICHAGE DES PAYS
// function displayCountries(list) {
//   countriesContainer.textContent = "";
//   if (list.length == 0) {
//     countriesContainer.textContent = "Aucun pays trouvé";
//   }
//   list.forEach((country) => {
//     const countrycontaint = document.createElement("div");
//     countrycontaint.classList.add("countrycontaint");
//     countrycontaint.innerHTML = `
//     <img src="${country.flags.png}" alt="" data-name = ${country.name.common} class="flag">
//     <div><p><span>🌏Pays:</span> ${country.name.common}</p>
//     <p><span>🏛 Capital:</span> ${country.capital[0]}</p>
//     <p><span>👥Population:</span> ${country.population}</p> </div>
//     `;
//     countriesContainer.appendChild(countrycontaint);
//   });
// }
import { displayCountries } from "./dom.js";

// 6/ RECHERCHE & FILTERS
// ajout des options aux selects
// function addOption(allOption, select) {
//   allOption.forEach((x) => {
//     let option = document.createElement("option");
//     option.textContent = x;
//     option.value = x;
//     selects[select].appendChild(option);
//   });
// }
import { addOption } from "./dom.js";
import { applyfilters } from "./dom.js";
import { applySort } from "./dom.js";

// function applyfilters() {
//   const region = document.getElementById("region").value;
//   const language = document.getElementById("language").value;
//   const searchValut = searchInput.value.trim().toLowerCase();

//   filteredCountries = countries;

//   if (searchValut != "") {
//     filteredCountries = countries.filter((c) => {
//       return (
//         c.name.common.toLowerCase() || c.name.official.toLowerCase()
//       ).includes(searchValut);
//     });
//   }

//   if (region !== "allRegion") {
//     filteredCountries.length == 0
//       ? (countriesContainer.textContent = "Aucun pays trouvé")
//       : (filteredCountries = filteredCountries.filter((c) => {
//           return region == c.region;
//         }));
//   }

//   if (language !== "allLanguage") {
//     filteredCountries.length == 0
//       ? (countriesContainer.textContent = "Aucun pays trouvé")
//       : (filteredCountries = filteredCountries.filter((c) => {
//           return Object.values(c.languages).includes(language);
//         }));
//   }

//   displayCountries(filteredCountries);
// }

// TRIE PAR POPULATION
// function applySort() {
//   const population = document.getElementById("population").value;
//   let orderedCountries = [];
//   decroissantePopulation = allPopulation.sort((a, b) => b.pop - a.pop);
//   if (population == "allPopulation") {
//     filteredCountries.length == 0
//       ? displayCountries(countries)
//       : displayCountries(filteredCountries);
//   } else if (population == "decroissante") {
//     if (filteredCountries.length == 0) {
//       decroissantePopulation.forEach((x) => {
//         countries.forEach((y) => {
//           if (y.name.common == x.name && y.population == x.pop) {
//             orderedCountries.push(y);
//           }
//         });
//       });
//     } else {
//       decroissantePopulation.forEach((x) => {
//         filteredCountries.forEach((y) => {
//           if (y.name.common == x.name && y.population == x.pop) {
//             orderedCountries.push(y);
//           }
//         });
//       });
//     }

//     displayCountries(orderedCountries);
//   } else if (population == "croissante") {
//     if (filteredCountries.length == 0) {
//       decroissantePopulation.forEach((x) => {
//         countries.forEach((y) => {
//           if (y.name.common == x.name && y.population == x.pop) {
//             orderedCountries.unshift(y);
//           }
//         });
//       });
//     } else {
//       decroissantePopulation.forEach((x) => {
//         filteredCountries.forEach((y) => {
//           if (y.name.common == x.name && y.population == x.pop) {
//             orderedCountries.unshift(y);
//           }
//         });
//       });
//     }
//     displayCountries(orderedCountries);
//   }
// }

// 7/ EVENTS
searchInput.addEventListener("input", () => {
  applyfilters();
});
// console.log(applyfilters());

document.querySelectorAll("select").forEach((x) => {
  x.addEventListener("change", applyfilters);
});

document.getElementById("population").addEventListener("change", applySort);

// AFFICHAGE MODAL
// function addModal(ctry) {
//   const modal = document.createElement("div");
//   const devise = Object.values(ctry.currencies);
//   let dvse = [];
//   Object.values(devise).forEach((x) => {
//     dvse.push(x.name);
//   });

//   modalContainer.innerHTML = "";
//   modal.classList.add("modal");
//   modal.innerHTML = `
//     <button class="closer">❌</button>
//     <img src="${ctry.flags.png}" alt="" width= 50px height= 50px>
//     <h3>${ctry.name.common}</h3>
//     <p>🏛 Capitale: ${ctry.capital}</p>
//     <p>🌏Région: ${ctry.region}</p>
//     <p>🗾 Sous Région: ${ctry.subregion}</p>
//     <p>👥 Population: ${ctry.population} hbts</p>
//     <p>🗣 Langues: ${Object.values(ctry.languages)}</p>
//     <p>💰 Devises: ${dvse.join(", ")}</p>
//     <a href="${
//       ctry.maps.googleMaps
//     }" target="_blank" rel="noopener noreferrer">📍Voir sur Google Maps</a>
//     `;
//   modalContainer.append(modal);
//   modalContainer.style.display = "block";
//   countriesContainer.style.opacity = "0.5";
//   document.querySelector("header").style.opacity = "0.5";
//   body.style.overflow = "hidden";
// }
import { addModal } from "./dom.js";
// function removeModal() {
//   modalContainer.style.display = "none";
//   countriesContainer.style.opacity = "initial";
//   document.querySelector("header").style.opacity = "initial";
//   body.style.overflow = "auto";
//   modalContainer.innerHTML = "";
// }
import { removeModal } from "./dom.js";

// SCROLL INFINI

// 8/ INITIALISATION
