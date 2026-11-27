(function () {
  "use strict";

  const config = window.BURGER_SITE;

  if (!config) {
    throw new Error("Configuração não encontrada. Confira o arquivo site.config.js.");
  }

  const formatPrice = (price) => Number(price || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
  const orderStatus = document.querySelector("#order-status");
  const cart = [];
  let analyticsReady = false;

  function announce(message) {
    orderStatus.textContent = message;
  }

  function trackEvent(name, parameters) {
    if (analyticsReady && window.gtag) {
      window.gtag("event", name, parameters || {});
    }
  }

  function loadAnalytics() {
    if (!/^G-[A-Z0-9]+$/i.test(config.analyticsMeasurementId || "")) {
      announce("O ID de analytics não está configurado corretamente.");
      return;
    }
    if (analyticsReady) return;
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(config.analyticsMeasurementId)}`;
    script.addEventListener("error", () => announce("Não foi possível carregar o serviço de analytics."));
    document.head.append(script);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", config.analyticsMeasurementId);
    analyticsReady = true;
  }

  function getAnalyticsConsent() {
    try {
      return window.localStorage.getItem("burger-site-analytics-consent");
    } catch (error) {
      announce("Não foi possível salvar sua preferência de analytics; o serviço permanecerá desativado.");
      return "unavailable";
    }
  }

  function saveAnalyticsConsent(value) {
    try {
      window.localStorage.setItem("burger-site-analytics-consent", value);
      return true;
    } catch (error) {
      announce("Não foi possível salvar sua preferência; analytics não será carregado.");
      return false;
    }
  }

  function orderMessage(itemName) {
    const message = itemName
      ? `Olá! Gostaria de pedir: ${itemName}.`
      : `Olá! Gostaria de fazer um pedido na ${config.name}.`;
    return `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
  }

  document.querySelectorAll("[data-site-name]").forEach((element) => {
    element.textContent = config.name;
  });
  document.querySelectorAll("[data-monogram]").forEach((element) => {
    element.textContent = config.monogram;
  });
  document.querySelector("[data-tagline]").textContent = config.tagline;
  document.querySelector("[data-hero-title]").innerHTML = config.heroTitle;
  document.querySelector("[data-hero-copy]").textContent = config.heroCopy;
  document.querySelector("[data-story-copy]").textContent = config.story;
  document.querySelector("[data-footer-copy]").textContent = config.footerText;
  document.title = `${config.name} — Hambúrguer artesanal em ${config.city}`;
  document.querySelector('meta[name="description"]').content =
    `${config.name}: hambúrgueres artesanais em ${config.city}. Confira o cardápio, horários e peça pelo WhatsApp.`;
  document.documentElement.style.setProperty("--accent", config.accentColor);
  document.querySelector(".hero-image").style.backgroundImage = `url("${config.heroImage}")`;
  document.querySelector(".story-photo").style.backgroundImage = `url("${config.storyImage}")`;
  document.querySelector("[data-address]").textContent =
    config.address || `Adicione o endereço da hamburgueria em ${config.city} no arquivo de configuração.`;
  document.querySelector("#current-year").textContent = new Date().getFullYear();
  document.querySelectorAll("[data-highlight]").forEach((element) => {
    element.textContent = config.highlights[Number(element.dataset.highlight)] || "";
  });
  document.querySelector("[data-demo-banner]").hidden = !config.demo;
  document.querySelector("[data-demo-note]").hidden = !config.demo;
  document.querySelector("[data-privacy-copy]").textContent = config.privacyText;

  const orderLinks = document.querySelectorAll(".order-link");
  orderLinks.forEach((link) => {
    if (config.whatsapp) {
      link.href = orderMessage();
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.addEventListener("click", () => trackEvent("whatsapp_order_click"));
    } else {
      link.href = "#cardapio";
      const label = Array.from(link.childNodes).find((node) => node.nodeType === Node.TEXT_NODE);
      if (label) label.textContent = "Ver cardápio ";
      const icon = link.querySelector("span");
      if (icon) icon.textContent = "↓";
    }
  });

  const directionsLink = document.querySelector(".directions-link");
  if (config.mapsUrl) {
    directionsLink.href = config.mapsUrl;
    directionsLink.target = "_blank";
    directionsLink.rel = "noopener noreferrer";
  } else {
    directionsLink.hidden = true;
  }

  const phoneLink = document.querySelector(".phone-link");
  if (config.phone) {
    phoneLink.href = `tel:${config.phone.replace(/[^\d+]/g, "")}`;
    phoneLink.textContent = config.phone;
    phoneLink.hidden = false;
  }
  const instagramLink = document.querySelector(".instagram-link");
  const footerInstagram = document.querySelector(".footer-instagram");
  if (config.instagram) {
    instagramLink.href = config.instagram;
    instagramLink.hidden = false;
    footerInstagram.href = config.instagram;
    footerInstagram.hidden = false;
  }

  const hoursList = document.querySelector(".hours-list");
  (config.hours || []).forEach(({ days, time }) => {
    const item = document.createElement("li");
    const dayLabel = document.createElement("span");
    const timeLabel = document.createElement("span");
    dayLabel.textContent = days;
    timeLabel.textContent = time;
    item.append(dayLabel, timeLabel);
    hoursList.append(item);
  });

  function updateOpenStatus() {
    const now = new Date();
    const currentDay = now.getDay();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const schedules = config.hours || [];
    const current = schedules.find((entry) => (entry.weekdays || []).includes(currentDay));
    const previousDay = (currentDay + 6) % 7;
    const previous = schedules.find((entry) => (entry.weekdays || []).includes(previousDay));
    const status = document.querySelector("[data-live-status]");
    const heroStatus = document.querySelector("[data-open-status]");
    let isOpen = false;
    let closesAt = "";

    if (current && current.opens && current.closes) {
      const [openHour, openMinute] = current.opens.split(":").map(Number);
      const [closeHour, closeMinute] = current.closes.split(":").map(Number);
      const openMinutes = openHour * 60 + openMinute;
      const closeMinutes = closeHour * 60 + closeMinute;
      if (closeMinutes > openMinutes && currentMinutes >= openMinutes && currentMinutes < closeMinutes) {
        isOpen = true;
        closesAt = current.closes;
      } else if (closeMinutes <= openMinutes && currentMinutes >= openMinutes) {
        isOpen = true;
        closesAt = current.closes;
      }
    }
    if (!isOpen && previous && previous.opens && previous.closes) {
      const [previousOpenHour, previousOpenMinute] = previous.opens.split(":").map(Number);
      const [previousCloseHour, previousCloseMinute] = previous.closes.split(":").map(Number);
      const previousOpen = previousOpenHour * 60 + previousOpenMinute;
      const previousClose = previousCloseHour * 60 + previousCloseMinute;
      if (previousClose <= previousOpen && currentMinutes < previousClose) {
        isOpen = true;
        closesAt = previous.closes;
      }
    }

    const message = isOpen ? `Aberto agora · fecha às ${closesAt}` : "Fechado agora · confira os horários";
    status.textContent = message;
    heroStatus.textContent = message;
    status.classList.toggle("is-open", isOpen);
    status.classList.toggle("is-closed", !isOpen);
  }
  updateOpenStatus();
  window.setInterval(updateOpenStatus, 60000);

  const deliveryInfo = document.querySelector("[data-delivery-info]");
  const deliveryAreas = document.querySelector("[data-delivery-areas]");
  const delivery = config.delivery || {};
  deliveryInfo.textContent = delivery.available
    ? `Entrega: ${formatPrice(delivery.fee)} · pedido mínimo ${formatPrice(delivery.minimum)} · previsão ${delivery.estimate}. Retirada no local disponível.`
    : "Consulte a equipe sobre entrega. Retirada no local disponível.";
  deliveryAreas.textContent = delivery.areas && delivery.areas.length
    ? `Áreas de exemplo: ${delivery.areas.join(", ")}.`
    : "Consulte a equipe para confirmar a área atendida.";

  const menuFilters = document.querySelector(".menu-filters");
  const menuGrid = document.querySelector(".menu-grid");
  const categories = ["Todos", ...new Set(config.menu.map((item) => item.category))];

  function cartLineKey(item, addons) {
    return `${item.name}|${addons.map((addon) => addon.name).sort().join(",")}`;
  }

  function addToCart(item, selectedAddons) {
    const key = cartLineKey(item, selectedAddons);
    const existing = cart.find((line) => line.key === key);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        key,
        name: item.name,
        price: Number(item.price),
        quantity: 1,
        addons: selectedAddons.map((addon) => ({ name: addon.name, price: Number(addon.price) }))
      });
    }
    trackEvent("add_to_cart", { item_name: item.name });
    renderCart();
    document.querySelector(".cart-section").scrollIntoView({ behavior: "smooth", block: "nearest" });
    announce(`${item.name} adicionado ao pedido.`);
  }

  function renderMenu(category) {
    menuGrid.replaceChildren();
    config.menu
      .filter((item) => category === "Todos" || item.category === category)
      .forEach((item) => {
        const card = document.createElement("article");
        card.className = "menu-card";

        const imageWrap = document.createElement("div");
        imageWrap.className = "menu-card-image";
        const image = document.createElement("img");
        image.src = item.image;
        image.alt = item.name;
        image.loading = "lazy";
        imageWrap.append(image);

        if (item.label) {
          const label = document.createElement("span");
          label.className = "card-label";
          label.textContent = item.label;
          imageWrap.append(label);
        }

        const details = document.createElement("div");
        details.className = "menu-card-details";
        const title = document.createElement("h3");
        title.textContent = item.name;
        const description = document.createElement("p");
        description.textContent = item.description;
        const footer = document.createElement("div");
        footer.className = "menu-card-footer";
        const price = document.createElement("span");
        price.className = "menu-price";
        price.textContent = formatPrice(item.price);
        const addButton = document.createElement("button");
        addButton.className = "add-button";
        addButton.type = "button";
        addButton.textContent = "Adicionar";
        addButton.setAttribute("aria-label", `Adicionar ${item.name} ao pedido`);
        footer.append(price, addButton);

        let addonInputs = [];
        if (item.addons && item.addons.length) {
          const addonFieldset = document.createElement("fieldset");
          addonFieldset.className = "addon-options";
          const legend = document.createElement("legend");
          legend.textContent = "Adicionais (opcional)";
          addonFieldset.append(legend);
          addonInputs = item.addons.map((addon) => {
            const label = document.createElement("label");
            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.value = addon.name;
            label.append(checkbox, document.createTextNode(`${addon.name} + ${formatPrice(addon.price)}`));
            addonFieldset.append(label);
            return checkbox;
          });
          details.append(title, description, addonFieldset, footer);
        } else {
          details.append(title, description, footer);
        }

        addButton.addEventListener("click", () => {
          const selected = (item.addons || []).filter((addon, index) => addonInputs[index] && addonInputs[index].checked);
          addToCart(item, selected);
        });
        card.append(imageWrap, details);
        menuGrid.append(card);
      });
  }

  categories.forEach((category, index) => {
    const button = document.createElement("button");
    button.className = "filter-button";
    button.type = "button";
    button.textContent = category;
    button.setAttribute("aria-pressed", index === 0 ? "true" : "false");
    button.addEventListener("click", () => {
      menuFilters.querySelectorAll(".filter-button").forEach((filter) => {
        filter.setAttribute("aria-pressed", "false");
      });
      button.setAttribute("aria-pressed", "true");
      renderMenu(category);
    });
    menuFilters.append(button);
  });
  renderMenu("Todos");

  const cartSection = document.querySelector(".cart-section");
  const cartItems = document.querySelector(".cart-items");
  const cartTotals = document.querySelector(".cart-totals");
  const fulfillmentSelect = document.querySelector(".fulfillment-select");
  const deliveryAddressField = document.querySelector(".delivery-address-field");
  if (!delivery.available) {
    fulfillmentSelect.querySelector('option[value="delivery"]').disabled = true;
    fulfillmentSelect.value = "pickup";
  }

  function renderCart() {
    cartItems.replaceChildren();
    cartSection.hidden = cart.length === 0;
    if (!cart.length) return;

    let subtotal = 0;
    cart.forEach((line) => {
      const unitPrice = line.price + line.addons.reduce((sum, addon) => sum + addon.price, 0);
      const lineTotal = unitPrice * line.quantity;
      subtotal += lineTotal;
      const item = document.createElement("li");
      item.className = "cart-item";
      const summary = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = `${line.quantity} × ${line.name}`;
      const additions = document.createElement("small");
      additions.textContent = line.addons.length ? line.addons.map((addon) => addon.name).join(", ") : "";
      const price = document.createElement("span");
      price.textContent = formatPrice(lineTotal);
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "text-button";
      remove.textContent = "Remover";
      remove.setAttribute("aria-label", `Remover ${line.name} do pedido`);
      remove.addEventListener("click", () => {
        line.quantity -= 1;
        if (line.quantity <= 0) cart.splice(cart.indexOf(line), 1);
        renderCart();
      });
      summary.append(title, additions);
      item.append(summary, price, remove);
      cartItems.append(item);
    });

    const isDelivery = fulfillmentSelect.value === "delivery";
    const fee = isDelivery && delivery.available ? Number(delivery.fee || 0) : 0;
    const minimum = isDelivery && delivery.available ? Number(delivery.minimum || 0) : 0;
    const totals = document.createElement("div");
    totals.className = "cart-total-lines";
    const subtotalLine = document.createElement("p");
    subtotalLine.append(document.createTextNode("Subtotal"), document.createTextNode(formatPrice(subtotal)));
    const feeLine = document.createElement("p");
    feeLine.append(document.createTextNode(isDelivery ? "Taxa de entrega" : "Retirada"), document.createTextNode(isDelivery ? formatPrice(fee) : "Sem taxa"));
    const totalLine = document.createElement("p");
    totalLine.className = "cart-grand-total";
    totalLine.append(document.createTextNode("Total estimado"), document.createTextNode(formatPrice(subtotal + fee)));
    totals.append(subtotalLine, feeLine, totalLine);
    cartTotals.replaceChildren(totals);
    deliveryAddressField.hidden = !isDelivery;
    document.querySelector(".checkout-button").disabled =
      isDelivery && delivery.available && subtotal < minimum;
    if (isDelivery && delivery.available && subtotal < minimum) {
      const minimumNote = document.createElement("p");
      minimumNote.className = "minimum-note";
      minimumNote.textContent = `Adicione mais ${formatPrice(minimum - subtotal)} para atingir o pedido mínimo.`;
      cartTotals.append(minimumNote);
    }
  }

  fulfillmentSelect.addEventListener("change", renderCart);
  document.querySelector(".clear-cart").addEventListener("click", () => {
    cart.splice(0, cart.length);
    renderCart();
    announce("Pedido esvaziado.");
  });
  document.querySelector(".checkout-button").addEventListener("click", () => {
    if (!config.whatsapp) {
      const notice = document.querySelector(".order-notice");
      notice.textContent = "Pedidos pelo WhatsApp ainda não estão ativados. Configure o número em site.config.js.";
      notice.hidden = false;
      return;
    }
    const isDelivery = fulfillmentSelect.value === "delivery";
    const address = document.querySelector(".delivery-address").value.trim();
    if (isDelivery && !address) {
      document.querySelector(".delivery-address").focus();
      announce("Informe o endereço para entrega.");
      return;
    }
    const lines = cart.map((line) => {
      const addons = line.addons.length ? ` (adicionais: ${line.addons.map((addon) => addon.name).join(", ")})` : "";
      return `${line.quantity}x ${line.name}${addons} — ${formatPrice((line.price + line.addons.reduce((sum, addon) => sum + addon.price, 0)) * line.quantity)}`;
    });
    const subtotal = cart.reduce((sum, line) =>
      sum + (line.price + line.addons.reduce((addonSum, addon) => addonSum + addon.price, 0)) * line.quantity, 0);
    const fee = isDelivery && delivery.available ? Number(delivery.fee || 0) : 0;
    const notes = document.querySelector(".order-notes").value.trim();
    const message = [
      `Olá! Gostaria de fazer um pedido na ${config.name}:`,
      ...lines,
      `Subtotal: ${formatPrice(subtotal)}`,
      isDelivery ? `Entrega: ${formatPrice(fee)}` : "Retirada no local",
      `Total estimado: ${formatPrice(subtotal + fee)}`,
      isDelivery ? `Endereço: ${address}` : "",
      notes ? `Observações: ${notes}` : ""
    ].filter(Boolean).join("\n");
    trackEvent("whatsapp_order_click", { value: subtotal + fee, currency: "BRL" });
    window.open(`https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  });

  const promoGrid = document.querySelector(".promo-grid");
  (config.promotions || []).forEach((promotion) => {
    const card = document.createElement("article");
    card.className = "promo-card";
    const badge = document.createElement("span");
    badge.className = "promo-badge";
    badge.textContent = promotion.badge || "Oferta";
    const title = document.createElement("h3");
    title.textContent = promotion.title;
    const description = document.createElement("p");
    description.textContent = promotion.description;
    card.append(badge, title, description);
    if (promotion.price !== null && promotion.price !== undefined) {
      const price = document.createElement("strong");
      price.textContent = formatPrice(promotion.price);
      card.append(price);
    }
    if (promotion.code) {
      const code = document.createElement("small");
      code.textContent = `Código: ${promotion.code}`;
      card.append(code);
    }
    promoGrid.append(card);
  });

  const reviewsGrid = document.querySelector(".reviews-grid");
  (config.reviews || []).forEach((review) => {
    const card = document.createElement("article");
    card.className = "review-card";
    const stars = document.createElement("p");
    stars.className = "review-stars";
    stars.textContent = `${"★".repeat(Math.max(0, Math.min(5, Number(review.rating) || 0)))}${"☆".repeat(5 - Math.max(0, Math.min(5, Number(review.rating) || 0)))}`;
    stars.setAttribute("aria-label", `Avaliação: ${review.rating} de 5 estrelas`);
    const quote = document.createElement("blockquote");
    quote.textContent = `“${review.text}”`;
    const reviewer = document.createElement("p");
    reviewer.className = "reviewer-name";
    reviewer.textContent = review.name;
    card.append(stars, quote, reviewer);
    reviewsGrid.append(card);
  });

  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: config.name,
    servesCuisine: "Hambúrgueres",
    address: {
      "@type": "PostalAddress",
      streetAddress: config.address || undefined,
      addressLocality: config.city.split(",")[0].trim(),
      addressCountry: "BR"
    },
    telephone: config.phone || undefined,
    url: window.location.href.split("#")[0]
  };
  const structuredData = document.createElement("script");
  structuredData.type = "application/ld+json";
  structuredData.textContent = JSON.stringify(localBusiness);
  document.head.append(structuredData);

  const consentBanner = document.querySelector("[data-consent-banner]");
  if (/^G-[A-Z0-9]+$/i.test(config.analyticsMeasurementId || "")) {
    const consent = getAnalyticsConsent();
    if (consent === "accepted") loadAnalytics();
    else if (!consent) consentBanner.hidden = false;
  }
  document.querySelector(".consent-accept").addEventListener("click", () => {
    if (!saveAnalyticsConsent("accepted")) return;
    consentBanner.hidden = true;
    loadAnalytics();
  });
  document.querySelector(".consent-reject").addEventListener("click", () => {
    if (!saveAnalyticsConsent("rejected")) return;
    consentBanner.hidden = true;
  });

  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector("#main-nav");
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    mainNav.classList.toggle("is-open", !expanded);
  });
  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      mainNav.classList.remove("is-open");
    });
  });
})();
