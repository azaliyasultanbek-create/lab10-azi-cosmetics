// AZI Cosmetics — Version 2
// Plain JavaScript, no libraries.

// ---------- 1. Product data ----------
// One list of products feeds one reusable card template (like a Figma component).
const products = [
  { name: 'Rose Glow Vitamin C Serum', category: 'Skincare · 30 ml', price: 38, image: 'assets/product-serum.svg', badge: 'Bestseller' },
  { name: 'Velvet Matte Lipstick — Dusty Rose', category: 'Makeup · 3.5 g', price: 24, image: 'assets/product-lipstick.svg', badge: '' },
  { name: 'Hydra Silk Day Cream', category: 'Skincare · 50 ml', price: 42, image: 'assets/product-cream.svg', badge: 'New' },
  { name: 'Petal Mist Eau de Parfum', category: 'Fragrance · 50 ml', price: 68, image: 'assets/product-perfume.svg', badge: '' }
];

// ---------- 2. Product card component ----------
function createProductCard(product) {
  const badge = product.badge
    ? `<span class="product-card__badge">${product.badge}</span>`
    : '';

  return `
    <article class="product-card">
      <div class="product-card__media">
        <img class="product-card__image" src="${product.image}" alt="${product.name}" width="400" height="400" loading="lazy">
        ${badge}
      </div>
      <p class="product-card__category">${product.category}</p>
      <h3 class="product-card__title">${product.name}</h3>
      <div class="product-card__footer">
        <p class="product-card__price">$${product.price.toFixed(2)}</p>
        <button class="button button--dark button--small button--full" type="button" data-name="${product.name}">Add to Cart</button>
      </div>
    </article>`;
}

const productGrid = document.getElementById('product-grid');
productGrid.innerHTML = products.map(createProductCard).join('');

// ---------- 3. Cart counter ----------
let cartCount = 0;
const cartButton = document.querySelector('.cart-button');
const cartCountEl = document.querySelector('.cart-button__count');

productGrid.addEventListener('click', function (event) {
  const button = event.target.closest('button[data-name]');
  if (!button) return;

  cartCount++;
  cartCountEl.textContent = cartCount;
  cartCountEl.hidden = false;
  cartButton.setAttribute('aria-label', `Shopping bag, ${cartCount} items`);

  // small "bump" animation on the badge
  cartButton.classList.remove('is-bumped');
  void cartButton.offsetWidth; // restart the animation
  cartButton.classList.add('is-bumped');

  button.textContent = 'Added ✓';
  setTimeout(function () { button.textContent = 'Add to Cart'; }, 1200);
});

// ---------- 4. Mobile menu ----------
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('nav');

menuToggle.addEventListener('click', function () {
  const isOpen = nav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', isOpen);
  menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});

// close the menu after a link is chosen
nav.addEventListener('click', function (event) {
  if (event.target.matches('.nav__link')) {
    nav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
  }
});

// ---------- 5. Newsletter form ----------
const form = document.querySelector('.newsletter__form');
const emailInput = document.getElementById('email');
const message = document.querySelector('.newsletter__message');

form.addEventListener('submit', function (event) {
  event.preventDefault();

  if (!emailInput.checkValidity()) {
    emailInput.classList.add('is-invalid');
    message.textContent = 'Please enter a valid email address.';
    return;
  }

  emailInput.classList.remove('is-invalid');
  message.textContent = 'Thank you! Your 10% welcome code is on its way.';
  form.reset();
});
