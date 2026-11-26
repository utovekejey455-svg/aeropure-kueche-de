const PRODUCTS = {
  "aquapure-ro-500": {
    id: "aquapure-ro-500",
    sku: "AP-DE-RO500",
    gtin: "4260789120014",
    brand: "AeroPure Küchentechnik",
    title: "AeroPure AquaPro 500™ Auftisch-Umkehrosmose-Wasserfilter & Heißwasserspender",
    shortTitle: "AeroPure AquaPro 500™ RO-Wasserfilter",
    price: 399.00,
    currency: "EUR",
    availability: "Auf Lager",
    deliveryTime: "2–4 Werktage (DHL Paket Deutschland)",
    image: "/aqua-front.webp",
    images: ["/aqua-front.webp", "/aqua-angle.webp"],
    url: "/produkt-aquapure-ro.html",
    description: "5-stufiges Umkehrosmose-Tischgerät mit UV-C-Entkeimung und 3-Sekunden-Sofortheißwasser. Keine Festwasserinstallation oder Bohrung erforderlich."
  },
  "tsunami-damast-15": {
    id: "tsunami-damast-15",
    sku: "AP-DE-TS1500",
    gtin: "4260789120045",
    brand: "AeroPure TSUNAMI Collection",
    title: "AeroPure TSUNAMI™ Collection 15-teiliges 67-Lagen VG10 Damast-Messerblock-Set",
    shortTitle: "AeroPure TSUNAMI™ 15-tlg. VG10 Damast-Set",
    price: 489.00,
    currency: "EUR",
    availability: "Auf Lager",
    deliveryTime: "2–4 Werktage (DHL Paket Deutschland)",
    image: "/tsunami-main.jpg",
    images: ["/tsunami-main.jpg", "/tsunami-set.jpg", "/tsunami-action.jpg"],
    url: "/produkt-tsunami-damast.html",
    description: "15-teiliges Meister-Damastmesserset aus 67-lagigem VG10-Stahl (60–62 HRC) mit stabilisiertem Wurzelholz & Ozean-Epoxidharz inkl. Akazienholz-Block."
  },
  "cobalt-damast-5": {
    id: "cobalt-damast-5",
    sku: "AP-DE-CB500",
    gtin: "4260789120069",
    brand: "AeroPure Manufaktur",
    title: "AeroPure Cobalt-Royal™ 5-teiliges Damast-Kochmesserset inkl. Schwarzer Leder-Rolltasche",
    shortTitle: "AeroPure Cobalt-Royal™ 5-tlg. Damast-Set",
    price: 379.00,
    currency: "EUR",
    availability: "Auf Lager",
    deliveryTime: "2–4 Werktage (DHL Paket Deutschland)",
    image: "/cobalt-main.webp",
    images: ["/cobalt-main.webp", "/cobalt-roll.webp"],
    url: "/produkt-cobalt-damast.html",
    description: "5-teiliges Torsions-Damast-Kochmesserset mit saphirblau stabilisiertem Edelholz, Olivenholz-Kropf und schwarzer Nubuk-Echtleder-Rolltasche."
  },
  "crimson-damast-5": {
    id: "crimson-damast-5",
    sku: "AP-DE-CF500",
    gtin: "4260789120052",
    brand: "AeroPure Manufaktur",
    title: "AeroPure Crimson-Forge™ 5-teiliges Handgeschmiedetes Damastmesser-Set inkl. Echtleder-Rolltasche",
    shortTitle: "AeroPure Crimson-Forge™ 5-tlg. Damast-Set",
    price: 369.00,
    currency: "EUR",
    availability: "Auf Lager",
    deliveryTime: "2–4 Werktage (DHL Paket Deutschland)",
    image: "/crimson-main.webp",
    images: ["/crimson-main.webp", "/crimson-steak.webp", "/crimson-board.webp", "/crimson-roll.webp", "/crimson-dims.webp"],
    url: "/produkt-crimson-damast.html",
    description: "5-teiliges handgeschmiedetes 256-Lagen Damastmesser-Set mit Palisander- & Purpurholzgriffen, Mosaikpin und brauner Sattelleder-Rolltasche."
  },
  "emerald-obsidian-5": {
    id: "emerald-obsidian-5",
    sku: "AP-DE-EO500",
    gtin: "4260789120076",
    brand: "AeroPure Manufaktur",
    title: "AeroPure Emerald-Obsidian™ 5-teiliges Black-Titanium Kochmesserset (Olivenholz & Smaragd-Harz)",
    shortTitle: "AeroPure Emerald-Obsidian™ 5-tlg. Messerset",
    price: 339.00,
    currency: "EUR",
    availability: "Auf Lager",
    deliveryTime: "2–4 Werktage (DHL Paket Deutschland)",
    image: "/emerald-main.webp",
    images: ["/emerald-main.webp", "/emerald-chef.webp", "/emerald-santoku.webp", "/emerald-cleaver.webp"],
    url: "/produkt-emerald-obsidian.html",
    description: "5-teiliges Profi-Kochmesserset mit mattschwarzer Antihaft-Obsidian-Titanbeschichtung und Griffen aus mediterranem Olivenholz & Smaragd-Epoxidharz."
  },
  "gefu-messerblock-pro": {
    id: "gefu-messerblock-pro",
    sku: "AP-DE-MB700",
    gtin: "4260789120021",
    brand: "AeroPure / GEFU Design Edition",
    title: "AeroPure Solingen-Edition 7-teiliges Edelstahl-Messerblock-Set inkl. Schneidebrett",
    shortTitle: "AeroPure 7-tlg. Profi-Messerblock-Set",
    price: 329.00,
    currency: "EUR",
    availability: "Auf Lager",
    deliveryTime: "2–4 Werktage (DHL Paket Deutschland)",
    image: "/knife-kitchen.webp",
    images: ["/knife-kitchen.webp", "/knife-studio.webp", "/knife-lifestyle.webp", "/knife-empty.webp"],
    url: "/produkt-messerblock-pro.html",
    description: "7-teiliges Profi-Messerset aus geschmiedetem deutschem Klingenstahl (X50CrMoV15) mit herausnehmbarem Lamelleneinsatz, Küchenschere und Schneidebrett."
  },
  "titaniumcook-pro-duo": {
    id: "titaniumcook-pro-duo",
    sku: "AP-DE-TC300",
    gtin: "4260789120038",
    brand: "TITANIUMCOOK Germany",
    title: "TITANIUMCOOK™ Master-Duo Set (2x Reintitan Grade-1 Schneidebrett XL + M)",
    shortTitle: "TITANIUMCOOK™ Grade-1 Reintitan-Set (2-tlg.)",
    price: 319.00,
    currency: "EUR",
    availability: "Auf Lager",
    deliveryTime: "2–4 Werktage (DHL Paket Deutschland)",
    image: "/titanium-board.webp",
    images: ["/titanium-board.webp"],
    url: "/produkt-titaniumcook-pro.html",
    description: "100 % medizinisches Grade-1 Reintitan-Schneidebrett-Set (XL 39 × 28 cm + M 34 × 23 cm). Frei von Mikroplastik, porenfrei antibakteriell und spülmaschinenfest."
  }
};

function formatEUR(val) {
  return val.toFixed(2).replace(".", ",") + " €";
}

function getCart() {
  try {
    return JSON.parse(localStorage.getItem("aeropure_de_cart") || "[]");
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("aeropure_de_cart", JSON.stringify(cart));
  updateCartUI();
}

function showCartToast(productTitle) {
  let toast = document.getElementById("cart-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "cart-toast";
    toast.className = "cart-toast";
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<span>✓</span> <span><strong>${productTitle}</strong> in den Warenkorb gelegt</span>`;
  toast.classList.add("show");
  document.querySelectorAll(".cart-count").forEach(el => {
    el.classList.remove("pop");
    void el.offsetWidth;
    el.classList.add("pop");
  });
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

function addToCart(productId, qty = 1, openDrawer = true) {
  const product = PRODUCTS[productId];
  if (!product) return;
  const cart = getCart();
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: product.id,
      sku: product.sku,
      title: product.shortTitle,
      price: product.price,
      image: product.image,
      url: product.url,
      qty: qty
    });
  }
  saveCart(cart);
  showCartToast(product.shortTitle);
  if (openDrawer) {
    openCartDrawer();
  }
}

function changeCartQty(productId, delta) {
  let cart = getCart();
  const idx = cart.findIndex(i => i.id === productId);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }
  saveCart(cart);
}

function openCartDrawer() {
  const drawer = document.getElementById("cart-drawer");
  const backdrop = document.getElementById("cart-backdrop");
  if (drawer && backdrop) {
    drawer.classList.add("open");
    backdrop.classList.add("open");
  }
}

function closeCartDrawer() {
  const drawer = document.getElementById("cart-drawer");
  const backdrop = document.getElementById("cart-backdrop");
  if (drawer && backdrop) {
    drawer.classList.remove("open");
    backdrop.classList.remove("open");
  }
}

function updateCartUI() {
  const cart = getCart();
  const totalCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const totalSum = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  document.querySelectorAll(".cart-count").forEach(el => {
    el.textContent = totalCount;
  });

  const bodyEl = document.getElementById("cart-drawer-items");
  const totalEl = document.getElementById("cart-drawer-total");
  const vatEl = document.getElementById("cart-drawer-vat");

  if (bodyEl) {
    if (cart.length === 0) {
      bodyEl.innerHTML = `<p style="text-align:center;color:#64748b;padding:36px 0;">Ihr Warenkorb ist derzeit leer.</p>`;
    } else {
      bodyEl.innerHTML = cart.map(item => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.title}">
          <div class="cart-item-info">
            <div class="cart-item-title"><a href="${item.url}">${item.title}</a></div>
            <div class="cart-item-price">${formatEUR(item.price)} <span style="font-size:0.75rem;color:#64748b;">inkl. MwSt.</span></div>
            <div class="cart-qty-controls">
              <button class="qty-btn" type="button" onclick="changeCartQty('${item.id}', -1)" aria-label="Menge verringern">−</button>
              <span style="font-size:0.88rem;font-weight:600;">${item.qty}</span>
              <button class="qty-btn" type="button" onclick="changeCartQty('${item.id}', 1)" aria-label="Menge erhöhen">+</button>
            </div>
          </div>
          <div style="font-weight:700;font-size:0.95rem;">${formatEUR(item.price * item.qty)}</div>
        </div>
      `).join("");
    }
  }

  if (totalEl) {
    totalEl.textContent = formatEUR(totalSum);
  }
  if (vatEl) {
    const includedVat = totalSum - (totalSum / 1.19);
    vatEl.textContent = formatEUR(includedVat);
  }

  const checkoutList = document.getElementById("checkout-items-list");
  const checkoutTotal = document.getElementById("checkout-total-amount");
  const checkoutSubtotal = document.getElementById("checkout-subtotal-amount");
  const checkoutVat = document.getElementById("checkout-vat-amount");

  if (checkoutList) {
    if (cart.length === 0) {
      checkoutList.innerHTML = `<p style="color:#64748b;padding:12px 0;">Ihr Warenkorb ist leer. <a href="/#kollektion" style="color:#0284c7;text-decoration:underline;">Jetzt Produkte auswählen</a>.</p>`;
    } else {
      checkoutList.innerHTML = cart.map(item => `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid #e2e8f0;gap:12px;">
          <div style="display:flex;align-items:center;gap:12px;">
            <img src="${item.image}" alt="${item.title}" style="width:52px;height:52px;object-fit:contain;border:1px solid #e2e8f0;border-radius:8px;padding:4px;background:#f8fafc;">
            <div>
              <div style="font-weight:700;font-size:0.9rem;">${item.title}</div>
              <div style="font-size:0.8rem;color:#64748b;">Art.-Nr.: ${item.sku} · Menge: ${item.qty}</div>
            </div>
          </div>
          <div style="font-weight:700;white-space:nowrap;">${formatEUR(item.price * item.qty)}</div>
        </div>
      `).join("");
    }
    if (checkoutSubtotal) checkoutSubtotal.textContent = formatEUR(totalSum);
    if (checkoutTotal) checkoutTotal.textContent = formatEUR(totalSum);
    if (checkoutVat) {
      const vat = totalSum - (totalSum / 1.19);
      checkoutVat.textContent = formatEUR(vat);
    }
  }
}

function switchGalleryImage(src, btnEl) {
  const mainImg = document.getElementById("pdp-main-image");
  if (mainImg) {
    mainImg.style.opacity = "0.35";
    mainImg.style.transform = "scale(0.97)";
    setTimeout(() => {
      mainImg.src = src;
      mainImg.style.opacity = "1";
      mainImg.style.transform = "scale(1)";
    }, 140);
  }
  document.querySelectorAll(".thumb-btn").forEach(b => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
}

function filterProducts(category, btnEl) {
  document.querySelectorAll(".filter-tab").forEach(b => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");

  document.querySelectorAll(".product-card[data-category]").forEach(card => {
    const cat = card.getAttribute("data-category");
    if (category === "all" || cat === category) {
      card.style.display = "flex";
      requestAnimationFrame(() => {
        card.classList.add("visible");
      });
    } else {
      card.style.display = "none";
    }
  });
}

function acceptCookies(level) {
  localStorage.setItem("aeropure_cookie_consent", level);
  const banner = document.getElementById("cookie-banner");
  if (banner) banner.classList.remove("show");
}

function initScrollReveal() {
  const els = document.querySelectorAll(".reveal, .product-card, .feature-box");
  if (!("IntersectionObserver" in window)) {
    els.forEach(el => el.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  els.forEach((el, idx) => {
    el.classList.add("reveal");
    el.style.transitionDelay = `${(idx % 3) * 75}ms`;
    observer.observe(el);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartUI();
  initScrollReveal();

  const mainImg = document.getElementById("pdp-main-image");
  if (mainImg) {
    mainImg.style.transition = "opacity 0.2s ease, transform 0.25s ease";
  }

  if (!localStorage.getItem("aeropure_cookie_consent")) {
    const banner = document.getElementById("cookie-banner");
    if (banner) banner.classList.add("show");
  }
});
