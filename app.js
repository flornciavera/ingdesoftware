// ===========================
// DATOS DE PRODUCTOS
// ===========================
const allProducts = [
  {
    id: 1, category: 'cuadernos', catLabel: 'CUADERNOS',
    name: 'Cuaderno Universitario Rayado',
    desc: 'Cuaderno de 200 hojas rayadas, pasta dura con diseño exclusivo',
    price: 8.99,
    img: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&q=80',
    featured: true
  },
  {
    id: 2, category: 'lapices', catLabel: 'LÁPICES',
    name: 'Set de Lápices de Colores x24',
    desc: '24 lápices de colores vibrantes, punta resistente y suave',
    price: 12.50,
    img: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&q=80',
    featured: true
  },
  {
    id: 3, category: 'mochilas', catLabel: 'MOCHILAS',
    name: 'Mochila Escolar Premium',
    desc: 'Mochila ergonómica con compartimentos múltiples y diseño resistente',
    price: 45.00,
    img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80',
    featured: true
  },
  {
    id: 4, category: 'arte', catLabel: 'ARTE',
    name: 'Kit de Acuarelas Profesional',
    desc: 'Set de 18 colores de acuarela con pincel y paleta incluidos',
    price: 22.99,
    img: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=400&q=80',
    featured: true
  },
  {
    id: 5, category: 'organizacion', catLabel: 'ORGANIZACIÓN',
    name: 'Set de Organizadores de Escritorio',
    desc: 'Contenedores modulares para mantener tu escritorio ordenado',
    price: 18.50,
    img: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400&q=80',
    featured: true
  },
  {
    id: 6, category: 'tecnologia', catLabel: 'TECNOLOGÍA',
    name: 'Calculadora Científica',
    desc: 'Calculadora con funciones avanzadas para matemáticas y física',
    price: 29.99,
    img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80',
    featured: true
  },
  {
    id: 7, category: 'cuadernos', catLabel: 'CUADERNOS',
    name: 'Cuaderno A4 Espiral',
    desc: '100 hojas lisas, tapa flexible ideal para apuntes rápidos',
    price: 5.99,
    img: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&q=80',
    featured: false
  },
  {
    id: 8, category: 'lapices', catLabel: 'LÁPICES',
    name: 'Lapiceras Gel x10',
    desc: 'Escritura suave y fluida, tinta de secado rápido',
    price: 9.99,
    img: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400&q=80',
    featured: false
  },
  {
    id: 9, category: 'mochilas', catLabel: 'MOCHILAS',
    name: 'Mochila Liviana Urbana',
    desc: 'Diseño minimalista, liviana y resistente al agua',
    price: 32.00,
    img: 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=400&q=80',
    featured: false
  },
  {
    id: 10, category: 'arte', catLabel: 'ARTE',
    name: 'Marcadores Permanentes x12',
    desc: 'Punta fina para dibujo técnico y artístico',
    price: 14.50,
    img: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&q=80',
    featured: false
  },
  {
    id: 11, category: 'organizacion', catLabel: 'ORGANIZACIÓN',
    name: 'Carpeta Porta-Documentos A4',
    desc: 'Carpeta de 40 hojas con separadores de colores incluidos',
    price: 7.50,
    img: 'https://images.unsplash.com/photo-1568667256549-094345857637?w=400&q=80',
    featured: false
  },
  {
    id: 12, category: 'tecnologia', catLabel: 'TECNOLOGÍA',
    name: 'Auriculares Escolares',
    desc: 'Cómodos y durables, ideales para clases online',
    price: 24.99,
    img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80',
    featured: false
  },
];

// ===========================
// CARRITO
// ===========================
let cart = [];

function addToCart(productId) {
  const product = allProducts.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(c => c.id === productId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
  animateBadge();
}

function removeFromCart(productId) {
  cart = cart.filter(c => c.id !== productId);
  updateCartUI();
}

function changeQty(productId, delta) {
  const item = cart.find(c => c.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(productId);
  else updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce((a, c) => a + c.qty, 0);
  document.getElementById('cartBadge').textContent = totalItems;
  document.getElementById('cartCount').textContent = totalItems;

  const itemsEl = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');

  if (cart.length === 0) {
    itemsEl.innerHTML = '<p class="cart-empty">Tu carrito está vacío</p>';
    footerEl.style.display = 'none';
    return;
  }

  footerEl.style.display = 'block';
  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.img}" alt="${item.name}" />
      <div class="cart-item-info">
        <strong>${item.name}</strong>
        <span class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</span>
        <div class="cart-item-controls">
          <button onclick="changeQty(${item.id}, -1)"><i class="fas fa-minus"></i></button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${item.id}, 1)"><i class="fas fa-plus"></i></button>
        </div>
      </div>
      <button class="cart-item-delete" onclick="removeFromCart(${item.id})"><i class="fas fa-trash"></i></button>
    </div>
  `).join('');

  const total = cart.reduce((a, c) => a + c.price * c.qty, 0);
  document.getElementById('cartTotal').textContent = `$${total.toFixed(2)}`;
}

function animateBadge() {
  const badge = document.getElementById('cartBadge');
  badge.style.transform = 'scale(1.5)';
  setTimeout(() => badge.style.transform = 'scale(1)', 200);
}

function toggleCart() {
  document.getElementById('cartPanel').classList.toggle('open');
  document.getElementById('cartOverlay').classList.toggle('open');
}

// ===========================
// NAVEGACIÓN
// ===========================
function showSection(name, linkEl) {
  document.querySelectorAll('.seccion').forEach(s => s.classList.remove('active'));
  document.getElementById('seccion-' + name).classList.add('active');
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  if (linkEl) linkEl.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (name === 'productos') {
    renderProducts();
  }
}

function filterAndGoProducts(category) {
  currentFilter = category;
  currentSort = null;
  showSection('productos', document.querySelector('[data-section="productos"]'));
  // Activar pill
  document.querySelectorAll('.pill').forEach(p => {
    p.classList.toggle('active', p.dataset.filter === category);
  });
  renderProducts();
}

// ===========================
// FILTROS Y BÚSQUEDA
// ===========================
let currentFilter = 'todos';
let currentSort = null;

function setFilter(filter, btn) {
  currentFilter = filter;
  document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  renderProducts();
}

function sortProducts(dir) {
  currentSort = dir;
  document.querySelectorAll('.sort-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(dir === 'asc' ? 'sortAsc' : 'sortDesc').classList.add('active');
  renderProducts();
}

function filterProducts() {
  renderProducts();
}

function getFilteredProducts() {
  const search = (document.getElementById('searchInput')?.value || '').toLowerCase();
  let list = allProducts.filter(p => {
    const matchCat = currentFilter === 'todos' || p.category === currentFilter;
    const matchSearch = !search || p.name.toLowerCase().includes(search) || p.catLabel.toLowerCase().includes(search);
    return matchCat && matchSearch;
  });
  if (currentSort === 'asc') list.sort((a, b) => a.price - b.price);
  if (currentSort === 'desc') list.sort((a, b) => b.price - a.price);
  return list;
}

// ===========================
// RENDER PRODUCTOS
// ===========================
function renderProductCard(p) {
  return `
    <div class="product-card">
      <div class="product-img-wrap">
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
        ${p.featured ? '<span class="product-badge">Destacado</span>' : ''}
        <div class="product-hover-btn">
          <button onclick="addToCart(${p.id})" title="Agregar al carrito"><i class="fas fa-plus"></i></button>
        </div>
      </div>
      <div class="product-body">
        <p class="product-category">${p.catLabel}</p>
        <p class="product-name">${p.name}</p>
        <p class="product-desc">${p.desc}</p>
        <div class="product-footer">
          <span class="product-price">$${p.price.toFixed(2)}</span>
          <button class="btn-agregar" onclick="addToCart(${p.id})">
            <i class="fas fa-cart-plus"></i> Agregar
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  const list = getFilteredProducts();
  grid.innerHTML = list.length
    ? list.map(renderProductCard).join('')
    : '<p style="color:var(--text-muted);grid-column:1/-1;text-align:center;padding:2rem">No se encontraron productos.</p>';
}

function renderFeatured() {
  const grid = document.getElementById('featuredGrid');
  if (!grid) return;
  const featured = allProducts.filter(p => p.featured);
  grid.innerHTML = featured.map(renderProductCard).join('');
}

// ===========================
// SCROLL ANIMATIONS
// ===========================
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

// ===========================
// INIT
// ===========================
document.addEventListener('DOMContentLoaded', () => {
  renderFeatured();
  initScrollAnimations();
  updateCartUI();
});