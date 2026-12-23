(() => {
  "use strict";

  const { STORE, CATEGORIES, GOALS, PRODUCTS } = window;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const fmt = (n) => "$" + Math.round(n).toLocaleString("es-CO");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
  const catLabel = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.label]));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Utilidades ---------------- */
  const waLink = (text = "") =>
    `https://wa.me/${STORE.whatsapp}${text ? "?text=" + encodeURIComponent(text) : ""}`;

  const discount = (p) => (p.compareAt && p.compareAt > p.price ? Math.round((1 - p.price / p.compareAt) * 100) : 0);

  // Envase ilustrado (SVG) cuando no hay foto real del producto
  function tub(p) {
    const raw = p.name.split(" ").slice(0, 2).join(" ").toUpperCase();
    const short = esc(raw);
    const fit = (len, max, w) => Math.min(max, +(w / (len * 0.62)).toFixed(1)); // tamaño de letra que cabe en el envase
    const nameSize = fit(raw.length, 13, 92);
    const brandSize = fit(p.brand.length * 1.25, 9, 88);
    return `
      <svg class="tub" viewBox="0 0 160 200" role="img" aria-label="${esc(p.name)}">
        <defs>
          <linearGradient id="g-${p.id}" x1="0" x2="1">
            <stop offset="0" stop-color="#0b1b33"/><stop offset=".55" stop-color="#1a2b4a"/><stop offset="1" stop-color="#0b1b33"/>
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="188" rx="52" ry="7" fill="#0b1b33" opacity=".12"/>
        <rect x="34" y="18" width="92" height="22" rx="6" fill="#0f2240"/>
        <rect x="28" y="36" width="104" height="150" rx="14" fill="url(#g-${p.id})"/>
        <rect x="28" y="88" width="104" height="54" fill="${p.tone || "#2f6bff"}"/>
        <rect x="28" y="88" width="104" height="4" fill="#fff" opacity=".25"/>
        <text x="80" y="70" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-size="${brandSize}" fill="#9fb6dc" letter-spacing="1">${esc(p.brand.toUpperCase())}</text>
        <text x="80" y="118" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="${nameSize}" fill="#fff">${short}</text>
        <text x="80" y="164" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" fill="#cbd5e1">${esc(p.size)}</text>
        <rect x="40" y="40" width="8" height="140" rx="4" fill="#fff" opacity=".07"/>
      </svg>`;
  }

  const media = (p) =>
    p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" />` : tub(p);

  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("is-show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("is-show"), 2200);
  }

  /* ---------------- Ofertas activas o no ---------------- */
  // Si no hay productos con `offer: true`, se ocultan la sección de ofertas,
  // la cuenta regresiva y los enlaces a ofertas. Al volver a marcar un producto
  // como oferta, todo reaparece solo.
  const offers = PRODUCTS.filter((p) => p.offer);
  const hasOffers = offers.length > 0;
  const hasDeals = PRODUCTS.some((p) => p.offer || discount(p));
  $$(hasOffers ? "[data-no-offers]" : "[data-offers-only]").forEach((el) => el.remove());
  if (!hasDeals) $$("[data-deals-only]").forEach((el) => el.remove());

  // Barra superior: duplicar mensajes para un desplazamiento continuo
  const track = $(".topbar__track");
  track.insertAdjacentHTML("beforeend", track.innerHTML.replace(/<span>/g, '<span aria-hidden="true">'));

  /* ---------------- WhatsApp ---------------- */
  $$(".js-wa").forEach((a) => (a.href = waLink("¡Hola Suplementos Medellín! Quiero información sobre sus productos.")));

  /* ---------------- Encabezado y menú ---------------- */
  const header = $("#header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const menuBtn = $("#menuBtn");
  const mobileNav = $("#mobileNav");
  menuBtn.addEventListener("click", () => {
    const open = mobileNav.hidden;
    mobileNav.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  mobileNav.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      mobileNav.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  $("#year").textContent = new Date().getFullYear();

  /* ---------------- Cuenta regresiva ---------------- */
  function offersEnd() {
    if (STORE.offersEnd) {
      const d = new Date(STORE.offersEnd);
      if (!isNaN(d)) return d;
    }
    // Próximo domingo 23:59:59 hora de Colombia (UTC-5, sin horario de verano)
    const now = new Date();
    const col = new Date(now.getTime() - 5 * 3600e3); // reloj de Colombia en campos UTC
    const daysToSunday = (7 - col.getUTCDay()) % 7;
    const end = Date.UTC(col.getUTCFullYear(), col.getUTCMonth(), col.getUTCDate() + daysToSunday, 23, 59, 59);
    return new Date(end + 5 * 3600e3);
  }
  const endAt = hasOffers ? offersEnd() : null;
  const units = { d: 86400, h: 3600, m: 60, s: 1 };
  function tick() {
    let left = Math.max(0, Math.floor((endAt - Date.now()) / 1000));
    const parts = {};
    for (const [k, v] of Object.entries(units)) {
      parts[k] = Math.floor(left / v);
      left -= parts[k] * v;
    }
    $$("#countdown [data-unit]").forEach((b) => (b.textContent = String(parts[b.dataset.unit]).padStart(2, "0")));
    $("#heroCountdown").textContent = parts.d > 0 ? `${parts.d}d ${parts.h}h` : `${parts.h}h ${parts.m}m ${parts.s}s`;
  }
  if (hasOffers) {
    tick();
    setInterval(tick, 1000);
  }

  /* ---------------- Ofertas ---------------- */
  if (hasOffers) $("#offersGrid").innerHTML = offers
    .map(
      (p, i) => `
    <article class="offer reveal" style="--d:${i * 120}ms">
      <button class="offer__media" data-qv="${p.id}" aria-label="Ver detalle de ${esc(p.name)}">${media(p)}</button>
      <div class="offer__body">
        <span class="pill pill--hot">Oferta de la semana</span>
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.desc)}</p>
        <div class="offer__price">
          <b>${fmt(p.price)}</b>
          ${p.offerNote ? `<span class="offer__note">${esc(p.offerNote)}</span>` : ""}
        </div>
        <div class="offer__actions">
          <button class="btn btn--primary" data-add="${p.id}">Agregar al carrito</button>
          <a class="btn btn--ghost" target="_blank" rel="noopener" href="${waLink(`¡Hola! Quiero la oferta de la semana: ${p.name} por ${fmt(p.price)}.`)}">Pedir ya</a>
        </div>
      </div>
    </article>`
    )
    .join("");

  /* ---------------- Objetivos ---------------- */
  $("#goalsGrid").innerHTML = GOALS.map(
    (g, i) => `
    <button class="goal reveal" style="--d:${i * 80}ms" data-goal="${g.id}">
      <span class="goal__icon" aria-hidden="true">${g.icon}</span>
      <b>${esc(g.label)}</b>
      <small>${esc(g.desc)}</small>
      <span class="goal__arrow" aria-hidden="true">→</span>
    </button>`
  ).join("");

  /* ---------------- Catálogo y filtros ---------------- */
  const state = {
    q: "",
    category: "todos",
    brands: new Set(),
    goals: new Set(),
    maxPrice: 400000,
    onlyDeals: false,
    sort: "relevance",
    view: "grid",
  };

  const maxP = Math.ceil(Math.max(...PRODUCTS.map((p) => p.price)) / 10000) * 10000;
  const minP = Math.floor(Math.min(...PRODUCTS.map((p) => p.price)) / 10000) * 10000;
  const range = $("#priceRange");
  range.min = minP;
  range.max = maxP;
  range.value = maxP;
  state.maxPrice = maxP;
  $("#priceOut").textContent = fmt(maxP);

  // Solo se muestran las categorías que tienen productos
  $("#categoryChips").innerHTML = CATEGORIES.filter((c) => c.id === "todos" || PRODUCTS.some((p) => p.category === c.id)).map(
    (c) =>
      `<button class="chip${c.id === "todos" ? " is-active" : ""}" role="tab" aria-selected="${c.id === "todos"}" data-cat="${c.id}">${esc(c.label)}<span>${
        c.id === "todos" ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === c.id).length
      }</span></button>`
  ).join("");

  const brands = [...new Set(PRODUCTS.map((p) => p.brand))].sort();
  $("#brandFilters").innerHTML = brands
    .map(
      (b) => `<label class="check"><input type="checkbox" value="${esc(b)}" data-filter="brand" /><span>${esc(b)}</span><em>${
        PRODUCTS.filter((p) => p.brand === b).length
      }</em></label>`
    )
    .join("");
  $("#goalFilters").innerHTML = GOALS.map(
    (g) => `<label class="check"><input type="checkbox" value="${g.id}" data-filter="goal" /><span>${esc(g.label)}</span></label>`
  ).join("");

  const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  function filtered() {
    const q = norm(state.q.trim());
    let list = PRODUCTS.filter((p) => {
      if (state.category !== "todos" && p.category !== state.category) return false;
      if (state.brands.size && !state.brands.has(p.brand)) return false;
      if (state.goals.size && !p.goals.some((g) => state.goals.has(g))) return false;
      if (p.price > state.maxPrice) return false;
      if (state.onlyDeals && !(p.offer || discount(p))) return false;
      if (q && !norm(`${p.name} ${p.brand} ${catLabel[p.category]} ${p.flavor}`).includes(q)) return false;
      return true;
    });
    const sorters = {
      relevance: (a, b) => (b.offer ? 1 : 0) - (a.offer ? 1 : 0) || discount(b) - discount(a),
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      discount: (a, b) => (b.offer ? 100 : discount(b)) - (a.offer ? 100 : discount(a)),
      name: (a, b) => a.name.localeCompare(b.name, "es"),
    };
    return list.sort(sorters[state.sort]);
  }

  function card(p, i) {
    const d = discount(p);
    const badge = p.offer ? `<span class="tag tag--hot">Oferta</span>` : d ? `<span class="tag">-${d}%</span>` : "";
    return `
      <article class="card" style="--d:${Math.min(i, 8) * 50}ms">
        <button class="card__media" data-qv="${p.id}" aria-label="Vista rápida de ${esc(p.name)}">
          ${badge}
          ${media(p)}
          <span class="card__quick">Vista rápida</span>
        </button>
        <div class="card__body">
          <small class="card__brand">${esc(p.brand)} · ${esc(catLabel[p.category])}</small>
          <h3 class="card__title">${esc(p.name)}</h3>
          <p class="card__desc">${esc(p.desc)}</p>
          <div class="card__price">
            <b>${fmt(p.price)}</b>
            ${p.compareAt ? `<s>${fmt(p.compareAt)}</s>` : ""}
            ${p.offerNote ? `<small>${esc(p.offerNote)}</small>` : ""}
          </div>
          <button class="btn btn--primary btn--sm btn--block" data-add="${p.id}">Agregar</button>
        </div>
      </article>`;
  }

  function activeFilterCount() {
    return state.brands.size + state.goals.size + (state.onlyDeals ? 1 : 0) + (state.maxPrice < maxP ? 1 : 0);
  }

  function render() {
    const list = filtered();
    const grid = $("#productsGrid");
    grid.classList.toggle("products--list", state.view === "list");
    grid.innerHTML = list.map(card).join("");
    $("#emptyState").hidden = list.length > 0;
    $("#resultsInfo").textContent = `${list.length} producto${list.length === 1 ? "" : "s"}${
      state.q ? ` para “${state.q}”` : ""
    }`;
    const n = activeFilterCount();
    const badge = $("#filtersBadge");
    badge.hidden = n === 0;
    badge.textContent = n;
  }

  $("#categoryChips").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    state.category = b.dataset.cat;
    $$("#categoryChips .chip").forEach((c) => {
      const on = c === b;
      c.classList.toggle("is-active", on);
      c.setAttribute("aria-selected", String(on));
    });
    render();
  });

  $("#filters").addEventListener("change", (e) => {
    const t = e.target;
    if (t.dataset.filter === "brand") t.checked ? state.brands.add(t.value) : state.brands.delete(t.value);
    if (t.dataset.filter === "goal") t.checked ? state.goals.add(t.value) : state.goals.delete(t.value);
    if (t.id === "onlyDeals") state.onlyDeals = t.checked;
    render();
  });
  range.addEventListener("input", () => {
    state.maxPrice = +range.value;
    $("#priceOut").textContent = fmt(state.maxPrice);
    render();
  });
  $("#sortSelect").addEventListener("change", (e) => {
    state.sort = e.target.value;
    render();
  });

  let searchT;
  $("#searchInput").addEventListener("input", (e) => {
    clearTimeout(searchT);
    searchT = setTimeout(() => {
      state.q = e.target.value;
      render();
    }, 150);
  });
  $("#searchInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") $("#catalogo").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  });

  $$(".view-toggle button").forEach((b) =>
    b.addEventListener("click", () => {
      state.view = b.dataset.view;
      $$(".view-toggle button").forEach((x) => {
        x.classList.toggle("is-active", x === b);
        x.setAttribute("aria-pressed", String(x === b));
      });
      render();
    })
  );

  function clearFilters() {
    state.brands.clear();
    state.goals.clear();
    state.onlyDeals = false;
    state.maxPrice = maxP;
    state.q = "";
    $("#searchInput").value = "";
    range.value = maxP;
    $("#priceOut").textContent = fmt(maxP);
    $$("#filters input[type=checkbox]").forEach((c) => (c.checked = false));
    render();
  }
  $("#clearFilters").addEventListener("click", clearFilters);
  $("#emptyClear").addEventListener("click", clearFilters);

  // Panel de filtros en móvil
  const filters = $("#filters");
  const openFilters = (open) => {
    filters.classList.toggle("is-open", open);
    $("#filtersToggle").setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("no-scroll", open);
    if (window.matchMedia("(max-width: 900px)").matches) $("#overlay").hidden = !open;
  };
  $("#filtersToggle").addEventListener("click", () => openFilters(!filters.classList.contains("is-open")));
  $("#filtersClose").addEventListener("click", () => openFilters(false));
  $("#applyFilters").addEventListener("click", () => openFilters(false));

  // Objetivo -> filtra catálogo
  $("#goalsGrid").addEventListener("click", (e) => {
    const b = e.target.closest("[data-goal]");
    if (!b) return;
    clearFilters();
    state.goals.add(b.dataset.goal);
    const input = $(`#goalFilters input[value="${b.dataset.goal}"]`);
    if (input) input.checked = true;
    render();
    $("#catalogo").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  });

  /* ---------------- Carrito ---------------- */
  const CART_KEY = "sm-cart-v1";
  let cart = {};
  try {
    cart = JSON.parse(localStorage.getItem(CART_KEY)) || {};
  } catch (_) {
    cart = {};
  }
  for (const id of Object.keys(cart)) if (!byId[id]) delete cart[id];

  const save = () => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (_) {}
  };

  function renderCart() {
    const ids = Object.keys(cart);
    const count = ids.reduce((s, id) => s + cart[id], 0);
    const total = ids.reduce((s, id) => s + cart[id] * byId[id].price, 0);
    $("#cartCount").textContent = count;
    $("#bottomCount").textContent = count;
    $("#cartCount").classList.toggle("is-empty", count === 0);
    $("#cartTotal").textContent = fmt(total);
    const co = $("#checkoutBtn");
    co.href = checkoutLink();
    co.classList.toggle("is-disabled", count === 0);
    co.setAttribute("aria-disabled", String(count === 0));
    $("#cartItems").innerHTML = ids.length
      ? ids
          .map((id) => {
            const p = byId[id];
            return `
        <div class="line">
          <div class="line__media">${media(p)}</div>
          <div class="line__info">
            <b>${esc(p.name)}</b>
            <small>${esc(p.brand)} · ${esc(p.flavor)}</small>
            <div class="qty">
              <button data-qty="-1" data-id="${id}" aria-label="Quitar uno">−</button>
              <span>${cart[id]}</span>
              <button data-qty="1" data-id="${id}" aria-label="Agregar uno">+</button>
            </div>
          </div>
          <div class="line__end">
            <b>${fmt(p.price * cart[id])}</b>
            <button class="link" data-remove="${id}">Eliminar</button>
          </div>
        </div>`;
          })
          .join("")
      : `<div class="drawer__empty"><p>Tu carrito está vacío.</p><a href="#ofertas" class="btn btn--ghost btn--sm" data-close-cart>Ver ofertas</a></div>`;
  }

  function add(id) {
    cart[id] = (cart[id] || 0) + 1;
    save();
    renderCart();
    toast(`Agregado: ${byId[id].name}`);
    const c = $("#cartBtn");
    c.classList.remove("bump");
    void c.offsetWidth;
    c.classList.add("bump");
  }

  const drawer = $("#cartDrawer");
  const overlay = $("#overlay");
  function openCart(open) {
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    overlay.hidden = !open;
    document.body.classList.toggle("no-scroll", open);
    if (open) $("#cartClose").focus();
  }
  $("#cartBtn").addEventListener("click", () => openCart(true));
  $("#bottomCart").addEventListener("click", () => openCart(true));
  $("#cartClose").addEventListener("click", () => openCart(false));
  overlay.addEventListener("click", () => {
    openCart(false);
    openFilters(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      openCart(false);
      openFilters(false);
    }
  });

  $("#cartItems").addEventListener("click", (e) => {
    const q = e.target.closest("[data-qty]");
    const r = e.target.closest("[data-remove]");
    if (q) {
      const id = q.dataset.id;
      cart[id] += +q.dataset.qty;
      if (cart[id] <= 0) delete cart[id];
    } else if (r) {
      delete cart[r.dataset.remove];
    } else if (e.target.closest("[data-close-cart]")) {
      openCart(false);
      return;
    } else return;
    save();
    renderCart();
  });

  // El botón es un enlace normal: su dirección se actualiza con cada cambio del carrito
  function checkoutLink() {
    const ids = Object.keys(cart);
    if (!ids.length) return "#";
    const lines = ids.map((id) => `• ${cart[id]} x ${byId[id].name} (${byId[id].flavor}) = ${fmt(byId[id].price * cart[id])}`);
    const total = ids.reduce((s, id) => s + cart[id] * byId[id].price, 0);
    const msg = `¡Hola Suplementos Medellín! Quiero hacer este pedido:\n\n${lines.join("\n")}\n\nSubtotal: ${fmt(total)}\n(Entiendo que el envío se calcula aparte.)\n\nMi nombre:\nBarrio / ciudad:`;
    return waLink(msg);
  }
  $("#checkoutBtn").addEventListener("click", (e) => {
    if (!Object.keys(cart).length) e.preventDefault();
  });

  /* ---------------- Vista rápida ---------------- */
  const qv = $("#quickView");
  function openQuickView(id) {
    const p = byId[id];
    if (!p) return;
    const d = discount(p);
    $("#qvBody").innerHTML = `
      <div class="qv__media">${media(p)}</div>
      <div class="qv__info">
        <small class="card__brand">${esc(p.brand)} · ${esc(catLabel[p.category])}</small>
        <h3 id="qvTitle">${esc(p.name)}</h3>
        <div class="card__price card__price--lg">
          <b>${fmt(p.price)}</b>
          ${p.compareAt ? `<s>${fmt(p.compareAt)}</s>` : ""}
          ${d ? `<span class="tag">-${d}%</span>` : ""}
          ${p.offer ? `<span class="tag tag--hot">Oferta de la semana</span>` : ""}
        </div>
        <p>${esc(p.desc)}</p>
        <dl class="specs">
          <div><dt>Presentación</dt><dd>${esc(p.size)}</dd></div>
          <div><dt>Sabor</dt><dd>${esc(p.flavor)}</dd></div>
          <div><dt>Ideal para</dt><dd>${p.goals.map((g) => esc(GOALS.find((x) => x.id === g)?.label || g)).join(", ")}</dd></div>
          ${p.offerNote ? `<div><dt>Envío</dt><dd>${esc(p.offerNote)}</dd></div>` : ""}
        </dl>
        <div class="qv__actions">
          <button class="btn btn--primary" data-add="${p.id}" data-close-qv>Agregar al carrito</button>
          <a class="btn btn--ghost" target="_blank" rel="noopener" href="${waLink(`¡Hola! Me interesa: ${p.name} (${fmt(p.price)}). ¿Está disponible?`)}">Preguntar por WhatsApp</a>
        </div>
      </div>`;
    if (typeof qv.showModal === "function") qv.showModal();
    else qv.setAttribute("open", "");
  }
  const closeQv = () => (typeof qv.close === "function" ? qv.close() : qv.removeAttribute("open"));
  $("#qvClose").addEventListener("click", closeQv);
  qv.addEventListener("click", (e) => {
    if (e.target === qv) closeQv();
  });

  // Delegación global: agregar y vista rápida
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-add]");
    if (a) {
      add(a.dataset.add);
      if (a.hasAttribute("data-close-qv")) closeQv();
      return;
    }
    const q = e.target.closest("[data-qv]");
    if (q) openQuickView(q.dataset.qv);
  });

  /* ---------------- Calculadora ---------------- */
  function calc() {
    const w = Math.min(200, Math.max(35, +$("#calcWeight").value || 0));
    const f = +$("#calcActivity").value;
    const g = Math.round(w * f);
    $("#calcResult").textContent = `${g} g`;
    const scoops = Math.max(1, Math.round((g * 0.35) / 24));
    $("#calcScoops").textContent = `≈ ${scoops} servicio${scoops > 1 ? "s" : ""} de proteína + tu alimentación`;
  }
  $("#calcForm").addEventListener("input", calc);
  $("#calcForm").addEventListener("submit", (e) => e.preventDefault());
  calc();

  /* ---------------- Animaciones ---------------- */
  // Tarjeta 3D en la portada
  const heroCard = $("#heroCard");
  if (heroCard && !reduceMotion && window.matchMedia("(hover: hover)").matches) {
    heroCard.addEventListener("pointermove", (e) => {
      const r = heroCard.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      heroCard.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
    });
    heroCard.addEventListener("pointerleave", () => (heroCard.style.transform = ""));
  }

  // Aparición al hacer scroll
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.12 }
    );
    $$(".reveal").forEach((el) => io.observe(el));

    // Contadores de la portada
    const cio = new IntersectionObserver((entries) =>
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        const target = +el.dataset.count;
        const t0 = performance.now();
        const step = (t) => {
          const k = Math.min(1, (t - t0) / 1200);
          el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
          if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        cio.unobserve(el);
      })
    );
    $$("[data-count]").forEach((el) => cio.observe(el));
  } else {
    $$(".reveal").forEach((el) => el.classList.add("is-in"));
    $$("[data-count]").forEach((el) => (el.textContent = el.dataset.count));
  }

  render();
  renderCart();
})();
