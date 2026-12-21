/**
 * Modal de Checkout Compartido — Códex Médicus
 * Uso en cualquier landing: window.openCodexCheckout("volumen-1", true/false)
 */
(function () {
  let state = { product: null, tier: "BASE", methodId: null };
  let overlay = null;

  function ensureModal() {
    if (overlay) return overlay;
    overlay = document.createElement("div");
    overlay.className = "cm-modal-overlay";
    overlay.innerHTML = `
      <div class="cm-modal" role="dialog" aria-modal="true">
        <button class="cm-close" aria-label="Cerrar">&times;</button>
        <div class="cm-eyebrow">Checkout Directo · Sin Comisiones</div>
        <h2 id="cm-title"></h2>
        <div class="cm-summary">
          <span id="cm-tier-label"></span>
          <span class="cm-price" id="cm-price"></span>
        </div>
        <div class="cm-tabs" id="cm-tabs"></div>
        <div class="cm-panel" id="cm-panel"></div>
        <form class="cm-form" id="cm-form">
          <label for="cm-name">Tu nombre</label>
          <input id="cm-name" required placeholder="Ej: María Pérez">
          <label for="cm-holder">Titular que realiza el pago</label>
          <input id="cm-holder" required placeholder="Nombre en el banco / Binance / PayPal">
          <label for="cm-email">Tu correo electrónico</label>
          <input id="cm-email" type="email" required placeholder="correo@ejemplo.com">
          <label for="cm-ref">Últimos dígitos / ID de referencia</label>
          <input id="cm-ref" required placeholder="Ej: 4821">
          <button type="submit" class="cm-submit">Enviar comprobante</button>
        </form>
      </div>
    `;
    document.body.appendChild(overlay);

    overlay.querySelector(".cm-close").onclick = () => overlay.classList.remove("open");
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) overlay.classList.remove("open");
    });

    overlay.querySelector("#cm-form").addEventListener("submit", handleSubmit);
    return overlay;
  }

  function renderMethod(methodId) {
    state.methodId = methodId;
    const methods = window.PAYMENT_CONFIG.methods;
    const active = methods.find((m) => m.id === methodId) || methods[0];

    const tabsEl = overlay.querySelector("#cm-tabs");
    tabsEl.innerHTML = "";
    methods.forEach((m) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "cm-tab" + (m.id === active.id ? " active" : "");
      b.textContent = m.label;
      b.onclick = () => renderMethod(m.id);
      tabsEl.appendChild(b);
    });

    const panel = overlay.querySelector("#cm-panel");
    panel.innerHTML = active.fields.map((f) => `
      <div class="cm-field-row">
        <div>
          <div class="cm-field-label">${f.label}</div>
          <div class="cm-field-val">${f.value}</div>
        </div>
        <button type="button" class="cm-copy" data-copy="${f.value}">Copiar</button>
      </div>
    `).join("") + `<p class="cm-note">${active.note || ""}</p>`;

    panel.querySelectorAll(".cm-copy").forEach((btn) => {
      btn.onclick = async () => {
        await navigator.clipboard.writeText(btn.dataset.copy);
        btn.textContent = "Copiado";
        setTimeout(() => (btn.textContent = "Copiar"), 1400);
      };
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const p = state.product;
    const total = state.tier === "FULL" ? p.priceBase + p.priceBump : p.priceBase;
    const name = overlay.querySelector("#cm-name").value.trim();
    const holder = overlay.querySelector("#cm-holder").value.trim();
    const email = overlay.querySelector("#cm-email").value.trim();
    const ref = overlay.querySelector("#cm-ref").value.trim();
    const method = (window.PAYMENT_CONFIG.methods.find((m) => m.id === state.methodId) || {}).label || state.methodId;

    const msg =
      `PEDIDO CODEX MEDICUS\n` +
      `Producto: ${p.slug} [${state.tier}]\n` +
      `Título: ${p.title}\n` +
      `Total: $${total} USD\n` +
      `Método: ${method}\n` +
      `Nombre: ${name}\n` +
      `Titular: ${holder}\n` +
      `Correo: ${email}\n` +
      `Ref: ${ref}`;

    const wa = (window.PAYMENT_CONFIG.whatsapp || "").replace(/\D/g, "");
    if (wa) {
      window.open(`https://wa.me/${wa}?text=${encodeURIComponent(msg)}`, "_blank");
    } else {
      const subject = encodeURIComponent(`Pedido ${p.slug} [${state.tier}] — ${name}`);
      window.location.href = `mailto:${window.PAYMENT_CONFIG.email}?subject=${subject}&body=${encodeURIComponent(msg)}`;
    }
  }

  window.openCodexCheckout = function (slug, includeBump = false) {
    const p = (window.CATALOG.products || []).find((x) => x.slug === slug);
    if (!p) return alert("Producto no encontrado.");
    ensureModal();
    state.product = p;
    state.tier = includeBump ? "FULL" : "BASE";
    const total = includeBump ? p.priceBase + p.priceBump : p.priceBase;

    overlay.querySelector("#cm-title").textContent = p.title;
    overlay.querySelector("#cm-tier-label").textContent = includeBump ? "Nivel FULL (con extra incluido)" : "Nivel BASE";
    overlay.querySelector("#cm-price").textContent = `$${total} USD`;

    renderMethod(window.PAYMENT_CONFIG.methods[0].id);
    overlay.classList.add("open");
  };
})();
