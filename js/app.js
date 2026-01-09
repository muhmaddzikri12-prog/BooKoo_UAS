// js/app.js

// 1. Cek Login & Update Badge Keranjang
function checkAuth() {
  // Jika tidak ada data user login dan bukan di halaman login (index.html), tendang keluar
  if (
    !localStorage.getItem("user_active") &&
    !window.location.href.includes("index.html")
  ) {
    window.location.href = "index.html";
  }
  // Panggil fungsi update angka keranjang setiap kali halaman dibuka
  updateCartCount();
}

// 2. Fungsi Menghitung Jumlah Barang di Keranjang (Fitur Baru)
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  // Hitung total item (misal: beli 2 buku A + 1 buku B = 3 item)
  const count = cart.reduce((acc, item) => acc + item.qty, 0);

  const badge = document.getElementById("nav-cart-count");
  // Hanya jalankan jika elemen badge ditemukan di HTML
  if (badge) {
    badge.innerText = count;
    // Jika 0, sembunyikan badgenya. Jika ada, tampilkan.
    badge.style.display = count > 0 ? "flex" : "none";
  }
}

// 3. Render Produk (Dengan Fitur Search)
// js/app.js - Update Fungsi renderProducts

function renderProducts(containerId, limit = null, keyword = "") {
  let products = JSON.parse(localStorage.getItem("products")) || [];
  const container = document.getElementById(containerId);

  if (!container) return;

  // Filter Pencarian
  if (keyword) {
    products = products.filter((p) =>
      p.name.toLowerCase().includes(keyword.toLowerCase())
    );
  }

  // Limit jumlah (untuk Home)
  const data = limit ? products.slice(0, limit) : products;

  let html = "";

  if (data.length === 0) {
    container.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #666;">Buku "<b>${keyword}</b>" tidak ditemukan.</p>`;
    return;
  }

  data.forEach((p) => {
    // PERUBAHAN ADA DI SINI:
    // Kita membungkus Gambar dan Judul dengan tag <a> yang mengarah ke detail.html?id=...
    html += `
            <div class="product-card">
                <a href="detail.html?id=${
                  p.id
                }" style="text-decoration:none; color:inherit;">
                    <img src="${p.image}" class="product-img" alt="${p.name}">
                    <div class="product-info">
                        <h3>${p.name}</h3>
                </a>
                        <p>${p.desc.substring(0, 50)}...</p>
                        <div class="price">${formatRupiah(p.price)}</div>
                        
                        <div style="display: flex; gap: 5px; margin-top: 10px;">
                            <a href="detail.html?id=${
                              p.id
                            }" class="btn" style="background:#eee; color:#333; flex:1; text-align:center;">Detail</a>
                            
                            <button class="btn btn-primary" style="flex:1" onclick="addToCart(${
                              p.id
                            })">
                                <i class="fas fa-cart-plus"></i>
                            </button>
                        </div>
                    </div>
            </div>
        `;
  });

  container.innerHTML = html;
}

// 4. Tambah ke Keranjang
function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const products = JSON.parse(localStorage.getItem("products"));
  const product = products.find((p) => p.id === id);

  const existingItem = cart.find((item) => item.id === id);
  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  // Update angka di navbar secara real-time
  updateCartCount();

  alert("Buku berhasil masuk keranjang!");
}

// 5. Render Halaman Keranjang
// js/app.js - TIMPA FUNGSI LAMA DENGAN INI

// Fungsi Render Keranjang Versi Modern (Card Layout)
function renderCartModern() {
  // Pastikan kita berada di halaman cart sebelum menjalankan logic DOM
  const listContainer = document.getElementById("cart-list-container");
  const emptyState = document.getElementById("empty-state");
  const cartContent = document.getElementById("cart-content");

  if (!listContainer) return; // Stop jika bukan di halaman cart

  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  // 1. Cek Kosong
  if (cart.length === 0) {
    emptyState.style.display = "block";
    cartContent.style.display = "none";
    updateCartCount();
    return;
  } else {
    emptyState.style.display = "none";
    cartContent.style.display = "flex";
  }

  // 2. Render List
  let html = "";
  let total = 0;
  let totalQty = 0;

  cart.forEach((item, index) => {
    total += item.price * item.qty;
    totalQty += item.qty;

    html += `
            <div class="cart-item-card">
                <div class="cart-img-wrapper">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                
                <div class="cart-info">
                    <h4>${item.name}</h4>
                    <div class="item-price">${formatRupiah(item.price)}</div>
                </div>

                <div class="cart-actions">
                    <div class="qty-control">
                        <button onclick="updateCartQty(${index}, -1)">-</button>
                        <span>${item.qty}</span>
                        <button onclick="updateCartQty(${index}, 1)">+</button>
                    </div>

                    <button class="btn-trash" onclick="deleteCartItem(${index})" title="Hapus">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            </div>
        `;
  });

  listContainer.innerHTML = html;

  // 3. Update Ringkasan di Sidebar
  document.getElementById("cart-subtotal").innerText = formatRupiah(total);
  document.getElementById("cart-total-final").innerText = formatRupiah(total);
  document.getElementById("cart-total-items").innerText = totalQty;

  updateCartCount(); // Update badge di navbar
}

// Fungsi Update Jumlah (Pengganti updateQty lama)
function updateCartQty(index, change) {
  let cart = JSON.parse(localStorage.getItem("cart"));

  cart[index].qty += change;

  // Jika user menekan (-) saat jumlah 1, tidak dihapus tapi tetap 1
  // User harus klik tombol sampah untuk menghapus
  if (cart[index].qty < 1) cart[index].qty = 1;

  localStorage.setItem("cart", JSON.stringify(cart));
  renderCartModern(); // Render ulang tampilan
}

// Fungsi Hapus Item (Pengganti removeFromCart lama)
function deleteCartItem(index) {
  // Tidak perlu confirm agar UX lebih cepat (atau bisa pakai confirm jika mau aman)
  let cart = JSON.parse(localStorage.getItem("cart"));
  cart.splice(index, 1);

  localStorage.setItem("cart", JSON.stringify(cart));
  renderCartModern();
}

// --- PENTING ---
// Jangan lupa update fungsi checkAuth() di file ini
// agar memanggil renderCartModern() jika di halaman cart.
// Lihat di bawah:

/* CARI FUNGSI checkAuth() YANG SUDAH ADA, DAN UPDATE JADI SEPERTI INI:
   Atau biarkan saja checkAuth lama, karena di cart.html kita sudah 
   memanggil renderCartModern() via event listener.
*/

// 6. Update Jumlah (Qty) di Keranjang
function updateQty(index, change) {
  let cart = JSON.parse(localStorage.getItem("cart"));
  cart[index].qty += change;
  if (cart[index].qty < 1) cart[index].qty = 1;
  localStorage.setItem("cart", JSON.stringify(cart));

  renderCart(); // Refresh tabel
  updateCartCount(); // Refresh badge navbar
}

// 7. Hapus Item dari Keranjang
function removeFromCart(index) {
  if (confirm("Hapus buku ini dari keranjang?")) {
    let cart = JSON.parse(localStorage.getItem("cart"));
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));

    renderCart(); // Refresh tabel
    updateCartCount(); // Refresh badge navbar
  }
}

// 8. Logout
function logout() {
  if (confirm("Yakin ingin keluar?")) {
    localStorage.removeItem("user_active");
    window.location.href = "index.html";
  }
}
// js/app.js - Tambahkan di paling bawah

// Fungsi Toggle Menu Mobile
function toggleMenu() {
  const nav = document.getElementById("navLinks");
  nav.classList.toggle("active");
}

// js/app.js (Paling Bawah)

// Highlight Menu Aktif
const currentPage = window.location.pathname.split("/").pop() || "index.html";
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach((link) => {
  // Hapus style manual sebelumnya, gunakan class CSS baru
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active-link"); // Tambahkan class untuk memicu garis bawah
  }
});
