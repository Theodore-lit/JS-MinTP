let desserts = [
  {
    id: 1,
    image: {
      thumbnail:
        "JS/product-list-with-cart-main/assets/images/image-waffle-thumbnail.jpg",
      mobile:
        "JS/product-list-with-cart-main/assets/images/image-waffle-mobile.jpg",
      tablet:
        "JS/product-list-with-cart-main/assets/images/image-waffle-tablet.jpg",
      desktop:
        "JS/product-list-with-cart-main/assets/images/image-waffle-desktop.jpg",
    },
    name: "Waffle with Berries",
    category: "Waffle",
    price: 6.5,
  },
  {
    id: 2,
    image: {
      thumbnail:
        "JS/product-list-with-cart-main/assets/images/image-creme-brulee-thumbnail.jpg",
      mobile:
        "JS/product-list-with-cart-main/assets/images/image-creme-brulee-mobile.jpg",
      tablet:
        "JS/product-list-with-cart-main/assets/images/image-creme-brulee-tablet.jpg",
      desktop:
        "JS/product-list-with-cart-main/assets/images/image-creme-brulee-desktop.jpg",
    },
    name: "Vanilla Bean Crème Brûlée",
    category: "Crème Brûlée",
    price: 7.0,
  },
  {
    id: 3,
    image: {
      thumbnail:
        "JS/product-list-with-cart-main/assets/images/image-macaron-thumbnail.jpg",
      mobile:
        "JS/product-list-with-cart-main/assets/images/image-macaron-mobile.jpg",
      tablet:
        "JS/product-list-with-cart-main/assets/images/image-macaron-tablet.jpg",
      desktop:
        "JS/product-list-with-cart-main/assets/images/image-macaron-desktop.jpg",
    },
    name: "Macaron Mix of Five",
    category: "Macaron",
    price: 8.0,
  },
  {
    id: 4,
    image: {
      thumbnail:
        "JS/product-list-with-cart-main/assets/images/image-tiramisu-thumbnail.jpg",
      mobile:
        "JS/product-list-with-cart-main/assets/images/image-tiramisu-mobile.jpg",
      tablet:
        "JS/product-list-with-cart-main/assets/images/image-tiramisu-tablet.jpg",
      desktop:
        "JS/product-list-with-cart-main/assets/images/image-tiramisu-desktop.jpg",
    },
    name: "Classic Tiramisu",
    category: "Tiramisu",
    price: 5.5,
  },
  {
    id: 5,
    image: {
      thumbnail:
        "JS/product-list-with-cart-main/assets/images/image-baklava-thumbnail.jpg",
      mobile:
        "JS/product-list-with-cart-main/assets/images/image-baklava-mobile.jpg",
      tablet:
        "JS/product-list-with-cart-main/assets/images/image-baklava-tablet.jpg",
      desktop:
        "JS/product-list-with-cart-main/assets/images/image-baklava-desktop.jpg",
    },
    name: "Pistachio Baklava",
    category: "Baklava",
    price: 4.0,
  },
  {
    id: 6,
    image: {
      thumbnail:
        "JS/product-list-with-cart-main/assets/images/image-meringue-thumbnail.jpg",
      mobile:
        "JS/product-list-with-cart-main/assets/images/image-meringue-mobile.jpg",
      tablet:
        "JS/product-list-with-cart-main/assets/images/image-meringue-tablet.jpg",
      desktop:
        "JS/product-list-with-cart-main/assets/images/image-meringue-desktop.jpg",
    },
    name: "Lemon Meringue Pie",
    category: "Pie",
    price: 5.0,
  },
  {
    id: 7,
    image: {
      thumbnail:
        "JS/product-list-with-cart-main/assets/images/image-cake-thumbnail.jpg",
      mobile:
        "JS/product-list-with-cart-main/assets/images/image-cake-mobile.jpg",
      tablet:
        "JS/product-list-with-cart-main/assets/images/image-cake-tablet.jpg",
      desktop:
        "JS/product-list-with-cart-main/assets/images/image-cake-desktop.jpg",
    },
    name: "Red Velvet Cake",
    category: "Cake",
    price: 4.5,
  },
  {
    id: 8,
    image: {
      thumbnail:
        "JS/product-list-with-cart-main/assets/images/image-brownie-thumbnail.jpg",
      mobile:
        "JS/product-list-with-cart-main/assets/images/image-brownie-mobile.jpg",
      tablet:
        "JS/product-list-with-cart-main/assets/images/image-brownie-tablet.jpg",
      desktop:
        "JS/product-list-with-cart-main/assets/images/image-brownie-desktop.jpg",
    },
    name: "Salted Caramel Brownie",
    category: "Brownie",
    price: 4.5,
  },
  {
    id: 9,
    image: {
      thumbnail:
        "JS/product-list-with-cart-main/assets/images/image-panna-cotta-thumbnail.jpg",
      mobile:
        "JS/product-list-with-cart-main/assets/images/image-panna-cotta-mobile.jpg",
      tablet:
        "JS/product-list-with-cart-main/assets/images/image-panna-cotta-tablet.jpg",
      desktop:
        "JS/product-list-with-cart-main/assets/images/image-panna-cotta-desktop.jpg",
    },
    name: "Vanilla Panna Cotta",
    category: "Panna Cotta",
    price: 6.5,
  },
];

// 1/ SELECTION DU DOM
const filterByCategory = document.querySelector(".filterByCategory");
const dessertsContainer = document.querySelector("#desserts");
const cartCounter = document.querySelector(".cartCounter");
const orderContainer = document.querySelector(".orderContainer");
const search = document.querySelector(".search");
const yourCart = document.querySelector(".yourCart");
const modalContainer = document.querySelector(".modalContainer");
const body = document.querySelector("body");
const nav = document.querySelector("nav");
const header = document.querySelector("header");
const categoryContainer = document.querySelector(".categoryContainer");
const width = window.innerWidth;
const notificationContainer = document.createElement("div");

// Etat global
let filtered = [];
let fiterElement = new Set();
let orders = new Set();

function loaderDessert() {
  displayDessert(desserts);
  filterByNameAndCategory(filterByCategory);
}
loaderDessert();

function notification(text) {
  notificationContainer.textContent = "";
  notificationContainer.classList.add("notification");
  notificationContainer.innerHTML = `
  <p>${text}</p> <button class="yes">Oui</button> <button class="no">Non</button>
  `;
  body.appendChild(notificationContainer);
}
function notificationRmove() {
  notificationContainer.classList.remove("notification");
  notificationContainer.innerHTML = "";
  // body.ch(notificationContainer);
}

// Affichage
function displayDessert(list) {
  dessertsContainer.innerHTML = "";
  list.forEach((des) => {
    fiterElement.add(des.category);
    let dessert = document.createElement("div");
    dessert.classList.add("dessert");
    dessert.innerHTML = `
    <div class="dessert">
                    <div class="imgContainer">
                        <img src=${des.image.mobile} style="border-radius: 6px;" alt="">
                        <button data-id = ${des.id}  class="addButton">
                            <svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" fill="none"
                                viewBox="0 0 21 20">
                                <g fill="#C73B0F" clip-path="url(#a)">
                                    <path
                                        d="M6.583 18.75a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5ZM15.334 18.75a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5ZM3.446 1.752a.625.625 0 0 0-.613-.502h-2.5V2.5h1.988l2.4 11.998a.625.625 0 0 0 .612.502h11.25v-1.25H5.847l-.5-2.5h11.238a.625.625 0 0 0 .61-.49l1.417-6.385h-1.28L16.083 10H5.096l-1.65-8.248Z" />
                                    <path d="M11.584 3.75v-2.5h-1.25v2.5h-2.5V5h2.5v2.5h1.25V5h2.5V3.75h-2.5Z" />
                                </g>
                                <defs>
                                    <clipPath id="a">
                                        <path fill="#fff" d="M.333 0h20v20h-20z" />
                                    </clipPath>
                                </defs>
                            </svg> <span>Add to Cart</span></button>
                    </div>
                    <div class="dessertInfo">
                        <p class="dessertCategory">${des.category}</p>
                        <h3 class="dessertName">${des.name}</h3>
                        <p class="dessertPrice">$${des.price}</p>
                    </div>
                </div>
    `;

    dessertsContainer.appendChild(dessert);
  });
  let button = document.querySelectorAll(".addButton");
  button.forEach((btn) => {
    addToCart(btn);
    desserts.forEach((d) => {
      if (orders.has(d)) {
        const des = [...orders].find((de) => d.id == de.id);
        if (d.id == btn.dataset.id) {
          changeButton(btn, des.quantite);
        }
      }
    });
  });
}

/*********** Filtrage *****************************/
function filterContainer(container) {
  container.addEventListener("click", (e) => {
    if (e.target.classList.contains("category")) {
      let category = e.target.id;
      if (category == "allCategories") {
        filtered = desserts;
      } else if (category != "allCategories") {
        filtered = desserts.filter((x) => {
          return x.category == category;
        });
      }
      displayDessert(filtered);
    }
  });
}

function filterElement(container) {
  let element = [...fiterElement].sort();
  element.forEach((elem) => {
    let p = document.createElement("p");
    p.className = "category";
    p.id = elem;
    p.textContent = elem;
    container.appendChild(p);
  });
}

function filterByNameAndCategory(container) {
  filterElement(container);
  // Evènement
  filterContainer(container);
}
search.addEventListener("input", (e) => {
  let searchValue = search.value.trim();
  filtered = desserts.filter((x) => {
    return x.name.toLowerCase().includes(searchValue.toLowerCase());
  });
  displayDessert(filtered);
});

// Evènement d'achat

function changeButton(btn, quantity) {
  let container = btn.parentElement;
  container.style.border = "2px solid var(--Red)";
  btn.textContent = "";
  btn.classList.add("changeButton");
  btn.innerHTML = `<span class="decrement"><svg xmlns="http://www.w3.org/2000/svg" style="padding-top: 5px;" width="10" height="18" fill="none" viewBox="0 0 10 2"><path fill="#fff" d="M0 .375h10v1.25H0V.375Z"/></svg></span> <span class="quantity">${quantity}</span>
<span class="increment"><svg xmlns="http://www.w3.org/2000/svg" style="padding-top: 4px;" width="10" height="12" fill="none" viewBox="0 0 10 10"><path fill="#fff" d="M10 4.375H5.625V0h-1.25v4.375H0v1.25h4.375V10h1.25V5.625H10v-1.25Z"/></svg></span>`;
}

function addToCart(btn) {
  btn.addEventListener("click", () => {
    const id = Number(btn.dataset.id);
    const des = desserts.find((d) => d.id === id);
    if (!des.quantite || des.quantite == 1) {
      des.quantite = 1;
      orders.add(des);
      changeButton(btn, des.quantite);
      displayTocart([...orders]);
    }
  });

  btn.addEventListener("click", (e) => {
    if (e.target.classList.contains("increment")) {
      const id = Number(btn.dataset.id);
      const des = desserts.find((d) => d.id === id);

      des.quantite++;
      btn.querySelector(".quantity").textContent = des.quantite;
      displayTocart([...orders]);
    }

    if (e.target.classList.contains("decrement")) {
      const id = Number(btn.dataset.id);
      const des = desserts.find((d) => d.id === id);

      des.quantite--;

      if (des.quantite <= 0) {
        cartCounter.textContent = 0;
        orders.delete(des);
        resetButton(btn, 0);
      } else {
        btn.querySelector(".quantity").textContent = des.quantite;
      }

      displayTocart([...orders]);
    }
  });
}

function displayTocart(ordersTab) {
  // if (ordersTab.length > 0) {
  let totalPrice = 0;
  let numberCart = 0;
  orderContainer.innerHTML = "";

  ordersTab.forEach((x) => {
    totalPrice += x.price * x.quantite;
    numberCart += x.quantite;
    cartCounter.textContent = numberCart;
    let added = document.createElement("div");
    added.className = "added";
    added.innerHTML = `
      <h4>${x.name}</h4>
      <p><span class="qt">${x.quantite}<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="none" viewBox="0 0 10 10"><path fill="#CAAFA7" d="M8.375 9.375 5 6 1.625 9.375l-1-1L4 5 .625 1.625l1-1L5 4 8.375.625l1 1L6 5l3.375 3.375-1 1Z"/></svg></span> <span class="pr">@${x.price.toFixed(2)}</span> <span class="desTotal">$${x.price * x.quantite}</span></p>
      <span data-id = ${x.id} class="remove">
      <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="none" viewBox="0 0 10 10"><path fill="#CAAFA7" d="M8.375 9.375 5 6 1.625 9.375l-1-1L4 5 .625 1.625l1-1L5 4 8.375.625l1 1L6 5l3.375 3.375-1 1Z"/></svg></span>
      `;
    orderContainer.prepend(added);
  });

  let order = document.createElement("div");
  order.innerHTML = `
  <div class="allTotal">
      <p>Order Total</p>
      <p class="totalPrice">$${totalPrice.toFixed(2)}</p> 
  </div>
  <div class="delivery">
      <svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" fill="none" viewBox="0 0 21 20"><path fill="#1EA575" d="M8 18.75H6.125V17.5H8V9.729L5.803 8.41l.644-1.072 2.196 1.318a1.256 1.256 0 0 1 .607 1.072V17.5A1.25 1.25 0 0 1 8 18.75Z"/><path fill="#1EA575" d="M14.25 18.75h-1.875a1.25 1.25 0 0 1-1.25-1.25v-6.875h3.75a2.498 2.498 0 0 0 2.488-2.747 2.594 2.594 0 0 0-2.622-2.253h-.99l-.11-.487C13.283 3.56 11.769 2.5 9.875 2.5a3.762 3.762 0 0 0-3.4 2.179l-.194.417-.54-.072A1.876 1.876 0 0 0 5.5 5a2.5 2.5 0 1 0 0 5v1.25a3.75 3.75 0 0 1 0-7.5h.05a5.019 5.019 0 0 1 4.325-2.5c2.3 0 4.182 1.236 4.845 3.125h.02a3.852 3.852 0 0 1 3.868 3.384 3.75 3.75 0 0 1-3.733 4.116h-2.5V17.5h1.875v1.25Z"/></svg> This is a carbon-neutral delivery
  </div>
  <button class="toConfirm"> Confirm Order</button>
  `;
  if (ordersTab.length > 0) {
    orderContainer.append(order);
  } else {
    cartCounter.textContent = numberCart;
    orderContainer.innerHTML = `
    <img src="JS/product-list-with-cart-main/assets/images/illustration-empty-cart.svg"
                        style="margin-left: 50px;" alt="illustration-empty-cart">
                    <p>Your added items will appear here</p>
    `;
  }
}

// Suppression

yourCart.addEventListener("click", (ev) => {
  if (ev.target.classList.contains("remove")) {
    let elem = ev.target;
    removeToCart(elem);
    displayTocart([...orders]);
  }

  if (ev.target.classList.contains("toConfirm")) {
    notification("Êtes-vous sûre de confirmer la commande ?");
    document.addEventListener("click", (event) => {
      if (event.target.classList.contains("yes")) {
        toConfirm([...orders]);
        notificationRmove();
      } else if (event.target.classList.contains("no")) {
        notificationRmove();
      }
    });
  }
});

function resetButton(btn, quantity) {
  if (quantity <= 0) {
    quantity = 0;
    let container = btn.parentElement;
    container.style.border = "none";
    btn.innerHTML = "";
    btn.classList.remove("changeButton");
    btn.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" fill="none" viewBox="0 0 21 20"><g fill="#C73B0F" clip-path="url(#a)"><path d="M6.583 18.75a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5ZM15.334 18.75a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5ZM3.446 1.752a.625.625 0 0 0-.613-.502h-2.5V2.5h1.988l2.4 11.998a.625.625 0 0 0 .612.502h11.25v-1.25H5.847l-.5-2.5h11.238a.625.625 0 0 0 .61-.49l1.417-6.385h-1.28L16.083 10H5.096l-1.65-8.248Z"/><path d="M11.584 3.75v-2.5h-1.25v2.5h-2.5V5h2.5v2.5h1.25V5h2.5V3.75h-2.5Z"/></g><defs><clipPath id="a"><path fill="#fff" d="M.333 0h20v20h-20z"/></clipPath></defs></svg> <span>Add to Cart</span>
  `;
  }
  // removeToCart();
}

function removeToCart(elm) {
  const id = Number(elm.dataset.id);
  const des = desserts.find((d) => d.id === id);
  orders.delete(des);
  displayTocart([...orders]);
  displayDessert(desserts);
}

// CONFIRMATION
function toConfirm(orders) {
  let modal = document.createElement("div");
  modal.classList.add("modal");
  let modalContainer = document.createElement("div");
  modalContainer.classList.add("modalContainer");
  let header = document.createElement("div");
  header.classList.add("header");
  header.innerHTML = `

  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M21 32.121L13.5 24.6195L15.6195 22.5L21 27.879L32.3775 16.5L34.5 18.6225L21 32.121Z" fill="#1EA575"/>
<path d="M24 3C19.8466 3 15.7865 4.23163 12.333 6.53914C8.8796 8.84665 6.18798 12.1264 4.59854 15.9636C3.0091 19.8009 2.59323 24.0233 3.40352 28.0969C4.21381 32.1705 6.21386 35.9123 9.15077 38.8492C12.0877 41.7861 15.8295 43.7862 19.9031 44.5965C23.9767 45.4068 28.1991 44.9909 32.0364 43.4015C35.8736 41.812 39.1534 39.1204 41.4609 35.667C43.7684 32.2135 45 28.1534 45 24C45 18.4305 42.7875 13.089 38.8493 9.15076C34.911 5.21249 29.5696 3 24 3ZM24 42C20.4399 42 16.9598 40.9443 13.9997 38.9665C11.0397 36.9886 8.73256 34.1774 7.37018 30.8883C6.0078 27.5992 5.65134 23.98 6.34587 20.4884C7.04041 16.9967 8.75474 13.7894 11.2721 11.2721C13.7894 8.75473 16.9967 7.0404 20.4884 6.34587C23.98 5.65133 27.5992 6.00779 30.8883 7.37017C34.1774 8.73255 36.9886 11.0397 38.9665 13.9997C40.9443 16.9598 42 20.4399 42 24C42 28.7739 40.1036 33.3523 36.7279 36.7279C33.3523 40.1036 28.7739 42 24 42Z" fill="#1EA575"/>
</svg>


  <div>
      <h2>Order Confirmed</h2>
      <p>We hope you enjoy your food!</p>
  </div>
  `;

  let totalPrice = 0;
  modalContainer.prepend(header);

  orders.forEach((x) => {
    totalPrice += x.price * x.quantite;
    let added = document.createElement("div");
    added.className = "addedConfirm";
    added.innerHTML = `<img src="${x.image.thumbnail}" width="15%" height="100%" alt=""> <div><h4>${x.name}</h4>
    <p><span class="qt">${x.quantite}x</span> <span class="pr">@${x.price.toFixed(2)}</span> </p>
    <span class="desTotalConfirm">$${x.price * x.quantite}</span></div>
    `;
    modalContainer.appendChild(added);
  });

  let allTotalAndButton = document.createElement("div");
  allTotalAndButton.innerHTML = `
        <div class="allTotal">
            <p>Order Total</p>
            <p class="totalPrice">$${totalPrice}</p>
        </div>
        <button class="newOrder"> Start New Order</button>
  `;
  modalContainer.appendChild(allTotalAndButton);

  modalContainer.style.display = "block";
  modal.style.display = "block";
  body.append(modal);
  body.style.overflow = "hidden";
  // body.style.backgroundColor ="gray";
  body.style.padding = 0;
  modal.appendChild(modalContainer);
  modal.addEventListener("click", (ev) => {
    location.reload();
    // if (ev.target.classList.contains("newOrder")) {
    // } else {
    //   modal.textContent = "";
    //   modal.style.display = "none";
    //   body.style.overflow = "auto";
    // }
  });
}

function navResponsive() {
  if (width < 768) {
    categoryContainer.textContent = "";
    let humberger = document.createElement("span");
    humberger.classList.add("humberger");
    humberger.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 160C96 142.3 110.3 128 128 128L512 128C529.7 128 544 142.3 544 160C544 177.7 529.7 192 512 192L128 192C110.3 192 96 177.7 96 160zM96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320zM544 480C544 497.7 529.7 512 512 512L128 512C110.3 512 96 497.7 96 480C96 462.3 110.3 448 128 448L512 448C529.7 448 544 462.3 544 480z"/></svg>
    `;
    nav.appendChild(humberger);
  }
}
nav.addEventListener("click", (event) => {
  if (event.target.classList.contains("humberger")) {
    event.target.classList.replace("humberger", "close");
    event.target.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z"/></svg>
    `;
    categoryContainer.textContent = "";
    document.querySelector(".searchMobile").style.display = "block";
    let all = document.createElement("p");
    all.className = "category";
    all.id = "allCategories";
    all.textContent = "All";
    categoryContainer.prepend(all);
    // FILTRAGE
    filterElement(categoryContainer);
    filterContainer(header);
  }
  nav.addEventListener("click", (event) => {
    if (event.target.classList.contains("close")) {
      event.target.classList.replace("close", "humberger");
      event.target.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 160C96 142.3 110.3 128 128 128L512 128C529.7 128 544 142.3 544 160C544 177.7 529.7 192 512 192L128 192C110.3 192 96 177.7 96 160zM96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320zM544 480C544 497.7 529.7 512 512 512L128 512C110.3 512 96 497.7 96 480C96 462.3 110.3 448 128 448L512 448C529.7 448 544 462.3 544 480z"/></svg>`;
      document.querySelector(".searchMobile").style.display = "none";
      categoryContainer.textContent = "";
    }
  });
});

// nav.addEventListener("click", (event) => {
//   if (event.target.classList.contains("close")) {
//     event.target.classList.replace("close", "humberger")
//       categoryContainer.textContent = "";
//   }
// });

window.addEventListener("load", navResponsive);
window.addEventListener("resize", navResponsive);
