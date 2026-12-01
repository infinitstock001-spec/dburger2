/* =========================================
   D' BURGERS — script.js (nivel agencia)
   - App centralizada en objeto `app`
   - Menú móvil
   - Scroll suave + sección activa (Intersection Observer)
   - Render carta de hamburguesas con datos
   - Buscador y filtros (Todas / Bacon / Cheddar / Picante)
   - Selector de tamaño (Simple / Doble / Triple) con precio dinámico
   - Carrito en memoria: agregar, quitar, modificar qty, total
   - Pedidos por WhatsApp (producto individual y carrito completo)
   - Tabs de bebidas
   - Reveal al scroll con Intersection Observer
   ========================================= */

const WHATSAPP = "5492615136193"; // internacional sin +
const IG_USERNAME = "d._burgers";

const TAMAÑOS = {
  simple: { label: "Simple", precio: 15000 },
  doble: { label: "Doble", precio: 18000 },
  triple: { label: "Triple", precio: 21000 },
};

const BURGERS = [
  { id: 1, name: "Cheeseburger", ingredients: "Cebolla, cheddar, ketchup y mayonesa.", tags: ["cheddar"] },
  { id: 2, name: "Sweet", ingredients: "Cebolla caramelizada, cheddar, bacon y salsa D'.", tags: ["bacon", "cheddar"] },
  { id: 3, name: "D' Onions Rings", ingredients: "Aros de cebolla, cheddar, bacon y salsa Onion Rings.", tags: ["bacon"] },
  { id: 4, name: "Americana", ingredients: "Cebolla, cheddar, tomate, lechuga y salsa D'.", tags: [] },
  { id: 5, name: "Barbacoa", ingredients: "Cebolla, barbacoa, cheddar y bacon.", tags: ["bacon"] },
  { id: 6, name: "D' Crispy", ingredients: "Cebolla crispy, bacon en cubos, cheddar y salsa Tasty.", tags: ["bacon"] },
  { id: 7, name: "TNT", ingredients: "Cebolla grillada, jalapeño, cheddar, pepinillos agridulces y mayonesa Sriracha.", tags: ["picante"] },
  { id: 8, name: "Bluecheese", ingredients: "Cebolla caramelizada, roquefort, tomate, bacon y salsa D'.", tags: ["bacon"] },
  { id: 9, name: "D'Lirante", ingredients: "Cebolla morada, provolone, huevo, jamón, lechuga, tomate y mayonesa casera.", tags: [] },
  { id: 10, name: "Motz", ingredients: "Cebolla, cheddar, bacon y salsa D'.", tags: ["bacon"] },
  { id: 11, name: "Big' D", ingredients: "Cebolla, cheddar, lechuga, pepinillos y salsa Big D'.", tags: [] },
  { id: 12, name: "D' House", ingredients: "Cebolla encurtida, bacon, provolone y mayonesa casera.", tags: ["bacon"] },
  { id: 13, name: "Argenta", ingredients: "Criolla, provolone y mayochimi.", tags: [] },
  { id: 14, name: "Molotov", ingredients: "Guacamole, cheddar y mayonesa.", tags: [] },
  { id: 15, name: "Bacon", ingredients: "Cebolla, bacon, cheddar, mayonesa y ketchup.", tags: ["bacon"] },
];

const KIDS = {
  name: "Menú Infantil",
  ingredients: "Cheddar, mayonesa y ketchup.",
  price: 13500,
  emoji: "🍔",
};

const POLLO = {
  name: "Medallón de Pollo",
  ingredients: "Medallón crujiente, lechuga, tomate y mayonesa casera.",
  price: 11000,
  emoji: "🍗",
};

const PROMOS = [
  { name: "Super Promo Doble", desc: "2 Doble Carne + 2 Papas grandes + 2 Gaseosas 500ml", price: 35000, emoji: "🔥" },
  { name: "Super Promo Familiar", desc: "4 Hamburguesas Simple + 4 Papas + 1 Gaseosa 2.25L", price: 59000, emoji: "👨‍👩‍👧‍👦" },
  { name: "Promo Smash", desc: "1 Doble + 1 Papas + 1 Gaseosa 500ml", price: 21000, emoji: "⚡" },
];

const LOMO = {
  name: "Super Lomo + Papas",
  desc: "Lomo al pan con cheddar, huevo, jamón, lechuga, tomate y mayonesa. Acompañado de papas fritas.",
  price: 14000,
  emoji: "🥩",
};

const PANCHOS = [
  { name: "Pancho Clásico", desc: "Con puré, mayonesa, ketchup y mostaza.", price: 3500, emoji: "🌭" },
  { name: "Pancho Completo", desc: "Con puré, papas paja, mayonesa, ketchup, mostaza y salsa golf.", price: 5000, emoji: "🌭" },
  { name: "Pancho D' Burgers", desc: "Con cheddar, bacon, cebolla caramelizada y salsa D'.", price: 6500, emoji: "🌭" },
];

const SIDES = [
  { name: "Papas Fritas", desc: "Papas cortadas a mano.", price: 4000, emoji: "🍟" },
  { name: "Papas con Cheddar", desc: "Papas fritas con salsa cheddar derretida.", price: 5500, emoji: "🍟" },
  { name: "Nuggets de Pollo (6)", desc: "Con salsa barbacoa o mostaza y miel.", price: 6000, emoji: "🍗" },
  { name: "Picada", desc: "Queso, salame, jamón, aceitunas y huevo.", price: 9000, emoji: "🧀" },
  { name: "Aros de Cebolla", desc: "Rebozados y crocantes, con salsa D'.", price: 5000, emoji: "🧅" },
];

const SALSAS = [
  { name: "Salsa D'", price: 500, emoji: "🧂" },
  { name: "Salsa Barbacoa", price: 500, emoji: "🧂" },
  { name: "Mayonesa Sriracha", price: 500, emoji: "🧂" },
  { name: "Mayo chimí", price: 500, emoji: "🧂" },
  { name: "Cheddar extra", price: 800, emoji: "🧂" },
  { name: "Bacon extra", price: 1000, emoji: "🧂" },
];

const BEBIDAS = {
  gaseosas: [
    { name: "Gaseosa 500ml", price: 1200, emoji: "🥤" },
    { name: "Gaseosa 1.5L", price: 2500, emoji: "🥤" },
    { name: "Agua con gas 500ml", price: 1000, emoji: "🥛" },
    { name: "Agua sin gas 500ml", price: 900, emoji: "🥛" },
  ],
  "latas-chicas": [
    { name: "Cerveza lata 473ml", price: 1800, emoji: "🍺" },
    { name: "Cerveza botella chica 330ml", price: 1600, emoji: "🍺" },
  ],
  710: [
    { name: "Cerveza 710ml", price: 3000, emoji: "🍺" },
  ],
  combos: [
    { name: "Combo Simple (Burger + Papas + Gaseosa)", price: 19000, emoji: "🍔" },
    { name: "Combo Doble (Doble Burger + Papas + Gaseosa)", price: 24000, emoji: "🍔" },
    { name: "Combo Familiar (4 Burgers + 4 Papas + 2 Gaseosas)", price: 62000, emoji: "🍔" },
  ],
};

const TAB_LABELS = {
  gaseosas: "Gaseosas y aguas",
  "latas-chicas": "Cervezas lata y botella",
  710: "Cervezas 710",
  combos: "Combos",
};

let carrito = [];

// ---------- Utilitarios ----------
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function formatPrice(n) {
  return n.toLocaleString("es-AR", { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

function encodeWA(text) {
  return encodeURIComponent(text);
}

function openWhatsApp(text) {
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeWA(text)}`, "_blank");
}

// ---------- App ----------
const app = {
  init() {
    this.renderBurgers();
    this.renderKids();
    this.renderPromos();
    this.renderLomo();
    this.renderPanchos();
    this.renderSides();
    this.renderSalsas();
    this.renderBebidas();
    this.renderContacto();

    this.setupListeners();
    this.setupScrollSpy();
    this.setupReveal();
  },

  // ---------- Render carta ----------
  renderBurgers() {
    const grid = $("#burger-grid");
    const search = $("#burger-search");
    const chips = $$(".filter-chip");

    let filtroTexto = "";
    let filtroTag = "todas";

    const match = (burger) => {
      const textoOk = burger.name.toLowerCase().includes(filtroTexto.toLowerCase());
      const tagOk = filtroTag === "todas" || burger.tags.includes(filtroTag);
      return textoOk && tagOk;
    };

    const render = () => {
      const filtradas = BURGERS.filter(match);
      grid.innerHTML = filtradas.map((b) => {
        const size = TAMAÑOS.simple;
        const msg = `Hola D' Burgers! Quiero pedir una ${b.name} (${size.label}), $${formatSize(size.precio)}.`;
        return `
          <article class="card reveal" data-id="${b.id}">
            <div class="card-img">
                <!-- REEMPLAZAR IMAGEN -->
                <img src="burger.jpg" alt="${b.name}" class="cover-img" onerror="this.style.display='none'">
                <div class="img-placeholder">
                    <span class="emoji">🍔</span>
                    <span class="label">Foto pronto</span>
                </div>
            </div>
            <div class="card-body">
              <h3>#${b.id} ${b.name}</h3>
              <p>${b.ingredients}</p>
              <div class="size-selector">
                ${Object.entries(TAMAÑOS).map(([key, t]) =>
                  `<button type="button" class="size-btn ${key === 'simple' ? 'active' : ''}" data-size="${key}">${t.label}</button>`
                ).join("")}
              </div>
              <div class="precio" id="precio-${b.id}">$${formatSize(size.precio)}</div>
              <div class="card-actions">
                <button type="button" class="btn-agregar" onclick="app.addToCart(${b.id}, 'simple')">Agregar +</button>
                <button type="button" class="btn-ws-sm" onclick="app.pedirWS(${b.id}, 'simple')">💬 Pedir</button>
              </div>
            </div>
          </article>
        `;
      }).join("");

      // Re-asignar eventos de selectores de tamaño
      grid.querySelectorAll(".size-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const card = btn.closest(".card");
          const id = card.dataset.id;
          const key = btn.dataset.size;
          card.querySelectorAll(".size-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          $("#precio-" + id).textContent = `$${formatSize(TAMAÑOS[key].precio)}`;
        });
      });
    };

    search.addEventListener("input", (e) => {
      filtroTexto = e.target.value;
      render();
    });

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chips.forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        filtroTag = chip.dataset.filter;
        render();
      });
    });

    render();
  },

  // ---------- Render secciones estáticas ----------
  renderKids() {
    const section = $("#infantil");
    if (!section) return;
    section.innerHTML = `
      <header class="section-header reveal">
        <h2>Menú Infantil</h2>
        <p>Para los más chicos</p>
      </header>
      <div class="product-grid">
        <div class="product-card reveal">
          <div class="emoji">${KIDS.emoji}</div>
          <h3>${KIDS.name}</h3>
          <p>${KIDS.ingredients}</p>
          <span class="precio">$${formatSize(KIDS.price)} (Simple)</span>
          <button type="button" class="btn-orange" style="width:100%;" onclick="app.pedirWSKids()">Pedir por WhatsApp</button>
        </div>
        <div class="product-card reveal">
          <div class="emoji">${POLLO.emoji}</div>
          <h3>${POLLO.name}</h3>
          <p>${POLLO.ingredients}</p>
          <span class="precio">$${formatSize(POLLO.price)}</span>
          <button type="button" class="btn-orange" style="width:100%;" onclick="app.pedirWSPollo()">Pedir por WhatsApp</button>
        </div>
      </div>
    `;
  },

  renderPromos() {
    const section = $("#promos");
    if (!section) return;
    section.innerHTML = `
      <header class="section-header reveal">
        <h2>Super Promos</h2>
        <p>Los mejores combos</p>
      </header>
      <div class="product-grid">
        ${PROMOS.map((p) => `
          <div class="product-card reveal">
            <div class="emoji">${p.emoji}</div>
            <h3>${p.name}</h3>
            <p>${p.desc}</p>
            <span class="precio">$${formatSize(p.price)}</span>
            <button type="button" class="btn-orange" style="width:100%;" onclick="app.pedirWSPromo('${p.name.replace(/'/g, "\\'")}')">Pedir por WhatsApp</button>
          </div>
        `).join("")}
      </div>
    `;
  },

  renderLomo() {
    const section = $("#lomo");
    if (!section) return;
    section.innerHTML = `
      <header class="section-header reveal">
        <h2>Super Lomo + Papas</h2>
        <p>El clásico infaltable</p>
      </header>
      <div class="product-grid">
        <div class="product-card reveal">
          <div class="emoji">${LOMO.emoji}</div>
          <h3>${LOMO.name}</h3>
          <p>${LOMO.desc}</p>
          <span class="precio">$${formatSize(LOMO.price)}</span>
          <button type="button" class="btn-orange" style="width:100%;" onclick="app.pedirWSLomo()">Pedir por WhatsApp</button>
        </div>
      </div>
    `;
  },

  renderPanchos() {
    const section = $("#panchos");
    if (!section) return;
    section.innerHTML = `
      <header class="section-header reveal">
        <h2>Panchos</h2>
        <p>Rápidos y ricos</p>
      </header>
      <div class="product-grid">
        ${PANCHOS.map((p) => `
          <div class="product-card reveal">
            <div class="emoji">${p.emoji}</div>
            <h3>${p.name}</h3>
            <p>${p.desc}</p>
            <span class="precio">$${formatSize(p.price)}</span>
            <button type="button" class="btn-orange" style="width:100%;" onclick="app.pedirWSPancho('${p.name.replace(/'/g, "\\'")}')">Pedir por WhatsApp</button>
          </div>
        `).join("")}
      </div>
    `;
  },

  renderSides() {
    const section = $("#acompanamientos");
    if (!section) return;
    section.innerHTML = `
      <header class="section-header reveal">
        <h2>Papas, Nuggets, Picada y Aros</h2>
        <p>Para compartir</p>
      </header>
      <div class="product-grid">
        ${SIDES.map((s) => `
          <div class="product-card reveal">
            <div class="emoji">${s.emoji}</div>
            <h3>${s.name}</h3>
            <p>${s.desc}</p>
            <span class="precio">$${formatSize(s.price)}</span>
            <button type="button" class="btn-orange" style="width:100%;" onclick="app.pedirWSSide('${s.name.replace(/'/g, "\\'")}')">Pedir por WhatsApp</button>
          </div>
        `).join("")}
      </div>
    `;
  },

  renderSalsas() {
    const section = $("#salsas");
    if (!section) return;
    section.innerHTML = `
      <header class="section-header reveal">
        <h2>Salsas y Extras</h2>
        <p>Para darle tu toque</p>
      </header>
      <div class="product-grid">
        ${SALSAS.map((s) => `
          <div class="product-card reveal">
            <div class="emoji">${s.emoji}</div>
            <h3>${s.name}</h3>
            <span class="precio">$${formatSize(s.price)}</span>
          </div>
        `).join("")}
      </div>
    `;
  },

  renderBebidas() {
    const section = $("#bebidas");
    if (!section) return;

    const tabsHTML = Object.keys(BEBIDAS).map((key, i) => `
      <button type="button" class="tab-btn ${i === 0 ? 'active' : ''}" data-tab="${key}">${TAB_LABELS[key]}</button>
    `).join("");

    const panelsHTML = Object.entries(BEBIDAS).map(([key, items], i) => `
      <div class="tab-panel ${i === 0 ? 'active' : ''}" id="tab-${key}">
        <div class="drink-list">
          ${items.map((d) => `
            <div class="drink-item reveal">
              <div class="emoji">${d.emoji}</div>
              <h4>${d.name}</h4>
              <span class="precio">$${formatSize(d.price)}</span>
            </div>
          `).join("")}
        </div>
      </div>
    `).join("");

    section.innerHTML = `
      <header class="section-header reveal">
        <h2>Bebidas</h2>
        <p>Acompañá tu pedido</p>
      </header>
      <div class="tabs">${tabsHTML}</div>
      ${panelsHTML}
    `;

    $$("#bebidas .tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.tab;
        $$("#bebidas .tab-btn").forEach((b) => b.classList.remove("active"));
        $$("#bebidas .tab-panel").forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        $(`#tab-${target}`).classList.add("active");
      });
    });
  },

  renderContacto() {
    const section = $("#contacto");
    if (!section) return;
    section.innerHTML = `
      <header class="section-header reveal">
        <h2>Contacto / Ubicación</h2>
        <p>Donde encontrarnos</p>
      </header>
      <div class="contacto-grid">
        <div class="contacto-card reveal">
          <h3>📍 Fray Luis Beltrán</h3>
          <p>Maipú, Mendoza, Argentina</p>
          <p>Zona céntrica, fácil acceso</p>
          <button type="button" class="btn-contacto-ws" onclick="app.pedirWSContacto()">Pedir por WhatsApp</button>
        </div>
        <div class="contacto-card reveal">
          <h3>📍 Villa Nueva</h3>
          <p>Maipú, Mendoza, Argentina</p>
          <p>Atención a domicilio en la zona</p>
          <button type="button" class="btn-contacto-ws" onclick="app.pedirWSContacto()">Pedir por WhatsApp</button>
        </div>
        <div class="contacto-card reveal">
          <h3>📸 Instagram</h3>
          <p>Seguinos para novedades y promos</p>
          <a href="https://instagram.com/${IG_USERNAME}" target="_blank" rel="noopener" class="btn-orange" style="width:100%;">Ver Instagram</a>
          <p class="instagram-placeholder">@${IG_USERNAME}</p>
        </div>
      </div>
    `;
  },

  // ---------- WhatsApp individuales ----------
  pedirWS(burgerId, sizeKey) {
    const burger = BURGERS.find((b) => b.id === burgerId);
    if (!burger) return;
    const t = TAMAÑOS[sizeKey] || TAMAÑOS.simple;
    const texto = `Hola D' Burgers! Quiero pedir una ${burger.name} (${t.label}), $${formatSize(t.precio)}.`;
    openWhatsApp(texto);
  },

  pedirWSKids() {
    const texto = `Hola D' Burgers! Quiero pedir un ${KIDS.name} (Simple), $${formatSize(KIDS.price)}.`;
    openWhatsApp(texto);
  },

  pedirWSPollo() {
    const texto = `Hola D' Burgers! Quiero pedir un ${POLLO.name}, $${formatSize(POLLO.price)}.`;
    openWhatsApp(texto);
  },

  pedirWSPromo(name) {
    const texto = `Hola D' Burgers! Quiero pedir la promo "${name}".`;
    openWhatsApp(texto);
  },

  pedirWSLomo() {
    const texto = `Hola D' Burgers! Quiero pedir el ${LOMO.name}, $${formatSize(LOMO.price)}.`;
    openWhatsApp(texto);
  },

  pedirWSPancho(name) {
    const p = PANCHOS.find((x) => x.name === name);
    const texto = `Hola D' Burgers! Quiero pedir un ${name}, $${formatSize(p.price)}.`;
    openWhatsApp(texto);
  },

  pedirWSSide(name) {
    const s = SIDES.find((x) => x.name === name);
    const texto = `Hola D' Burgers! Quiero pedir ${name}, $${formatSize(s.price)}.`;
    openWhatsApp(texto);
  },

  pedirWSContacto() {
    const texto = "Hola D' Burgers! Quiero hacer un pedido, por favor pasenme la carta y los precios.";
    openWhatsApp(texto);
  },

  // ---------- Carrito ----------
  addToCart(burgerId, sizeKey) {
    const burger = BURGERS.find((b) => b.id === burgerId);
    if (!burger) return;
    const t = TAMAÑOS[sizeKey] || TAMAÑOS.simple;
    const existente = carrito.find((i) => i.id === burgerId && i.size === sizeKey);
    if (existente) {
      existente.qty += 1;
    } else {
      carrito.push({
        id: burgerId,
        name: burger.name,
        size: sizeKey,
        sizeLabel: t.label,
        precio: t.precio,
        qty: 1,
      });
    }
    this.updateCartUI();
    this.openCart();
  },

  modifyQty(id, size, delta) {
    const item = carrito.find((i) => i.id === id && i.size === size);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      carrito = carrito.filter((i) => !(i.id === id && i.size === size));
    }
    this.updateCartUI();
  },

  removeItem(id, size) {
    carrito = carrito.filter((i) => !(i.id === id && i.size === size));
    this.updateCartUI();
  },

  updateCartUI() {
    const cartCount = $(".cart-count");
    const cartItems = $("#cart-items");
    const cartTotal = $("#cart-total");

    const totalItems = carrito.reduce((acc, i) => acc + i.qty, 0);
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? "flex" : "none";

    if (carrito.length === 0) {
      cartItems.innerHTML = `
        <div class="cart-empty">
          <p>Tu carrito está vacío</p>
          <button type="button" class="btn-orange" onclick="app.closeCart()">Seguir mirando</button>
        </div>
      `;
      cartTotal.textContent = "";
      return;
    }

    cartItems.innerHTML = carrito.map((item) => {
      const subtotal = item.precio * item.qty;
      return `
        <div class="cart-item">
          <div class="item-ph">🍔</div>
          <div class="cart-item-info">
            <h4>${item.name} <span style="font-weight:400;font-size:0.8rem;">(${item.sizeLabel})</span></h4>
            <p>$${formatSize(item.precio)} c/u</p>
          </div>
          <div class="cart-item-controls">
            <button type="button" onclick="app.modifyQty(${item.id}, '${item.size}', -1)">−</button>
            <span>${item.qty}</span>
            <button type="button" onclick="app.modifyQty(${item.id}, '${item.size}', 1)">+</button>
          </div>
          <button type="button" class="cart-item-remove" onclick="app.removeItem(${item.id}, '${item.size}')" aria-label="Eliminar">×</button>
          <div class="cart-item-total">$${formatSize(subtotal)}</div>
        </div>
      `;
    }).join("");

    const total = carrito.reduce((acc, i) => acc + i.precio * i.qty, 0);
    cartTotal.textContent = `Total: $${formatSize(total)}`;
  },

  openCart() {
    const drawer = $("#cart-drawer");
    const overlay = $("#cart-overlay");
    drawer.classList.add("open");
    overlay.style.display = "block";
  },

  closeCart() {
    const drawer = $("#cart-drawer");
    const overlay = $("#cart-overlay");
    drawer.classList.remove("open");
    overlay.style.display = "none";
  },

  sendOrder() {
    if (carrito.length === 0) return;
    let mensaje = "Hola D' Burgers! Quiero pedir:\n";
    carrito.forEach((item) => {
      mensaje += `- ${item.qty}x ${item.name} (${item.sizeLabel}): $${formatSize(item.precio * item.qty)}\n`;
    });
    const total = carrito.reduce((acc, i) => acc + i.precio * i.qty, 0);
    mensaje += `\nTotal: $${formatSize(total)}\n¡Gracias!`;
    openWhatsApp(mensaje);
  },

  // ---------- Listeners ----------
  setupListeners() {
    // Menú móvil
    const navToggle = $("#nav-toggle");
    const nav = $("#nav");
    navToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open);
    });

    $$(".nav a").forEach((a) => {
      a.addEventListener("click", () => nav.classList.remove("open"));
    });

    // Carrito toggle
    $("#cart-toggle").addEventListener("click", () => {
      const drawer = $("#cart-drawer");
      const overlay = $("#cart-overlay");
      const isOpen = drawer.classList.toggle("open");
      overlay.style.display = isOpen ? "block" : "none";
    });

    $("#cart-overlay").addEventListener("click", () => this.closeCart());
  },

  // ---------- Scroll spy ----------
  setupScrollSpy() {
    const secciones = $$("section[id], header[id]");
    const navLinks = $$(".nav a[href^='#']");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { threshold: 0.15, rootMargin: "-15% 0% -60% 0%" }
    );

    secciones.forEach((sec) => observer.observe(sec));
  },

  // ---------- Reveal al scroll ----------
  setupReveal() {
    const reveals = $$(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  },
};

// ---------- Arranque ----------
document.addEventListener("DOMContentLoaded", () => {
  app.init();
});
