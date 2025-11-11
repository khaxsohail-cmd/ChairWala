const cartContainer = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");

// Load cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update count
function updateCartCount() {
  cartCount.textContent = cart.length;
}

// Render cart
function renderCart() {
  cartContainer.innerHTML = "";
  if(cart.length === 0){
    cartContainer.innerHTML = `<p>Your cart is empty.</p>`;
    return;
  }

  cart.forEach(item => {
    const div = document.createElement("div");
    div.className = "cart-card";

    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}" />
      <h3>${item.name}</h3>
      <div class="controls">
        <button class="qty-btn" data-id="${item.id}" data-action="decrease">-</button>
        <span>${item.qty}</span>
        <button class="qty-btn" data-id="${item.id}" data-action="increase">+</button>
      </div>
      <div class="controls">
        <button class="remove-btn" data-id="${item.id}">Remove</button>
        <button class="order-btn" data-id="${item.id}">Order Now</button>
      </div>
    `;
    cartContainer.appendChild(div);
  });

  // Quantity buttons
  document.querySelectorAll(".qty-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      const id = e.target.dataset.id;
      const action = e.target.dataset.action;
      cart = cart.map(item => {
        if(item.id === id){
          if(action === "increase") item.qty += 1;
          if(action === "decrease" && item.qty > 1) item.qty -= 1;
        }
        return item;
      });
      localStorage.setItem("cart", JSON.stringify(cart));
      renderCart();
      updateCartCount();
    });
  });

  // Remove button
  document.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      const id = e.target.dataset.id;
      cart = cart.filter(item => item.id !== id);
      localStorage.setItem("cart", JSON.stringify(cart));
      renderCart();
      updateCartCount();
    });
  });

  // Order Now button
  document.querySelectorAll(".order-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      const id = e.target.dataset.id;
      const item = cart.find(i => i.id === id);
      if(item){
        const text = encodeURIComponent(`I want to order ${item.qty} of ${item.name} \nImage: ${item.image}`);
        window.open(`https://api.whatsapp.com/send?phone=919930440079&text=${text}`, "_blank");
      }
    });
  });
}


// Add to cart
document.querySelectorAll("[data-add-cart]").forEach(button => {
  button.addEventListener("click", () => {
    const card = button.closest(".product-card");
    const id = button.dataset.addCart;
    const name = card.querySelector("img").alt;
    const image = card.querySelector("img").src;

    const exist = cart.find(item => item.id === id);
    if(!exist){
      cart.push({id, name, image, qty: 1});
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    renderCart();
  });
});

// Initial load
updateCartCount();
renderCart();