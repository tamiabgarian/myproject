let products = [
  { name: "iPhone 14", price: 900, category: "Phone", img: "/images/iphone14.jpg" },
  { name: "iPhone 17", price: 1000, category: "Phone", img: "image/iphone17.jpg" },
  { name: "Samsung Galaxy S23", price: 850, category: "Phone", img: "images/samsung-s23.jpg" },
  { name: "MacBook Air", price: 1200, category: "Laptop", img: "images/macbook-air.jpg" },
  { name: "Dell XPS 13", price: 1100, category: "Laptop", img: "images/dell-xps13.jpg" },
  { name: "Sony Headphones", price: 200, category: "Audio", img: "images/sony-headphones.jpg" },
  { name: "AirPods Pro", price: 250, category: "Audio", img: "images/airpods-pro.jpg" },
  { name: "Apple Watch", price: 400, category: "Wearable", img: "images/apple-watch.jpg" },
  { name: "Samsung Watch", price: 350, category: "Wearable", img: "images/samsung-watch.jpg" },
  { name: "Gaming Keyboard", price: 120, category: "Accessories", img: "images/gaming-keyboard.jpg" },
  { name: "Gaming Mouse", price: 80, category: "Accessories", img: "images/gaming-mouse.jpg" },
  { name: "LG Monitor", price: 300, category: "Monitor", img: "images/lg-monitor.jpg" },
  { name: "HP Monitor", price: 280, category: "Monitor", img: "images/hp-monitor.jpg" },
  { name: "Logitech Webcam", price: 90, category: "Accessories", img: "images/logitech-webcam.jpg" },
  { name: "iPad Pro", price: 900, category: "Tablet", img: "images/ipad-pro.jpg" },
  { name: "Samsung Tab S8", price: 850, category: "Tablet", img: "images/samsung-tab-s8.jpg" }
];
let cart = [];
let currentCategory = "all";
const slides = [
  "images/banner1.jpg",
  "images/banner2.jpg",
  "images/banner3.jpg"
];
let currentSlide = 0;
function saveProducts() {
  localStorage.setItem("products", JSON.stringify(products));
}
function loadProducts() {
  const savedProducts = localStorage.getItem("products");
  if (savedProducts) {
    products = JSON.parse(savedProducts);
  }
}
function displayProducts(list = products) {
  const container = document.getElementById("productsContainer");
  container.innerHTML = "";
  if (list.length === 0) {
    container.innerHTML = "<p>No products found.</p>";
    return;
  }
  list.forEach((product, index) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.onclick = () => openProductModal(product, index);
    card.innerHTML = `
      <div class="badge">New</div>
      <img src="${product.img}" alt="${product.name}" onerror="this.onerror=null; this.src='images/no-image.jpg'">
      <div class="product-name">${product.name}</div>
      <div class="product-category">${product.category}</div>
      <div class="product-price">$${product.price}</div>
      <button onclick="addToCart(${index})">Add to cart</button>
    `;
    container.appendChild(card);
  });
}
let selectedProductIndex = null;

function openProductModal(product, index) {
  document.getElementById("productModal").style.display = "block";

  document.getElementById("modalImg").src = product.img;
  document.getElementById("modalName").textContent = product.name;
  document.getElementById("modalCategory").textContent = product.category;
  document.getElementById("modalPrice").textContent = "$" + product.price;

  selectedProductIndex = index;
}

function closeProductModal() {
  document.getElementById("productModal").style.display = "none";
}

function addToCartFromModal() {
  if (selectedProductIndex !== null) {
    addToCart(selectedProductIndex);
    closeProductModal();
  }
}
function addToCart(index) {
  cart.push(products[index]);
  renderCart();
}
function renderCart() {
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.name} - $${item.price}
      <button onclick="removeFromCart(${index})" style="margin-left:8px;padding:3px 7px;">X</button>
    `;
    cartItems.appendChild(li);
    total += item.price;
  });
  cartTotal.textContent = total;
}
function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
}
function clearCart() {
  cart = [];
  renderCart();
}

function searchProduct() {
  const searchValue = document.getElementById("search").value.toLowerCase().trim();
  const categoryValue = document.getElementById("categoryFilter").value;
  let filtered = products.filter(product =>
    product.name.toLowerCase().includes(searchValue)
  );
  if (categoryValue !== "all") {
    filtered = filtered.filter(product => product.category === categoryValue);
  }
  displayProducts(filtered);
}
function filterCategory() {
  searchProduct();
}
function setCategory(category) {
  document.getElementById("categoryFilter").value = category;
  searchProduct();
}
function openAdmin() {
  document.getElementById("adminModal").style.display = "block";
}
function closeAdmin() {
  document.getElementById("adminModal").style.display = "none";
}
function adminLogin() {
  const username = document.getElementById("adminUser").value.trim();
  const password = document.getElementById("adminPass").value.trim();
  if (username === "tamiabgarian" && password === "yerusaxem") {
    document.getElementById("adminLoginBox").style.display = "none";
    document.getElementById("adminPanel").style.display = "block";
    renderAdminProducts();
  } else {
    alert("Wrong username or password");
  }
}
function previewImage(event) {
  const file = event.target.files[0];
  const preview = document.getElementById("imgPreview");
  if (!file) {
    preview.src = "";
    preview.style.display = "none";
    return;
  }
  const reader = new FileReader();
  reader.onload = function(e) {
    preview.src = e.target.result;
    preview.style.display = "block";
  };
  reader.readAsDataURL(file);
}
function addProduct() {
  const name = document.getElementById("newName").value.trim();
  const price = document.getElementById("newPrice").value.trim();
  const category = document.getElementById("newCategory").value;
  const file = document.getElementById("newImg").files[0];
  if (!name || !price || !category || !file) {
    alert("Fill all fields and choose image");
    return;
  }
  const reader = new FileReader();
  reader.onload = function(e) {
    const newProduct = {
      name: name,
      price: Number(price),
      category: category,
      img: e.target.result
    };
    products.push(newProduct);
    saveProducts();
    displayProducts(products);
    renderAdminProducts();
    document.getElementById("newName").value = "";
    document.getElementById("newPrice").value = "";
    document.getElementById("newCategory").value = "Phone";
    document.getElementById("newImg").value = "";
    document.getElementById("imgPreview").src = "";
    document.getElementById("imgPreview").style.display = "none";
    alert("Product added");
  };
  reader.readAsDataURL(file);
}
function deleteProduct(index) {
  const answer = confirm("Delete this product?");
  if (!answer) return;
  products.splice(index, 1);
  saveProducts();
  displayProducts(products);
  renderAdminProducts();
}
function editProduct(index) {
  const product = products[index];
  const newName = prompt("Edit product name:", product.name);
  if (newName === null) return;
  const newPrice = prompt("Edit price:", product.price);
  if (newPrice === null) return;
  const newCategory = prompt("Edit category:", product.category);
  if (newCategory === null) return;
  products[index].name = newName.trim();
  products[index].price = Number(newPrice);
  products[index].category = newCategory.trim();
  saveProducts();
  displayProducts(products);
  renderAdminProducts();
}
function renderAdminProducts() {
  const adminList = document.getElementById("adminProductsList");
  adminList.innerHTML = "";
  products.forEach((product, index) => {
    const row = document.createElement("div");
    row.className = "admin-product-row";
    row.innerHTML = `
      <div>
        <strong>${product.name}</strong> - $${product.price} - ${product.category}
      </div>
      <div class="admin-actions">
        <button class="edit-btn" onclick="editProduct(${index})">Edit</button>
        <button class="delete-btn" onclick="deleteProduct(${index})">Delete</button>
      </div>
    `;
    adminList.appendChild(row);
  });
}
function showSlide(index) {
  const slideImg = document.getElementById("slideImg");
  slideImg.src = slides[index];
}
function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}
function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
}
setInterval(() => {
  nextSlide();
}, 3000);
window.onclick = function(event) {
  const adminModal = document.getElementById("adminModal");
  const checkoutModal = document.getElementById("checkoutModal");
  const productModal = document.getElementById("productModal");

  if (event.target === adminModal) closeAdmin();
  if (event.target === checkoutModal) closeCheckout();
  if (event.target === productModal) closeProductModal();
};

loadProducts();
displayProducts();
renderCart();
showSlide(currentSlide);




