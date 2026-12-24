(() => {
  "use strict";

  const { STORE, PRODUCTS } = window;
  const fmt = (n) => "$" + Math.round(n).toLocaleString("es-CO");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const wa = (text) => `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(text)}`;

  // Enlaces generales de WhatsApp
  document.querySelectorAll(".js-wa").forEach((a) => {
    a.href = wa("¡Hola Suplementos Medellín! Quiero información sobre sus productos.");
  });

  // Tarjeta de producto: foto, nombre, precio y botón de comprar siempre visible
  const card = (p) => `
    <article class="card">
      <div class="card__img">
        <img src="${esc(p.image)}" alt="${esc(p.name)}" width="720" height="720" loading="lazy" />
        ${p.withCreatine ? '<span class="tag">Incluye creatina</span>' : ""}
      </div>
      <div class="card__body">
        <small>${esc(p.brand)}</small>
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.detail)}</p>
        <b class="price">${fmt(p.price)}</b>
        <a class="btn btn--buy" target="_blank" rel="noopener"
           href="${wa(`¡Hola! Quiero comprar: ${p.name} (${fmt(p.price)}). ¿Está disponible?`)}">Comprar</a>
      </div>
    </article>`;

  document.querySelectorAll("[data-segment]").forEach((grid) => {
    grid.innerHTML = PRODUCTS.filter((p) => p.segment === grid.dataset.segment).map(card).join("");
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
