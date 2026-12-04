const menuItems = [
  { id: 1, name: "Traditional Buna", category: "hot", price: 2.5, desc: "Rich freshly roasted coffee served warm." },
  { id: 2, name: "Espresso", category: "hot", price: 3.0, desc: "Bold and concentrated single shot." },
  { id: 3, name: "Macchiato", category: "hot", price: 3.5, desc: "Espresso topped with steamed milk foam." },
  { id: 4, name: "Iced Latte", category: "cold", price: 4.25, desc: "Chilled espresso with cold milk over ice." },
  { id: 5, name: "Cold Brew", category: "cold", price: 4.5, desc: "Smooth coffee steeped slowly in cold water." }
];

let cart = [];

const menuList = document.getElementById("menu-list");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");
const orderMessage = document.getElementById("order-message");
const filterButtons = document.querySelectorAll(".filter-btn");
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

function renderMenu(category = "all") {
  menuList.innerHTML = "";
  const filtered = category === "all"
    ? menuItems
    : menuItems.filter(item => item.category === category);

  filtered.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div>
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
      </div>
      <div>
        <p class="price">$${item.price.toFixed(2)}</p>
        <button class="btn" onclick="addToCart(${item.id})">Add to Order</button>
      </div>
    `;
    menuList.appendChild(card);
  });
}

function addToCart(id) {
  const item = menuItems.find(m => m.id === id);
  if (!item) return;
  cart.push(item);
  orderMessage.textContent = "";
  renderCart();
}

function renderCart() {
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${item.name} - $${item.price.toFixed(2)}</span>
      <button onclick="removeFromCart(${index})">✕</button>
    `;
    cartItems.appendChild(li);
  });

  cartCount.textContent = cart.length;
  cartTotal.textContent = total.toFixed(2);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
}

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderMenu(btn.dataset.category);
  });
});

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    orderMessage.textContent = "Please add at least one coffee item first.";
    return;
  }
  orderMessage.textContent = "Thank you! Your order has been placed.";
  cart = [];
  renderCart();
});

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  formStatus.textContent = "Message sent! We will get back to you soon.";
  contactForm.reset();
});

renderMenu();
renderCart();
