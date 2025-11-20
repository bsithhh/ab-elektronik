// server.js - MODE SIMULASI DATA (TANPA DATABASE)

// ----------------------------------------------------
// 1. Setup Awal
// ----------------------------------------------------
const express = require("express");
const cors = require("cors");
const app = express();
const port = 3000;

// Middleware
app.use(express.json()); // Membaca body JSON dari request POST/PUT
app.use(cors()); // Mengizinkan frontend untuk mengakses API

// ----------------------------------------------------
// 2. DATA DUMMY (Database Simulasi)
// Data ini akan hilang setiap kali server di-restart!
// ----------------------------------------------------
let products = [
  {
    id: 1,
    name: "Mouse Gaming RGB",
    price: 150000,
    stock: 50,
    image: "mouse.jpg",
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    price: 450000,
    stock: 20,
    image: "keyboard.jpg",
  },
  {
    id: 3,
    name: 'Monitor 24" IPS',
    price: 1800000,
    stock: 10,
    image: "monitor.jpg",
  },
  {
    id: 4,
    name: "Headset Wireless",
    price: 350000,
    stock: 15,
    image: "headset.jpg",
  },
  { id: 5, name: "Webcam 1080p", price: 250000, stock: 8, image: "webcam.jpg" },
  { id: 6, name: "Mousepad", price: 75000, stock: 100, image: "mousepad.jpg" },
];

// ----------------------------------------------------
// 3. Endpoint API
// ----------------------------------------------------

// Endpoint POST /api/login (Memproses Login)
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  console.log("-------------------------------------");
  console.log(`🔑 Menerima permintaan login dari email: ${email}`);

  // SIMULASI: Cek email & password
  if (email === "user@contoh.com" && password === "123456") {
    const fakeToken = `AUTH-${Math.random().toString(36).substring(2, 15)}`;

    console.log("✅ Login Berhasil. Mengirim Token.");
    res.status(200).json({
      success: true,
      message: "Login berhasil",
      token: fakeToken,
      user: { name: "Pengguna Uji Coba", email: email },
    });
  } else {
    console.log("❌ Login Gagal: Kredensial tidak valid.");
    res.status(401).json({
      success: false,
      message: "Email atau password salah.",
    });
  }
  console.log("-------------------------------------");
});

// Endpoint GET /api/products (Mengambil data produk)
app.get("/api/products", (req, res) => {
  console.log("GET /api/products dipanggil. Mengirim daftar produk dummy...");
  // Simulasi delay ambil data
  setTimeout(() => {
    res.json(products);
  }, 800);
});

// Endpoint POST /api/orders (Memproses checkout & mengurangi stok)
app.post("/api/orders", (req, res) => {
  const orderData = req.body;

  if (!orderData || orderData.length === 0) {
    return res.status(400).json({ message: "Keranjang belanja kosong." });
  }

  try {
    // Logika Bisnis: Periksa dan kurangi stok dari array 'products'
    for (const item of orderData) {
      const productIndex = products.findIndex((p) => p.id === item.id);
      const product = products[productIndex];

      if (!product || product.stock < item.qty) {
        // Jangan lakukan pengurangan jika stok tidak cukup
        return res.status(400).json({
          message: `Stok untuk ${item.name} tidak mencukupi (Tersisa: ${
            product ? product.stock : 0
          }).`,
        });
      }

      // Kurangi stok di array
      products[productIndex].stock -= item.qty;
    }

    console.log("-------------------------------------");
    console.log("✅ Pesanan Berhasil Diproses! Stok Diperbarui dalam memori.");
    console.log("-------------------------------------");

    res.status(201).json({
      message:
        "Pesanan berhasil dibuat. Stok produk diupdate dalam memori (Non-permanen).",
      orderId: Math.floor(Math.random() * 100000),
    });
  } catch (error) {
    console.error("❌ Error saat memproses pesanan:", error);
    res
      .status(500)
      .json({ message: "Terjadi kesalahan server internal saat checkout." });
  }
});

// ----------------------------------------------------
// 4. Menjalankan Server
// ----------------------------------------------------
app.listen(port, () => {
  console.log(`MiniShop API berjalan di http://localhost:${port}`);
  console.log("Mode: SIMULASI DATA (Data tidak tersimpan permanen)");
});
