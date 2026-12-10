// Interactive features prepared with assistance from OpenAI ChatGPT; student should review, understand and adapt it.
document.addEventListener("DOMContentLoaded", function () {
  // Mobile navigation: click to show or hide the page links.
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-nav");
  if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
      const isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", isOpen);
      menuButton.textContent = isOpen ? "×" : "☰";
    });
  }

  // Feature 1: a shopping/enquiry cart saved in the visitor's browser.
  let cart = JSON.parse(localStorage.getItem("duniyaCart") || "[]");
  const cartList = document.getElementById("cart-list");
  const cartCount = document.getElementById("cart-count");
  const cartMessage = document.getElementById("cart-message");

  function displayCart() {
    if (!cartList || !cartCount) return;
    cartCount.textContent = cart.length;
    cartList.innerHTML = "";
    if (cart.length === 0) {
      const empty = document.createElement("li");
      empty.textContent = "Your cart is empty.";
      cartList.appendChild(empty);
    } else {
      cart.forEach(function (item, index) {
        const li = document.createElement("li");
        li.textContent = item.name + " — " + item.price + " UGX (price range / enquiry)";
        const remove = document.createElement("button");
        remove.textContent = " Remove";
        remove.className = "text-button";
        remove.type = "button";
        remove.addEventListener("click", function () {
          cart.splice(index, 1);
          localStorage.setItem("duniyaCart", JSON.stringify(cart));
          displayCart();
        });
        li.appendChild(remove);
        cartList.appendChild(li);
      });
    }
  }

  document.querySelectorAll(".add-cart").forEach(function (button) {
    button.addEventListener("click", function () {
      const item = { name: button.dataset.name, price: button.dataset.price };
      cart.push(item);
      localStorage.setItem("duniyaCart", JSON.stringify(cart));
      displayCart();
      if (cartMessage) cartMessage.textContent = item.name + " added to your enquiry cart.";
      button.textContent = "Added ✓";
      window.setTimeout(function () { button.textContent = "Add to enquiry cart"; }, 1200);
    });
  });

  const clearButton = document.getElementById("clear-cart");
  if (clearButton) clearButton.addEventListener("click", function () {
    cart = [];
    localStorage.removeItem("duniyaCart");
    displayCart();
    if (cartMessage) cartMessage.textContent = "Your selection has been cleared.";
  });

  // Feature 2: create a personalised WhatsApp order enquiry from the selected products.
  const sendOrder = document.getElementById("send-order");
  if (sendOrder) sendOrder.addEventListener("click", function () {
    if (cart.length === 0) {
      if (cartMessage) cartMessage.textContent = "Please add at least one product before sending an enquiry.";
      return;
    }
    const lines = cart.map(function (item) { return "- " + item.name + " (" + item.price + " UGX / enquiry)"; });
    const message = "Hello Duniya Good Phone Accessories. I would like to enquire about these items:\n" +
      lines.join("\n") + "\nPlease confirm availability, final prices and delivery details.";
    window.open("https://wa.me/256705947760?text=" + encodeURIComponent(message), "_blank", "noopener");
  });
  displayCart();

  // Contact form: validate fields and prepare a WhatsApp message.
  const contactForm = document.getElementById("contact-form");
  if (contactForm) contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("customer-name").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const messageText = document.getElementById("customer-message").value.trim();
    const status = document.getElementById("form-status");
    if (!name || !phone || !messageText) {
      status.textContent = "Please complete all fields before continuing.";
      return;
    } else {
      const message = "Hello Duniya Good Phone Accessories. My name is " + name +
        ". My phone number is " + phone + ". My enquiry: " + messageText;
      status.textContent = "WhatsApp is opening. Press Send in WhatsApp to deliver your message.";
      window.open("https://wa.me/256705947760?text=" + encodeURIComponent(message), "_blank", "noopener");
    }
  });
});