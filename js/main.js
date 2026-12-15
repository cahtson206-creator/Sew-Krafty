/* ============================================================
   SEW KRAFTY — main.js
   ------------------------------------------------------------
   EDIT THIS CONFIG BLOCK FIRST.
   Every WhatsApp link, phone link, email link, social link and
   the order form read from here, so you only edit one place.
   ============================================================ */

const CONFIG = {
  // Full international WhatsApp number: country code + number, digits only.
  // Papua New Guinea country code is 675.
  whatsappNumber: "67578178024",

  // How the phone number is shown on the page.
  phoneDisplay: "78178024",

  // PLACEHOLDER EMAIL — replace with the real business email before publishing.
  email: "hello@sewkrafty.com",

  // Add full profile URLs when they are ready. Leave "" to hide a link automatically.
  socials: {
    facebook: "",
    instagram: "",
    tiktok: ""
  },

  // Used when a WhatsApp button does not provide its own message.
  defaultMessage: "Hello SEW KRAFTY, I would like to enquire about an order."
};

/* ============================================================
   Everything below is site behaviour. No editing usually needed.
   ============================================================ */

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Config-driven links ---------- */
function whatsappUrl(message) {
  const text = message || CONFIG.defaultMessage;
  return "https://wa.me/" + CONFIG.whatsappNumber + "?text=" + encodeURIComponent(text);
}

function telUrl() {
  return "tel:+" + CONFIG.whatsappNumber;
}

function mailtoUrl(subject, body) {
  let url = "mailto:" + CONFIG.email;
  const params = [];
  if (subject) params.push("subject=" + encodeURIComponent(subject));
  if (body) params.push("body=" + encodeURIComponent(body));
  if (params.length) url += "?" + params.join("&");
  return url;
}

function initConfigLinks() {
  document.querySelectorAll("[data-wa]").forEach((link) => {
    link.setAttribute("href", whatsappUrl(link.dataset.waMessage));
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  });

  document.querySelectorAll("[data-phone-display]").forEach((el) => {
    el.textContent = CONFIG.phoneDisplay;
  });

  document.querySelectorAll("[data-phone-link]").forEach((link) => {
    link.setAttribute("href", telUrl());
  });

  document.querySelectorAll("[data-email-display]").forEach((el) => {
    el.textContent = CONFIG.email;
  });

  document.querySelectorAll("[data-email-link]").forEach((link) => {
    link.setAttribute("href", mailtoUrl("Enquiry from the SEW KRAFTY website", ""));
  });

  const socialList = document.querySelector("[data-social-list]");
  const socialNote = document.querySelector("[data-social-note]");
  let hasSocial = false;

  document.querySelectorAll("[data-social-item]").forEach((item) => {
    const key = item.dataset.socialItem;
    const url = CONFIG.socials[key];
    const link = item.querySelector("[data-social]");

    if (url && url.trim() && link) {
      link.setAttribute("href", url.trim());
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
      item.hidden = false;
      hasSocial = true;
    } else {
      item.hidden = true;
    }
  });

  if (socialList) socialList.hidden = !hasSocial;
  if (socialNote) socialNote.hidden = hasSocial;
}

/* ---------- Header state, floating button, year ---------- */
function initChrome() {
  const header = document.getElementById("site-header");
  const fab = document.getElementById("wa-fab");

  const onScroll = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
    if (fab) fab.classList.toggle("is-visible", window.scrollY > 240);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
}

/* ---------- Mobile menu ---------- */
function initMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("primary-nav");
  if (!toggle || !nav) return;

  const main = document.getElementById("main");
  const footer = document.querySelector(".site-footer");

  const setPageInert = (isInert) => {
    [main, footer].forEach((el) => {
      if (!el) return;
      if (isInert) el.setAttribute("inert", "");
      else el.removeAttribute("inert");
    });
  };

  const closeMenu = (restoreFocus) => {
    if (!nav.classList.contains("is-open")) return;
    nav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    setPageInert(false);
    if (restoreFocus) toggle.focus();
  };

  const openMenu = () => {
    nav.classList.add("is-open");
    document.body.classList.add("menu-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close menu");
    setPageInert(true);
    const firstLink = nav.querySelector(".nav__link");
    if (firstLink) window.setTimeout(() => firstLink.focus(), 120);
  };

  toggle.addEventListener("click", () => {
    if (nav.classList.contains("is-open")) closeMenu(true);
    else openMenu();
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => closeMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      closeMenu(true);
    }
  });

  const desktop = window.matchMedia("(min-width: 1000px)");
  const onChange = (event) => {
    if (event.matches) closeMenu(false);
  };
  if (typeof desktop.addEventListener === "function") desktop.addEventListener("change", onChange);
  else if (typeof desktop.addListener === "function") desktop.addListener(onChange);
}

/* ---------- Active navigation highlighting ---------- */
function initActiveNav() {
  const links = Array.from(document.querySelectorAll(".nav__link"));
  if (!links.length || !("IntersectionObserver" in window)) return;

  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  let current = null;

  const setActive = (id) => {
    if (id === current) return;
    current = id;
    links.forEach((link) => {
      if (link.getAttribute("href") === "#" + id) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: "-42% 0px -50% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ---------- Portfolio filter ---------- */
function initPortfolio() {
  const tiles = Array.from(document.querySelectorAll(".tile"));
  const buttons = Array.from(document.querySelectorAll(".filter"));
  const status = document.querySelector(".gallery__status");
  if (!tiles.length || !buttons.length) return;

  const applyFilter = (filter) => {
    let visible = 0;

    tiles.forEach((tile) => {
      const categories = (tile.dataset.category || "").split(/\s+/);
      const show = filter === "all" || categories.includes(filter);
      tile.hidden = !show;
      if (show) visible += 1;
    });

    buttons.forEach((button) => {
      const active = button.dataset.filter === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    if (status) {
      status.textContent = visible === 1 ? "Showing 1 piece" : "Showing " + visible + " pieces";
    }
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => applyFilter(button.dataset.filter));
  });

  applyFilter("all");
}

/* ---------- Lightbox ---------- */
function initLightbox() {
  const dialog = document.getElementById("lightbox");
  if (!dialog) return;

  const art = dialog.querySelector("[data-lightbox-art]");
  const titleEl = dialog.querySelector("[data-lightbox-title]");
  const catEl = dialog.querySelector("[data-lightbox-cat]");
  const countEl = dialog.querySelector("[data-lightbox-count]");
  const prevBtn = dialog.querySelector("[data-lightbox-prev]");
  const nextBtn = dialog.querySelector("[data-lightbox-next]");
  const closeButtons = dialog.querySelectorAll("[data-lightbox-close]");
  const tiles = Array.from(document.querySelectorAll(".tile"));
  const supportsModal = typeof dialog.showModal === "function";

  let items = [];
  let index = 0;

  const visibleTiles = () => tiles.filter((tile) => !tile.hidden);

  const render = () => {
    const tile = items[index];
    if (!tile || !art) return;

    const sourceArt = tile.querySelector(".tile__art");
    const title = tile.querySelector(".tile__title");
    const category = tile.querySelector(".tile__cat");
    const number = tile.querySelector(".tile__num");

    art.querySelectorAll("svg, img, .lightbox__num").forEach((node) => node.remove());

    if (number) {
      const num = document.createElement("span");
      num.className = "lightbox__num";
      num.setAttribute("aria-hidden", "true");
      num.textContent = number.textContent;
      art.appendChild(num);
    }

    const visual = sourceArt ? sourceArt.querySelector("svg, img") : null;
    if (visual) art.appendChild(visual.cloneNode(true));

    if (titleEl) titleEl.textContent = title ? title.textContent : "";
    if (catEl) catEl.textContent = category ? category.textContent : "";
    if (countEl) countEl.textContent = index + 1 + " of " + items.length;
  };

  const lockScroll = (lock) => {
    document.body.style.overflow = lock ? "hidden" : "";
  };

  const open = (tile) => {
    items = visibleTiles();
    index = items.indexOf(tile);
    if (index < 0) return;
    render();

    if (supportsModal && !dialog.open) {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    lockScroll(true);
  };

  const close = () => {
    if (supportsModal && dialog.open) dialog.close();
    else dialog.removeAttribute("open");
    lockScroll(false);
  };

  const step = (direction) => {
    if (!items.length) return;
    index = (index + direction + items.length) % items.length;
    render();
  };

  document.querySelectorAll("[data-lightbox]").forEach((button) => {
    button.addEventListener("click", () => {
      const tile = button.closest(".tile");
      if (tile) open(tile);
    });
  });

  closeButtons.forEach((button) => button.addEventListener("click", close));

  if (prevBtn) prevBtn.addEventListener("click", () => step(-1));
  if (nextBtn) nextBtn.addEventListener("click", () => step(1));

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) close();
  });

  dialog.addEventListener("close", () => lockScroll(false));

  document.addEventListener("keydown", (event) => {
    if (!dialog.open) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
  });

  // Fallback close for browsers without <dialog> support.
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });
}

/* ---------- FAQ accordion ---------- */
function initFaq() {
  const items = Array.from(document.querySelectorAll(".faq__item"));
  if (!items.length) return;

  const closeItem = (item) => {
    item.classList.remove("is-open");
    const trigger = item.querySelector(".faq__trigger");
    const panel = item.querySelector(".faq__panel");
    if (trigger) trigger.setAttribute("aria-expanded", "false");
    if (panel) panel.setAttribute("aria-hidden", "true");
  };

  const openItem = (item) => {
    item.classList.add("is-open");
    const trigger = item.querySelector(".faq__trigger");
    const panel = item.querySelector(".faq__panel");
    if (trigger) trigger.setAttribute("aria-expanded", "true");
    if (panel) panel.removeAttribute("aria-hidden");
  };

  items.forEach((item) => {
    const trigger = item.querySelector(".faq__trigger");
    if (!trigger) return;

    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      items.forEach(closeItem);
      if (!isOpen) openItem(item);
    });
  });
}

/* ---------- Order form ---------- */
function initOrderForm() {
  const form = document.getElementById("order-form");
  const confirmation = document.getElementById("order-confirm");
  if (!form || !confirmation) return;

  const fields = {
    name: document.getElementById("order-name"),
    phone: document.getElementById("order-phone"),
    email: document.getElementById("order-email"),
    service: document.getElementById("order-service"),
    quantity: document.getElementById("order-quantity"),
    occasion: document.getElementById("order-occasion"),
    message: document.getElementById("order-message")
  };

  const formStatus = document.getElementById("form-status");
  const summary = document.getElementById("confirm-summary");
  const confirmTitle = document.getElementById("confirm-title");
  const confirmWhatsapp = document.getElementById("confirm-whatsapp");
  const confirmEmail = document.getElementById("confirm-email");
  const editButton = document.getElementById("order-edit");
  const card = document.querySelector(".order__card");

  const errorFor = (key) => document.getElementById("err-" + key);

  const clearErrors = () => {
    Object.keys(fields).forEach((key) => {
      const field = fields[key];
      const error = errorFor(key);
      if (field) field.removeAttribute("aria-invalid");
      if (error) {
        error.hidden = true;
        error.textContent = "";
      }
    });
  };

  const setError = (key, message) => {
    const field = fields[key];
    const error = errorFor(key);
    if (field) field.setAttribute("aria-invalid", "true");
    if (error) {
      error.textContent = message;
      error.hidden = false;
    }
  };

  const validate = (values) => {
    const errors = [];
    const digitCount = values.phone.replace(/\D/g, "").length;

    if (values.name.length < 2) {
      errors.push({ key: "name", message: "Please enter your name." });
    }

    if (digitCount < 7) {
      errors.push({
        key: "phone",
        message: "Please enter a phone or WhatsApp number with at least 7 digits."
      });
    }

    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) {
      errors.push({ key: "email", message: "Please enter a valid email address, or leave this blank." });
    }

    if (!values.service) {
      errors.push({ key: "service", message: "Please choose a service." });
    }

    const quantity = Number(values.quantity);
    if (!Number.isInteger(quantity) || quantity < 1) {
      errors.push({ key: "quantity", message: "Please enter a quantity of 1 or more." });
    } else if (quantity > 10000) {
      errors.push({ key: "quantity", message: "For quantities above 10,000, please message us directly." });
    }

    return errors;
  };

  const buildMessage = (values) => {
    return [
      "NEW ORDER ENQUIRY — SEW KRAFTY",
      "",
      "Name: " + values.name,
      "Phone / WhatsApp: " + values.phone,
      "Email: " + (values.email || "Not provided"),
      "Service: " + values.service,
      "Quantity: " + values.quantity,
      "Occasion / date needed: " + (values.occasion || "Not specified"),
      "",
      "Details / measurements:",
      values.message || "No additional details provided.",
      "",
      "Sent from the SEW KRAFTY website."
    ].join("\n");
  };

  const buildSummary = (values) => {
    const rows = [
      ["Name", values.name],
      ["Phone / WhatsApp", values.phone],
      ["Email", values.email || "Not provided"],
      ["Service", values.service],
      ["Quantity", values.quantity],
      ["Occasion / date", values.occasion || "Not specified"],
      ["Details", values.message || "No additional details provided"]
    ];

    summary.innerHTML = "";
    rows.forEach(([label, value]) => {
      const row = document.createElement("div");
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      dt.textContent = label;
      dd.textContent = value;
      row.appendChild(dt);
      row.appendChild(dd);
      summary.appendChild(row);
    });
  };

  const scrollToCard = () => {
    if (!card) return;
    card.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start"
    });
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearErrors();

    const values = {
      name: fields.name ? fields.name.value.trim() : "",
      phone: fields.phone ? fields.phone.value.trim() : "",
      email: fields.email ? fields.email.value.trim() : "",
      service: fields.service ? fields.service.value : "",
      quantity: fields.quantity ? fields.quantity.value.trim() : "",
      occasion: fields.occasion ? fields.occasion.value.trim() : "",
      message: fields.message ? fields.message.value.trim() : ""
    };

    const errors = validate(values);

    if (errors.length) {
      errors.forEach((error) => setError(error.key, error.message));
      if (formStatus) {
        formStatus.textContent =
          errors.length === 1 ? "Please correct the highlighted field." : "Please correct the highlighted fields.";
      }
      const first = fields[errors[0].key];
      if (first) first.focus();
      return;
    }

    if (formStatus) formStatus.textContent = "Order summary ready.";

    const message = buildMessage(values);
    const subject = "Order enquiry — " + values.service + " — " + values.name;

    if (confirmWhatsapp) confirmWhatsapp.setAttribute("href", whatsappUrl(message));
    if (confirmEmail) confirmEmail.setAttribute("href", mailtoUrl(subject, message));

    buildSummary(values);

    form.hidden = true;
    confirmation.hidden = false;

    if (confirmTitle) {
      confirmTitle.focus({ preventScroll: true });
    }

    window.setTimeout(scrollToCard, 60);
  });

  Object.keys(fields).forEach((key) => {
    const field = fields[key];
    if (!field) return;
    const eventName = field.tagName === "SELECT" ? "change" : "input";
    field.addEventListener(eventName, () => {
      field.removeAttribute("aria-invalid");
      const error = errorFor(key);
      if (error) {
        error.hidden = true;
        error.textContent = "";
      }
    });
  });

  if (editButton) {
    editButton.addEventListener("click", () => {
      confirmation.hidden = true;
      form.hidden = false;
      if (fields.name) fields.name.focus();
      window.setTimeout(scrollToCard, 60);
    });
  }
}

/* ---------- Reveal on scroll ---------- */
function initReveal() {
  const elements = Array.from(document.querySelectorAll("[data-reveal]"));
  if (!elements.length) return;

  const showAll = () => elements.forEach((el) => el.classList.add("is-visible"));

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    showAll();
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );

  elements.forEach((el) => observer.observe(el));

  // Safety net: never leave content hidden if something goes wrong.
  window.setTimeout(showAll, 4000);
}

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initConfigLinks();
  initChrome();
  initMenu();
  initActiveNav();
  initPortfolio();
  initLightbox();
  initFaq();
  initOrderForm();
  initReveal();
});
