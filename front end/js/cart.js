// cart.js

document.addEventListener("DOMContentLoaded", loadCart);

function loadCart() {
  const cartItems = document.getElementById("cart-items");
  const grandTotalEl = document.getElementById("grand-total");

  // Ambil data dari penyimpanan browser
  let cart = JSON.parse(localStorage.getItem("miniCart")) || [];

  cartItems.innerHTML = "";
  let grandTotal = 0;

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<tr><td colspan="5" style="text-align:center; padding: 20px;">Keranjang masih kosong.</td></tr>';
    grandTotalEl.innerText = "Rp 0";
    return;
  }

  cart.forEach((item, index) => {
    const total = item.price * item.qty;
    grandTotal += total;

    const row = document.createElement("tr");
    row.innerHTML = `
            <td>${item.name}</td>
            <td>Rp ${item.price.toLocaleString()}</td>
            <td>${item.qty}</td>
            <td>Rp ${total.toLocaleString()}</td>
            <td>
                <button class="btn-danger" onclick="removeItem(${index})">Hapus</button>
            </td>
        `;
    cartItems.appendChild(row);
  });

  grandTotalEl.innerText = `Rp ${grandTotal.toLocaleString()}`;
}

function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("miniCart")) || [];
  cart.splice(index, 1); // Hapus item berdasarkan index
  localStorage.setItem("miniCart", JSON.stringify(cart));
  loadCart(); // Refresh tabel
}

async function checkout() {
  const cart = JSON.parse(localStorage.getItem("miniCart"));
  if (!cart || cart.length === 0) {
    alert("Keranjang kosong!");
    return;
  }

  // Ambil token (meskipun tidak digunakan di backend saat ini, ini adalah praktik yang baik)
  const token = localStorage.getItem("user_token");

  // --- Kirim ke Backend ---
  try {
    const response = await fetch("http://localhost:3000/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`, // Kirim token ke server
      },
      body: JSON.stringify(cart),
    });

    const data = await response.json();

    if (response.ok) {
      // Pesanan Berhasil
      alert(data.message);
      localStorage.removeItem("miniCart"); // Kosongkan keranjang
      window.location.href = "index.html";
    } else {
      // Pesanan Gagal (misalnya, stok tidak cukup)
      alert(`Gagal Checkout: ${data.message}`);
    }
  } catch (error) {
    console.error("Error Checkout:", error);
    alert("Gagal terhubung ke server checkout. Pastikan backend berjalan.");
  }
}
