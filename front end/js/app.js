// app.js

// Konfigurasi
const USE_REAL_API = true; // Set ke TRUE untuk menggunakan server.js (http://localhost:3000)
const API_URL = "http://localhost:3000/api/products";

document.addEventListener("DOMContentLoaded", () => {
  loadProducts();
  updateCartCount(); // Update angka keranjang saat load
});

async function loadProducts() {
  const productList = document.getElementById("product-list");

  // Tampilkan status loading
  productList.innerHTML = '<p class="loading">Sedang mengambil data...</p>';

  try {
    let products = [];

    if (USE_REAL_API) {
      // Mengambil data dari Backend (server.js)
      const response = await fetch(API_URL);
      if (!response.ok)
        throw new Error("Server Error: Gagal mengambil data produk.");
      products = await response.json();
    } else {
      // SIMULASI (Kode ini tidak lagi terpakai karena USE_REAL_API=true)
      await new Promise((resolve) => setTimeout(resolve, 800));
      products = getDummyData();
    }

    // Render Data ke HTML
    productList.innerHTML = "";
    products.forEach((product) => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
    <div class="card-img">
        <div class="card-img-wrapper"> <img src="img/products/${
          product.image
        }" alt="${product.name}">
        </div>
    </div>
    
    <div class="card-content"> 
        <h3 class="card-title">${product.name}</h3>
        <span class="card-price">Rp ${product.price.toLocaleString(
          "id-ID"
        )}</span>
        <p class="card-stock">Stok: ${product.stock}</p> 
        <button class="btn-add" onclick="addToCart(${product.id}, '${
        product.name
      }', ${product.price})">
            + Keranjang
        </button>
    </div>
`;
      productList.appendChild(card);
    });
  } catch (error) {
    // Error Handling Visual
    productList.innerHTML = `
            <div style="text-align:center; color:red; grid-column: 1/-1;">
                <h3>Gagal memuat produk</h3>
                <p>Pastikan server backend (http://localhost:3000) aktif.</p>
                <small>${error.message}</small>
            </div>`;
    console.error("Error:", error);
  }
}

// --- FUNGSI KERANJANG (Sama seperti sebelumnya) ---

function addToCart(id, name, price) {
  let cart = JSON.parse(localStorage.getItem("miniCart")) || [];
  let existingItem = cart.find((item) => item.id === id);

  if (existingItem) {
    existingItem.qty++;
  } else {
    cart.push({ id: id, name: name, price: price, qty: 1 });
  }

  localStorage.setItem("miniCart", JSON.stringify(cart));
  updateCartCount();
  alert(`Berhasil menambahkan ${name} ke keranjang!`);
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("miniCart")) || [];
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);

  const badge = document.getElementById("cart-count");
  if (badge) badge.innerText = `(${totalQty})`;
}

// --- DATA DUMMY (Tidak Terpakai jika USE_REAL_API=true) ---
function getDummyData() {
  return [
    {
      id: 1,
      name: "Mouse Gaming RGB",
      price: 150000,
      stock: 50,
      image: "mouse.jpg",
    },
    // ... (data lainnya)
  ];
}
