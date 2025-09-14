// ===================== watchlist and cart ========================= //
/* -------------------- POPUPS -------------------- */
let watchPopup = null;
let cartPopup = null;

function createPopups(){
  if (!watchPopup){
    watchPopup = document.createElement('div');
    watchPopup.className = 'popup';
    watchPopup.id = 'watchPopup';
    watchPopup.innerHTML = '<h3>Watchlist</h3><ul id="watchList"></ul>';
    document.body.appendChild(watchPopup);
  }
  if (!cartPopup){
    cartPopup = document.createElement('div');
    cartPopup.className = 'popup';
    cartPopup.id = 'cartPopup';
    cartPopup.innerHTML = '<h3>Cart</h3><ul id="cartList"></ul>';
    document.body.appendChild(cartPopup);
  }
}

function renderLists(){
  createPopups();
  const wl = document.getElementById('watchList');
  const cl = document.getElementById('cartList');
  wl.innerHTML = ''; cl.innerHTML = '';

  if (watchlist.size === 0) wl.innerHTML = '<li style="opacity:.8">No items in Watchlist</li>';
  if (cart.size === 0) cl.innerHTML = '<li style="opacity:.8">No items in Cart</li>';

  watchlist.forEach(id=>{
    const prod = products.find(p=>p.id === id);
    if (prod) wl.innerHTML += `<li>${prod.name} — <strong>${fmtPrice(prod.price)}</strong></li>`;
  });

  cart.forEach(id=>{
    const prod = products.find(p=>p.id === id);
    if (prod) cl.innerHTML += `<li>${prod.name} — <strong>${fmtPrice(prod.price)}</strong></li>`;
  });
}

function togglePopup(popup){
  if(!popup) return;
  popup.style.display = (popup.style.display === 'block') ? 'none' : 'block';
}

if (watchIcon) {
  watchIcon.addEventListener('click', (e) => {
    e.preventDefault();
    renderLists();
    togglePopup(watchPopup);
    if(cartPopup) cartPopup.style.display = 'none';
  });
}
if (cartIcon) {
  cartIcon.addEventListener('click', (e) => {
    e.preventDefault();
    renderLists();
    togglePopup(cartPopup);
    if(watchPopup) watchPopup.style.display = 'none';
  });
}

// Close popups if clicked outside
document.addEventListener('click', (e) => {
  if (watchPopup && !watchPopup.contains(e.target) && watchIcon && !watchIcon.contains(e.target)) watchPopup.style.display = 'none';
  if (cartPopup && !cartPopup.contains(e.target) && cartIcon && !cartIcon.contains(e.target)) cartPopup.style.display = 'none';
});


/* ============================= watchlist & cart ======================= */
document.addEventListener("DOMContentLoaded", () => {

  const watchlist = new Set();
  const cart = new Set();

  const grid = document.getElementById("productsGrid");
  const watchIcon = document.getElementById("watchIcon");
  const cartIcon = document.getElementById("cartIcon");
  const watchCount = document.getElementById("watchCount");
  const cartCount = document.getElementById("cartCount");

  /* update counts */
  function updateCounts() {
    watchCount.textContent = watchlist.size;
    cartCount.textContent = cart.size;
  }

  /* create popups */
  const watchPopup = document.createElement("div");
  watchPopup.className = "popup";
  watchPopup.id = "watchPopup";
  watchPopup.innerHTML = "<h3>Watchlist</h3><ul id='watchList'></ul>";
  document.body.appendChild(watchPopup);

  const cartPopup = document.createElement("div");
  cartPopup.className = "popup";
  cartPopup.id = "cartPopup";
  cartPopup.innerHTML = "<h3>Cart</h3><ul id='cartList'></ul>";
  document.body.appendChild(cartPopup);

  /* render popup lists */
  function renderLists() {
    const wl = document.getElementById("watchList");
    const cl = document.getElementById("cartList");
    wl.innerHTML = "";
    cl.innerHTML = "";

    if (watchlist.size === 0) {
      wl.innerHTML = "<li>No items in Watchlist</li>";
    } else {
      watchlist.forEach(id => {
        const item = document.querySelector(`[data-id="${id}"] h3`).textContent;
        wl.innerHTML += `<li>${item}</li>`;
      });
    }

    if (cart.size === 0) {
      cl.innerHTML = "<li>No items in Cart</li>";
    } else {
      cart.forEach(id => {
        const item = document.querySelector(`[data-id="${id}"] h3`).textContent;
        cl.innerHTML += `<li>${item}</li>`;
      });
    }
  }

  /* toggle popups */
  function togglePopup(popup) {
    popup.style.display = popup.style.display === "block" ? "none" : "block";
  }

  watchIcon.addEventListener("click", e => {
    e.preventDefault();
    renderLists();
    togglePopup(watchPopup);
    cartPopup.style.display = "none";
  });

  cartIcon.addEventListener("click", e => {
    e.preventDefault();
    renderLists();
    togglePopup(cartPopup);
    watchPopup.style.display = "none";
  });

  /* click buttons in product cards */
grid.addEventListener("click", e => {
  // Heart button
  if (e.target.closest(".heart")) {
    const card = e.target.closest(".dresses-product-card");
    const id = card.dataset.id;
    const btn = card.querySelector(".heart i");

    if (watchlist.has(id)) {
      watchlist.delete(id);
      btn.className = "fa-regular fa-heart"; // outline again
    } else {
      watchlist.add(id);
      btn.className = "fa-solid fa-heart";   // filled when added
    }
    updateCounts();
  }

  // Cart button
  if (e.target.closest(".cart")) {
    const card = e.target.closest(".dresses-product-card");
    const id = card.dataset.id;
    const btn = card.querySelector(".cart");

    if (cart.has(id)) {
      cart.delete(id);
      btn.style.background = "rgba(255,215,0,0.1)"; // reset background
    } else {
      cart.add(id);
      btn.style.background = "#FFD700";            // highlight when added
    }
    updateCounts();
  }
});

  /* close popups when clicking outside */
  document.addEventListener("click", e => {
    if (!watchPopup.contains(e.target) && !watchIcon.contains(e.target)) {
      watchPopup.style.display = "none";
    }
    if (!cartPopup.contains(e.target) && !cartIcon.contains(e.target)) {
      cartPopup.style.display = "none";
    }
  });

});
