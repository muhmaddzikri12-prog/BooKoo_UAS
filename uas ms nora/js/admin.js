// js/admin.js

function checkAdminAuth() {
  if (!sessionStorage.getItem("admin_active")) {
    window.location.href = "login.html";
  }
}

function renderAdminProducts() {
  const products = JSON.parse(localStorage.getItem("products")) || [];
  const tbody = document.getElementById("admin-product-body");
  let html = "";

  products.forEach((p, index) => {
    html += `
            <tr>
                <td>${index + 1}</td>
                <td><img src="${p.image}" width="50"></td>
                <td>${p.name}</td>
                <td>${formatRupiah(p.price)}</td>
                <td>
                    <button class="btn btn-primary" onclick="editProduct(${
                      p.id
                    })">Edit</button>
                    <button class="btn btn-danger" onclick="deleteProduct(${
                      p.id
                    })">Hapus</button>
                </td>
            </tr>
        `;
  });
  tbody.innerHTML = html;
}

function saveProduct(event) {
  event.preventDefault();
  const id = document.getElementById("p_id").value;
  const name = document.getElementById("p_name").value;
  const price = parseInt(document.getElementById("p_price").value);
  const desc = document.getElementById("p_desc").value;
  const image = document.getElementById("p_image").value;

  let products = JSON.parse(localStorage.getItem("products")) || [];

  if (id) {
    // Edit Mode
    const index = products.findIndex((p) => p.id == id);
    products[index] = { id: parseInt(id), name, price, desc, image };
  } else {
    // Add Mode
    const newId =
      products.length > 0 ? products[products.length - 1].id + 1 : 1;
    products.push({ id: newId, name, price, desc, image });
  }

  localStorage.setItem("products", JSON.stringify(products));
  document.getElementById("product-form").reset();
  document.getElementById("p_id").value = "";
  renderAdminProducts();
  alert("Produk berhasil disimpan!");
}

function editProduct(id) {
  const products = JSON.parse(localStorage.getItem("products"));
  const p = products.find((prod) => prod.id === id);

  document.getElementById("p_id").value = p.id;
  document.getElementById("p_name").value = p.name;
  document.getElementById("p_price").value = p.price;
  document.getElementById("p_desc").value = p.desc;
  document.getElementById("p_image").value = p.image;
}

function deleteProduct(id) {
  if (confirm("Yakin ingin menghapus produk ini?")) {
    let products = JSON.parse(localStorage.getItem("products"));
    products = products.filter((p) => p.id !== id);
    localStorage.setItem("products", JSON.stringify(products));
    renderAdminProducts();
  }
}

function adminLogout() {
  sessionStorage.removeItem("admin_active");
  window.location.href = "login.html";
}
