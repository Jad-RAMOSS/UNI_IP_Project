// ── DATA ────────────────────────────────────────────────
const PRODUCTS = [
  { id: '1', sku: 'LAB-0012-P', name: 'Analytical Precision Balance - Model X2', price: 12450.00, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDtAO4FkA05XRLtxdf4rVpJPYMzLnqNdUfseMu7-mz8MEMWFnhkD4bNpLb1esCS3PoIG_wXpP-6SYINW3qiA3eE_fAaxb_OrLEFbfxHidOykaB-yuqCjew1dSJGSJ90iUaQiAPgMWFxnY6FjWCTCz8OpoDfHzCl_VRoikvMRh_ZK7aG0MAZ7MNl-I-Dwqim7WWig4DntRWpks4EOhW4uh25Dn8Klxm2ZgT1OnoQlzVJtqOhsDZHMZBoXynwbIlX3prb2lufWtcfGg', category: 'Laboratory Equipment', stock: 5 },
  { id: '2', sku: 'OPT-9921-M', name: 'Phase Contrast Objective Lens 40x', price: 4200.00, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBYhNKg7gvmw2gMnqQkcsrIW3fOjhjB0Vk58195E1jUAAoT0TMthr0-2uh_8wgE4e5KOoXfLAv2atMX9NZQeg9AOI_NykfUdWakf4drpLLTq0JaPztdPiJUUt2fFry-GO-vQPzHzpm9cE57BcxJ9ugpTNbsonKBLo080zJgHKDsmRBEa1E2FPGPclv7ZwItDfY9NBS_Zq-dcW51zpPgKsD8ZgZaztOYgbAk1gjhFwU_2N8UsowrolALcIH5CkG242-glldXxCbVpw', category: 'Optical Systems', stock: 12 },
  { id: '3', sku: 'GLW-5501-S', name: 'Borosilicate Glass Starter Set (12pcs)', price: 1850.00, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAlCENYKR-JUVmeWqLwtjbZbWsIB01kIhLHOrHUzqqUp0lZceKQ_OxffqHfKkYQugV8gJS2Cb-8u6L1LBKRZ16_xUfBwRCWhT3QFYrlfGTC5RIbrSsiU8D2O7hF_xMYzrZUgQT-2LDukj3SCfLlXlwBDAeZ8GwINGAZRdCbYMqYOze4vyUmqoFsIy5UpXMHLUm9QS4x2qj2i3N7oRs7CE5kfzM9oRKeuYczfWeeRlKasOjGG21qvPRI0LxJmmJJrVMROyju_wMizg', category: 'Glassware', stock: 24 },
  { id: '4', sku: 'PIP-3310-E', name: 'Ergo-Master Electronic Pipette 100μL', price: 8900.00, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHoBFaZU4xMGHjSxKAHEieihin_51bgVABbOSN3gMHNPyw18tGN42kH3V2z05FdaA01zlVvgWLiSPIJSsO1zK-UUgfO1HTLIETNiugcJ6oqlIKQPfS_H-9irnn2NH5D-0Nm4LRLclB8aN9K29p7R9iQA__qa5UdW_w2_Dmg4DPCoRBVIE1DE_ly5Q2SdhAQuJ1jFYZD5U_3FXjBw6QnQAurgX4ZsNCp3HPYahcg8npU4owkI9sS1r_t9LKhTqRQwuhYiCaJQDFtg', category: 'Liquid Handling', stock: 8 },
  { id: '5', sku: 'CHM-1022-S', name: 'Professional pH Test Strips (Pack of 200)', price: 450.00, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBP9z2RTUf6sxNQS5PffbfylFAEuRvtFLIjfj5QZbWWPzN7H9CkVO-qMduYgAH06BQrc8JJiJAYdiuUba5SqVRo2RwH81Yq6zHUb4QZrUauaXd6lI5EY_2kLnhUyGz9bMCD1mXpzEpO_OVlYAApGyu6I0DR_j6cswJYKsx1aNWkIxNHiRqt3Uz02gnQ8hvlj4OXIRWTN9NzwrHsenDwQLv4Wlyzl5bdO1SR_e5HOXNDxsSboPAx83qaPh9ClEjmlh7ghBl2pzbrFg', category: 'Consumables', stock: 150 },
  { id: '6', sku: 'ENV-4481-D', name: 'Wireless Temperature & Humidity Logger', price: 3100.00, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAsaUe6-Zx-IJmOWVW3-V4KolMyHhp0tIw4UmzpRc-5tzuM2CMMlfC-ckbmkQCsTJxx7zpHwiqDifaT7tikRyhsBDu444ptLKoMbCqX3iPpjfEtW71zIkKsPIXGi-AKNg5TzwpTjHQSGkPtMLUpmThGdpcft28sjHL0Y_eU-cGyu45HIrFyK0_QO11dGO1X6jgNx8YPrTuAju7rYBRMkHi_rywnIA_LJN_OphrQd3tvx175abgVELtSx5K-jculsADhIx0n_vaFzA', category: 'Environmental Monitoring', stock: 15 },
  { id: '7', sku: 'ENG-STR-2024-V4', name: 'Structural Analysis: Principles and Practice, 4th Edition', price: 1450.00, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEoBQalz1iQ7Wa8yP3EJe5mt0bmpTdK2QeZtnbQNgoGnJ1FxPFA4_uzX2cZEbbWZJaRmQL2Z8Qhp-_-0XP8don5E4S5kwQyUVZXBotsIFVi5AknR11as-qV2tbVoX54bghQQp9gffyDMZznUApveVJVl7Iszsf082JVrl_gtvMKarTsgb3a64nz-uXoYuJeg2iorkM5REAcvU7FNKpuqghBApvSwmURAM1sG8Elg1BUzSsVSV65QQgw5kc102eH0kNRB1iIy-V5A', category: 'Engineering', description: 'This comprehensive guide provides an in-depth examination of structural analysis methodologies, merging classical techniques with contemporary computational frameworks. Designed for advanced engineering students and practicing structural engineers, the 4th edition introduces enhanced chapters on seismic resilience and non-linear dynamic analysis.', stock: 42 },
  { id: '8', sku: 'CB-2024-VOL42', name: 'Journal of Computational Biology', price: 1450.00, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuABPs-gDtXOguRxnxAHwDJAfDDZJopp2Zkm5SEIRhzsBVAe0xIQeFba2_1wS4fTT9LC5G3pLZmNh_nM7jvvu99nEqceKf8oZjEts7MJtOJJWtD97MxIfH1EYD7Jvdgbsyp5nqGbQWnd3wQxppq5dFMeNXk_fpDg-BBJNgIiRHv7PtQ-6ei05EaieXVDiXuNmf7nWxrOY_6OcuekKypqjzLM3T3OB6hHlWg1kakHmO1CbvsgfLkZEhRdZt8AGCfoqKedzkSYGx4dpA', category: 'Biological Sciences', stock: 10 },
  { id: '9', sku: 'SM-TEXT-012', name: 'Advanced Structural Mechanics', price: 890.00, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgj_ZzCXxEEPX6cdXO4dKfRIhFHM6GLvKDBN8KLRgRtp8Vd7G7WhtqIBLUrr7BAgByi-uSh0VjFXsInuath4gBpA-zFDF55IuQQMxkQqZo7HTNOqhlux5uWaRryDNjzYU_5xcCrLeYSoggHx7wZi_8ri60HlwL3UmGXN-J8sFjT3U8qfG6SbZ1FeBc8miY1_nM-fx8LLMjsUJFsyphKki9I9lvQdkEglAt9x_SS99lHXNzrzKSaSTriPoatO6N4t8TsC5u-Q4WVw', category: 'Engineering', stock: 15 }
];

// ── AUTH HELPERS ─────────────────────────────────────────
const getUsers = () => JSON.parse(localStorage.getItem('auth_users') || '[]');
const saveUsers = users => localStorage.setItem('auth_users', JSON.stringify(users));
const getCurrentUser = () => { const r = sessionStorage.getItem('auth_current'); return r ? JSON.parse(r) : null; };
const setCurrentUser = user => user
  ? sessionStorage.setItem('auth_current', JSON.stringify(user))
  : sessionStorage.removeItem('auth_current');

// ── STATE ────────────────────────────────────────────────
const state = {
  view: 'catalog',      // 'catalog' | 'product' | 'cart' | 'confirmation'
  selectedId: '',
  cart: [],             // [{ product, quantity }]
  darkMode: localStorage.getItem('darkMode') === 'true',
  authView: 'login',    // 'login' | 'register'
  authError: '',
  authSuccess: '',
  showAuthModal: false
};

// ── HELPERS ──────────────────────────────────────────────
const formatPrice = price => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EGP' }).format(price);
const applyDarkMode = () => document.documentElement.classList.toggle('dark', state.darkMode);

function navigate(view, id) {
  state.view = view;
  if (id !== undefined) state.selectedId = id;
  window.scrollTo(0, 0);
  render();
}

// ── RENDER ───────────────────────────────────────────────
const root = document.getElementById('root');

function render() {
  applyDarkMode();
  const authModal = state.showAuthModal
    ? `<div class="auth-overlay" id="auth-overlay">${renderAuthPage()}</div>` : '';
  root.innerHTML = `
    <div class="app-wrapper">
      ${renderHeader()}
      <main>${renderView()}</main>
      ${renderFooter()}
    </div>
    ${authModal}
  `;
  attachEvents();
  if (state.showAuthModal) attachAuthEvents();
}

// ── HEADER ───────────────────────────────────────────────
function renderHeader() {
  const cartCount = state.cart.reduce((s, i) => s + i.quantity, 0);
  const badge = cartCount > 0 ? `<span class="cart-badge">${cartCount}</span>` : '';
  const darkIcon = state.darkMode ? 'light_mode' : 'dark_mode';
  const user = getCurrentUser();
  return `
    <header>
      <div class="container nav-inner">
        <a href="#" class="nav-logo js-nav" data-view="catalog">Internetprogramming project</a>
        <nav class="nav-links">
          <a href="#" class="nav-link-item js-nav ${state.view === 'catalog' ? 'active' : ''}" data-view="catalog">Catalog</a>
        </nav>
        <div class="nav-right">
          <button class="icon-btn js-dark-toggle" title="${state.darkMode ? 'Switch to light mode' : 'Switch to dark mode'}">
            <span class="material-symbols-outlined">${darkIcon}</span>
          </button>
          <button class="icon-btn cart-btn js-nav" data-view="cart" title="View cart">
            <span class="material-symbols-outlined">shopping_cart</span>
            ${badge}
          </button>
          ${user ? `
          <div class="nav-user">
            <span class="material-symbols-outlined">account_circle</span>
            <span class="nav-username">${escapeHtml(user.name)}</span>
            <button class="btn-logout js-logout" title="Sign out">
              <span class="material-symbols-outlined">logout</span>
            </button>
          </div>` : `
          <div class="nav-auth-btns">
            <button class="btn-nav-login js-open-auth" data-authview="login">Sign In</button>
            <button class="btn-nav-register js-open-auth" data-authview="register">Register</button>
          </div>`}
        </div>
      </div>
    </header>
  `;
}

// ── FOOTER ───────────────────────────────────────────────
function renderFooter() {
  return `
    <footer>
      <p>Internetprogramming Project Global Systems</p>
      <p>© 2026 Institutional Procurement &amp; Distribution. All academic rights reserved.</p>
    </footer>
  `;
}

// ── VIEW ROUTER ──────────────────────────────────────────
function renderView() {
  switch (state.view) {
    case 'catalog':      return renderCatalog();
    case 'product':      return renderProduct();
    case 'cart':         return renderCart();
    case 'confirmation': return renderConfirmation();
    default:             return renderCatalog();
  }
}

// ── CATALOG ──────────────────────────────────────────────
function renderCatalog() {
  const cards = PRODUCTS.map(p => `
    <div class="product-card">
      <div class="product-card-img js-goto-product" data-id="${p.id}">
        <img src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy" />
      </div>
      <div class="product-card-body">
        <p class="product-category">${escapeHtml(p.category)}</p>
        <h3 class="product-name js-goto-product" data-id="${p.id}">${escapeHtml(p.name)}</h3>
        <div class="product-card-footer">
          <span class="product-price">${formatPrice(p.price)}</span>
          <button class="btn-add js-add-cart" data-id="${p.id}">
            <span class="material-symbols-outlined">shopping_cart</span> Add
          </button>
        </div>
      </div>
    </div>
  `).join('');

  return `
    <section class="catalog-section">
      <div class="container">
        <div class="catalog-header">
          <div>
            <h1>Institutional Catalog</h1>
            <p>Search and procure verified academic resources and instrumentation.</p>
          </div>
        </div>
        <div class="product-grid">${cards}</div>
      </div>
    </section>
  `;
}

// ── PRODUCT DETAIL ───────────────────────────────────────
function renderProduct() {
  const p = PRODUCTS.find(p => p.id === state.selectedId);
  if (!p) return renderCatalog();
  return `
    <div class="product-detail">
      <div class="container">
        <button class="back-btn js-nav" data-view="catalog">
          <span class="material-symbols-outlined">arrow_back</span> Back to Catalog
        </button>
        <div class="detail-grid">
          <div class="detail-img-wrap">
            <img src="${p.image}" alt="${escapeHtml(p.name)}" />
          </div>
          <div class="detail-info">
            <div>
              <div class="detail-badges">
                <span class="badge-instock">In Stock</span>
                <span class="badge-sku">SKU: ${escapeHtml(p.sku)}</span>
              </div>
              <h1 class="detail-name">${escapeHtml(p.name)}</h1>
              <p class="detail-price">${formatPrice(p.price)}</p>
            </div>
            <div class="detail-add-row">
              <button class="btn-add-large js-add-cart" data-id="${p.id}">
                <span class="material-symbols-outlined">shopping_cart</span>
                Add to Institutional Cart
              </button>
            </div>
            <div class="detail-description">
              <h3>
                <span class="material-symbols-outlined">verified</span> Quality Assurance
              </h3>
              <p>${escapeHtml(p.description || 'This item has been rigorously tested and verified for professional laboratory and academic use. Guaranteed compliance with international standards.')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ── CART ─────────────────────────────────────────────────
function renderCart() {
  if (state.cart.length === 0) {
    return `
      <div class="cart-empty">
        <div class="cart-empty-icon">
          <span class="material-symbols-outlined">shopping_cart_off</span>
        </div>
        <h2>Your cart is empty</h2>
        <p>Catalog items waiting for procurement will appear here.</p>
        <button class="btn-browse js-nav" data-view="catalog">Browse Catalog</button>
      </div>
    `;
  }

  const subtotal = state.cart.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const items = state.cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">
        <img src="${item.product.image}" alt="${escapeHtml(item.product.name)}" />
      </div>
      <div class="cart-item-body">
        <div class="cart-item-header">
          <h3 class="cart-item-name">${escapeHtml(item.product.name)}</h3>
          <button class="remove-btn js-remove" data-id="${item.product.id}" title="Remove">
            <span class="material-symbols-outlined">delete</span>
          </button>
        </div>
        <p class="cart-item-cat">Category: ${escapeHtml(item.product.category)}</p>
        <div class="cart-item-footer">
          <div class="qty-control">
            <button class="qty-btn js-qty" data-id="${item.product.id}" data-delta="-1" title="Decrease">
              <span class="material-symbols-outlined">remove</span>
            </button>
            <span class="qty-value">${item.quantity}</span>
            <button class="qty-btn js-qty" data-id="${item.product.id}" data-delta="1" title="Increase">
              <span class="material-symbols-outlined">add</span>
            </button>
          </div>
          <span class="cart-item-price">${formatPrice(item.product.price * item.quantity)}</span>
        </div>
      </div>
    </div>
  `).join('');

  return `
    <div class="cart-section">
      <div class="container">
        <h1>Procurement Cart</h1>
        <div class="cart-grid">
          <div class="cart-items">${items}</div>
          <div>
            <div class="cart-summary">
              <p class="summary-title">Order Summary</p>
              <div class="summary-row"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
              <div class="summary-row summary-row-ship"><span>Shipping</span><span>Calculated at delivery</span></div>
              <hr class="summary-divider" />
              <div class="summary-total"><span>Total</span><span>${formatPrice(subtotal)}</span></div>
              <button class="btn-checkout" id="checkout-btn">Submit Order</button>
              <div class="secure-notice">
                <span class="material-symbols-outlined">verified</span>
                <p>Secured and encrypted by Internetprogramming Project Systems.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ── CONFIRMATION ─────────────────────────────────────────
function renderConfirmation() {
  const orderId = 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase();
  const subtotal = state.cart.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const orderRows = state.cart.map(i => `
    <div class="confirm-order-row">
      <span>${i.quantity}× ${escapeHtml(i.product.name)}</span>
      <span>${formatPrice(i.product.price * i.quantity)}</span>
    </div>
  `).join('');

  return `
    <div class="confirm-section">
      <div class="confirm-top">
        <div class="confirm-icon">
          <span class="material-symbols-outlined">check_circle</span>
        </div>
        <h1>Order Confirmed</h1>
        <p class="confirm-ref">Order Reference: <strong>${orderId}</strong></p>
      </div>
      <div class="confirm-grid">
        <div class="confirm-card">
          <h2><span class="material-symbols-outlined">local_shipping</span> Shipment Details</h2>
          <span class="confirm-label">Shipping Address</span>
          <p class="confirm-address">
            The Egyptian Chinese University (ECU)<br />
            Gesr El Suez St., behind the Tagneed Bridge<br />
            Heliopolis, Cairo, Egypt
          </p>
          <span class="confirm-label">Payment Method</span>
          <div class="confirm-pay">
            <span class="material-symbols-outlined">payments</span> Cash on Delivery
          </div>
        </div>
        <div class="confirm-card">
          <h2><span class="material-symbols-outlined">list_alt</span> Order Summary</h2>
          ${orderRows}
          <div class="confirm-total-bar">
            <span>Grand Total</span>
            <span>${formatPrice(subtotal)}</span>
          </div>
        </div>
      </div>
      <div class="confirm-notice">
        <span class="material-symbols-outlined">info</span>
        <p>A digital copy of this confirmation and receipt has been sent to <strong>id@ecu.edu.eg</strong>.</p>
      </div>
      <div class="confirm-actions">
        <button class="btn-return js-nav" data-view="catalog">Return to Catalog</button>
      </div>
    </div>
  `;
}

// ── EVENTS ───────────────────────────────────────────────
function attachEvents() {
  root.querySelectorAll('.js-nav').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      const view = el.dataset.view;
      if (view === 'cart' && !getCurrentUser()) {
        state.showAuthModal = true;
        state.authView = 'login';
        state.authError = 'Please sign in to view your cart.';
        render(); return;
      }
      navigate(view);
    });
  });

  root.querySelectorAll('.js-open-auth').forEach(btn => {
    btn.addEventListener('click', () => {
      state.showAuthModal = true;
      state.authView = btn.dataset.authview || 'login';
      state.authError = '';
      state.authSuccess = '';
      render();
    });
  });

  root.querySelectorAll('.js-goto-product').forEach(el => {
    el.addEventListener('click', () => navigate('product', el.dataset.id));
  });

  root.querySelectorAll('.js-add-cart').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      if (!getCurrentUser()) {
        state.showAuthModal = true;
        state.authView = 'login';
        state.authError = 'Please sign in to add items to your cart.';
        render(); return;
      }
      const product = PRODUCTS.find(p => p.id === btn.dataset.id);
      if (!product) return;
      const existing = state.cart.find(i => i.product.id === product.id);
      if (existing) existing.quantity++;
      else state.cart.push({ product, quantity: 1 });
      render();
    });
  });

  root.querySelectorAll('.js-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      state.cart = state.cart.filter(i => i.product.id !== btn.dataset.id);
      render();
    });
  });

  root.querySelectorAll('.js-qty').forEach(btn => {
    btn.addEventListener('click', () => {
      const delta = parseInt(btn.dataset.delta);
      const item = state.cart.find(i => i.product.id === btn.dataset.id);
      if (!item) return;
      item.quantity += delta;
      if (item.quantity <= 0) state.cart = state.cart.filter(i => i.product.id !== btn.dataset.id);
      render();
    });
  });

  root.querySelector('.js-dark-toggle')?.addEventListener('click', () => {
    state.darkMode = !state.darkMode;
    localStorage.setItem('darkMode', state.darkMode);
    render();
  });

  root.querySelector('.js-logout')?.addEventListener('click', () => {
    setCurrentUser(null);
    state.cart = [];
    state.view = 'catalog';
    state.authView = 'login';
    state.authError = '';
    state.authSuccess = '';
    render();
  });

  const checkoutBtn = document.getElementById('checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      state.view = 'confirmation';
      window.scrollTo(0, 0);
      const savedCart = [...state.cart];
      render();
      state.cart = savedCart;
      state.cart = [];
    });
  }
}

// ── AUTH PAGE ────────────────────────────────────────────
function renderAuthPage() {
  const isLogin = state.authView === 'login';
  const errorHtml = state.authError
    ? `<div class="auth-message auth-message--error"><span class="material-symbols-outlined">error</span>${escapeHtml(state.authError)}</div>` : '';
  const successHtml = state.authSuccess
    ? `<div class="auth-message auth-message--success"><span class="material-symbols-outlined">check_circle</span>${escapeHtml(state.authSuccess)}</div>` : '';
  const nameField = !isLogin ? `
    <div class="auth-field">
      <label for="auth-name">Full Name</label>
      <div class="auth-input-wrap">
        <span class="material-symbols-outlined">person</span>
        <input id="auth-name" type="text" placeholder="Your full name" autocomplete="name" />
      </div>
    </div>` : '';

  return `
    <div class="auth-page">
      <div class="auth-card">
        <button class="auth-close js-auth-close" title="Close">
          <span class="material-symbols-outlined">close</span>
        </button>
        <div class="auth-logo">
          <span class="material-symbols-outlined">science</span>
          <span>Internetprogramming Project</span>
        </div>
        <div class="auth-tabs">
          <button class="auth-tab ${isLogin ? 'active' : ''}" id="tab-login">Sign In</button>
          <button class="auth-tab ${!isLogin ? 'active' : ''}" id="tab-register">Register</button>
        </div>
        <h2 class="auth-title">${isLogin ? 'Welcome back' : 'Create an account'}</h2>
        <p class="auth-subtitle">${isLogin ? 'Sign in to access the institutional catalog.' : 'Register to start procuring academic resources.'}</p>
        ${errorHtml}${successHtml}
        <div class="auth-form" id="auth-form">
          ${nameField}
          <div class="auth-field">
            <label for="auth-email">Email Address</label>
            <div class="auth-input-wrap">
              <span class="material-symbols-outlined">mail</span>
              <input id="auth-email" type="email" placeholder="you@institution.edu" autocomplete="email" />
            </div>
          </div>
          <div class="auth-field">
            <label for="auth-password">Password</label>
            <div class="auth-input-wrap">
              <span class="material-symbols-outlined">lock</span>
              <input id="auth-password" type="password" placeholder="••••••••" autocomplete="${isLogin ? 'current-password' : 'new-password'}" />
            </div>
          </div>
          <button class="btn-auth-submit" id="auth-submit">${isLogin ? 'Sign In' : 'Create Account'}</button>
        </div>
        <p class="auth-switch">
          ${isLogin
            ? `Don't have an account? <a href="#" id="switch-to-register">Register</a>`
            : `Already have an account? <a href="#" id="switch-to-login">Sign In</a>`}
        </p>
      </div>
    </div>
  `;
}

function closeAuthModal() {
  state.showAuthModal = false;
  state.authError = '';
  state.authSuccess = '';
  render();
}

function switchAuthView(view) {
  state.authView = view;
  state.authError = '';
  state.authSuccess = '';
  render();
}

function attachAuthEvents() {
  document.querySelector('.js-auth-close')?.addEventListener('click', closeAuthModal);
  document.getElementById('auth-overlay')?.addEventListener('click', e => {
    if (e.target.id === 'auth-overlay') closeAuthModal();
  });

  document.getElementById('tab-login')?.addEventListener('click', () => switchAuthView('login'));
  document.getElementById('tab-register')?.addEventListener('click', () => switchAuthView('register'));
  document.getElementById('switch-to-register')?.addEventListener('click', e => { e.preventDefault(); switchAuthView('register'); });
  document.getElementById('switch-to-login')?.addEventListener('click', e => { e.preventDefault(); switchAuthView('login'); });

  document.getElementById('auth-submit')?.addEventListener('click', () => {
    const email = document.getElementById('auth-email')?.value.trim() || '';
    const password = document.getElementById('auth-password')?.value || '';

    if (state.authView === 'login') {
      if (!email || !password) { state.authError = 'Please enter your email and password.'; render(); return; }
      const user = getUsers().find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
      if (!user) { state.authError = 'Invalid email or password.'; render(); return; }
      setCurrentUser({ name: user.name, email: user.email });
      state.authError = '';
      state.showAuthModal = false;
      render();
    } else {
      const name = document.getElementById('auth-name')?.value.trim() || '';
      if (!name || !email || !password) { state.authError = 'Please fill in all fields.'; render(); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { state.authError = 'Please enter a valid email address.'; render(); return; }
      if (password.length < 6) { state.authError = 'Password must be at least 6 characters.'; render(); return; }
      const users = getUsers();
      if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) { state.authError = 'An account with this email already exists.'; render(); return; }
      users.push({ name, email, password });
      saveUsers(users);
      state.authView = 'login';
      state.authError = '';
      state.authSuccess = 'Account created! You can now sign in.';
      render();
    }
  });

  document.getElementById('auth-form')?.addEventListener('keydown', e => {
    if (e.key === 'Enter') document.getElementById('auth-submit')?.click();
  });
}

// ── XSS SAFETY ───────────────────────────────────────────
function escapeHtml(str) {
  if (!str) return '';
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ── BOOT ─────────────────────────────────────────────────
render();
