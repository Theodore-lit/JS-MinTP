// let products = [

//   {
//     id: uniqID(),
//     name: "Computer",
//     price: 5000,
//     stock: 100,
//   },
//   {
//     id: uniqID(),
//     name: "Television",
//     price: 7500,
//     stock: 50,
//   },
//   {
//     id: uniqID(),
//     name: "Telephone",
//     price: 189089,
//     stock: 40,
//   },
//   {
//     id: uniqID(),
//     name: "Badge",
//     price: 50,
//     stock: 1800,
//   },
//   {
//     id: uniqID(),
//     name: "Shoes",
//     price: 4500,
//     stock: 100,
//   },
// ];
// let commandes = [];

// function uniqID() {
//   return Math.floor(Date.now() + Math.random() * 100);
// }

// let newCommande;
// let newQuantity;
// let solde = 4575695697;

// function verifiedProduct(nom_produit, quantite) {
//   return new Promise((resolve, rejected) => {
//     newCommande = products.find(
//       (prod) => prod.name.toLocaleLowerCase() == nom_produit.toLocaleLowerCase()
//     );
//     newQuantity = quantite;
//     setTimeout(() => {
//       if (newCommande) {
//         if (newCommande.stock > quantite) {
//           resolve(newCommande);
//         } else {
//           rejected("Stock insuffisant");
//         }
//       } else {
//         rejected("Produit inexistant");
//       }
//     }, 1000);
//   });
// }

// function effectuerPaiement(montant) {
//   return new Promise((resolve, rejected) => {
//     setTimeout(() => {
//       if (montant >= newCommande.price * newQuantity) {
//         resolve("Paiement effectué");
//       } else {
//         rejected("Echec du paiement");
//       }
//     }, 3000);
//   });
// }

// function creerCommande(produit, quantite) {
//   let commande = {
//     id: produit.id,
//     produit: produit.name,
//     quantite: quantite,
//     montantTotal: newCommande.price * quantite,
//     statut: "pending",
//     date: new Date().toDateString(),
//   };
//   commandes.push(commande);
//   products.forEach((prod) => {
//     if (prod.id == commande.id) {
//       prod.stock = prod.stock - commande.quantite;
//     }
//   });
//   return commandes;
// }

// async function onlineShop() {
//   await verifiedProduct("Badge", 30)
//     .then((prod) => {
//       console.log(prod);
//     })
//     .catch((e) => console.error(e));
//   await effectuerPaiement(solde)
//     .then((msg) => console.log(msg))
//     .catch((msg) => console.log(msg));
//   console.log(creerCommande(newCommande, newQuantity));
//   console.log(products);
// }
// onlineShop();

/**
 * SELECTOR
 */
const productsContainer = document.getElementById("products");
const searchInput = document.getElementById("search");
const all = document.getElementById("all");
const beauty = document.getElementById("beauty");
const furniture = document.getElementById("furniture");
const grocerie = document.getElementById("grocerie");
const fragrance = document.getElementById("fragrance");

/**
 * ETAT GLOBAL
 */
let products = [];
let filteredProducts = [];
/**
 * RECUPERERATION DES PRODUCTS
 */
async function loadUsers() {
  try {
    const response = await fetch("https://dummyjson.com/products");
    const data = await response.json();
    products = data.products;
    displayProducts(products);
  } catch (error) {
    console.error("data unavailable");
  }
}
loadUsers();

/**
 * AFFICHAGE PRODUIT
 */

function displayProducts(list) {
  if (list.length == 0)
    return (productsContainer.innerHTML = "Aucun produit retrouvé");
  productsContainer.innerHTML = "";
  list.forEach((prod) => {
    const productContaint = document.createElement("div");
    productContaint.innerHTML = `<div class="flex h-[230px] w-[530px] justify-center bg-slate-500">
        <div class="p-3 w-1/2 bg-white content-center">
            <h3 class="text-center pb-3 text-2xl">${prod.title}</h3>
            <p class="p-1" >Prix: ${prod.price}$</p>
            <p class="p-1" >Garantie: ${prod.warrantyInformation}</p>
            <button data-id="${prod.id}" class="border-[1px] p-1 rounded-md border-orange-500 text-slate-500 text-sm mt-3">Acheter</button>
        </div>
        <div class="w-1/2">
            <img src="${prod.images[0]}" alt=""class="w-full object-cover h-full">
        </div>
    </div>`;
    productsContainer.appendChild(productContaint);
  });
}

/**
 * FILTRAGE DES PRODUITS
 */
function applyFilters(categorie) {
  const searchValue = searchInput.value.trim().toLowerCase();
  filteredProducts = products.filter((x) => {
    return (
      x.title.toLowerCase().includes(searchValue) &&
      x.category == categorie.toLowerCase()
    );
  });

  displayProducts(filteredProducts);
}

/**
 * EVENTS
 */
searchInput.addEventListener("input", () => {
  applyFilters();
});
all.addEventListener("click", (e) => {
  displayProducts(products);
});
beauty.addEventListener("click", (e) => {
  applyFilters("beauty");
  beauty.classList.replace("text-slate-500", "text-orange-500");
});
document.addEventListener("click", (e) => {
  if (e.target != beauty) {
    beauty.classList.replace("text-orange-500", "text-slate-500");
  }
});
furniture.addEventListener("click", () => {
  applyFilters("furniture");
  furniture.classList.replace("text-slate-500", "text-orange-500");
});
// document.addEventListener("click", (e) => {
//   if (e.target != furniture) {
//     beauty.classList.replace("text-orange-500", "text-slate-500");
//   }
// });
grocerie.addEventListener("click", () => {
  applyFilters("groceries");
  grocerie.classList.replace("text-slate-500", "text-orange-500");
});
// document.addEventListener("click", (e) => {
//   if (e.target != grocerie) {
//     beauty.classList.replace("text-orange-500", "text-slate-500");
//   }
// });
fragrance.addEventListener("click", () => {
  applyFilters("fragrances");
  fragrance.classList.replace("text-slate-500", "text-orange-500");
});
// document.addEventListener("click", (e) => {
//   if (e.target != fragrance) {
//     beauty.classList.replace("text-orange-500", "text-slate-500");
//   }
// });
