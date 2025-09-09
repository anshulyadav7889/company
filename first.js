const products = [
  { id: 1, name: "Product A", price: 20, img: "https://via.placeholder.com/200" },
  { id: 2, name: "Product B", price: 30, img: "https://via.placeholder.com/200" },
  { id: 3, name: "Product C", price: 40, img: "https://via.placeholder.com/200" }
];

const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const totalPrice = document.getElementById("total");
let cart = [];

if (productList) {
  products.forEach(p => {
    let card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>$${p.price}</p>
      <button class="btn" onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    productList.appendChild(card);
  });
}

function addToCart(id) {
  let product = products.find(p => p.id === id);
  cart.push(product);
  renderCart();
}

function renderCart() {
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    let li = document.createElement("li");
    li.textContent = `${item.name} - $${item.price}`;
    cartItems.appendChild(li);
    total += item.price;
  });
  totalPrice.textContent = total;
}