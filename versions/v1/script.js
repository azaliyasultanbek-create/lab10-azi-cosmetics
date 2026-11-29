// AZI Cosmetics — Version 1

// Add to cart counter
let cartCount = 0;
const cartCountEl = document.querySelector('.cart-count');

document.querySelectorAll('.add-to-cart').forEach(function (button) {
  button.addEventListener('click', function () {
    cartCount++;
    cartCountEl.textContent = cartCount;
  });
});

// Newsletter form
const form = document.querySelector('.newsletter-form');
const message = document.querySelector('.form-message');

form.addEventListener('submit', function (event) {
  event.preventDefault();
  message.textContent = 'Thank you for subscribing!';
  form.reset();
});
