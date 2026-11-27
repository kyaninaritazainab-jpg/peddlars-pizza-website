
let cart = [];

function addToCart(name, price) {
  const existingItem = cart.find(item => item.name === name);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      name: name,
      price: price,
      quantity: 1
    });
  }

  updateCart();
}

function changeQty(name, change) {
  const item = cart.find(item => item.name === name);

  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.name !== name);
  }

  updateCart();
}

function removeItem(name) {
  cart = cart.filter(item => item.name !== name);
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
    cartTotal.textContent = "0";
    return;
  }

  let total = 0;

  cartItems.innerHTML = cart.map(item => {
    const subtotal = item.price * item.quantity;
    total += subtotal;

    return `
      <div class="cart-item">
        <span>${item.name}</span>
        <span>
          <button onclick="changeQty('${item.name}', -1)">−</button>
          ${item.quantity}
          <button onclick="changeQty('${item.name}', 1)">+</button>
        </span>
        <strong>Rs. ${subtotal}</strong>
        <button onclick="removeItem('${item.name}')">Remove</button>
      </div>
    `;
  }).join("");

  cartTotal.textContent = total.toLocaleString("en-PK");
}

function checkout() {
  if (cart.length === 0) {
    alert("Please add something to your cart first!");
    return;
  }

  const phone = "923351725725";

  let message = "Assalam-o-Alaikum! I want to place an order:%0A%0A";

  cart.forEach(item => {
    message += `${item.name} x ${item.quantity} = Rs. ${item.price * item.quantity}%0A`;
  });

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  message += `%0ATotal: Rs. ${total}`;

  const url = `https://wa.me/${phone}?text=${message}`;

  window.open(url, "_blank");
}

updateCart();
