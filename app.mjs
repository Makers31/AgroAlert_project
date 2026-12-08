import { DEFAULT_LISTINGS, ZONES, assessWeather, describeLeafImage, filterListings, getCalendar, inspectLeafPixels } from "./domain.mjs";

const STORAGE_KEY = "agroalert-v1";
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);

function readState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return {
      zone: ZONES[saved.zone] ? saved.zone : "centre",
      settings: { notifications: false, smsEnabled: false, phone: "", ...saved.settings },
      alerts: Array.isArray(saved.alerts) ? saved.alerts.slice(0, 20) : [],
      listings: Array.isArray(saved.listings) ? saved.listings : DEFAULT_LISTINGS,
    };
  } catch {
    return { zone: "centre", settings: { notifications: false, smsEnabled: false, phone: "" }, alerts: [], listings: DEFAULT_LISTINGS };
  }
}

const state = readState();
let selectedImage = null;
let installPrompt = null;

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    announce("Impossible d'enregistrer : vérifiez l'espace disponible sur l'appareil.");
  }
}

function announce(message) {
  const live = $("#connection-status");
  if (live) live.textContent = message;
}

function navigate(view) {
  if (!$(`#view-${view}`)) return;
  $$(".view").forEach((section) => section.classList.toggle("active", section.id === `view-${view}`));
  $$("[data-view]").forEach((button) => button.classList.toggle("active", button.dataset.view === view));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function calendarMarkup(items) {
  return items.map(({ crop, action, icon }) => `<div class="list-row"><span class="list-icon">${icon}</span><div><strong>${escapeHTML(crop)}</strong><small>${escapeHTML(action)}</small></div></div>`).join("");
}

function renderCalendar() {
  const zone = ZONES[state.zone];
  const items = getCalendar(state.zone);
  $("#calendar-zone").textContent = `${zone.name} · ${zone.city}`;
  $("#calendar-month").textContent = new Intl.DateTimeFormat("fr", { month: "long" }).format(new Date());
  $("#calendar-list").innerHTML = items.map(({ crop, action, icon }, index) => `<div class="calendar-row"><span class="calendar-number">0${index + 1}</span><span class="list-icon">${icon}</span><div><strong>${escapeHTML(crop)}</strong><small>${escapeHTML(action)}</small></div><span class="calendar-check" aria-hidden="true">○</span></div>`).join("");
  $("#home-calendar").innerHTML = calendarMarkup(items.slice(0, 2));
  $("#crop-count").textContent = "3";
  $("#next-action").textContent = items[0].crop;
}

function renderAlerts() {
  const total = state.alerts.length;
  $("#alert-count").textContent = total;
  $("#home-alert-count").textContent = total;
  $("#alert-list").innerHTML = total ? state.alerts.map(({ level, title, detail, createdAt }) => `<div class="list-row alert-row"><span class="alert-dot ${escapeHTML(level)}"></span><div><strong>${escapeHTML(title)}</strong><small>${escapeHTML(detail)}</small></div><time>${escapeHTML(createdAt)}</time></div>`).join("") : '<p class="empty-state">Aucune alerte récente. Vérifiez les conditions pour en générer une.</p>';
}

function renderMarket() {
  const listings = filterListings(state.listings, $("#market-search").value);
  $("#market-count").textContent = `${listings.length} annonce${listings.length === 1 ? "" : "s"}`;
  $("#market-list").innerHTML = listings.length ? listings.map(({ id, product, quantity, price, location, contact, owner }) => {
    const contactLink = contact ? `<a class="contact-link" href="tel:${encodeURIComponent(contact)}">Contacter le vendeur →</a>` : '<span class="muted small">Annonce exemple</span>';
    return `<article class="market-card"><div class="market-card-top"><span class="product-icon" aria-hidden="true">🌾</span><span class="market-tag">Vente directe</span>${String(id).startsWith("local-") ? `<button class="remove-listing" type="button" data-remove="${escapeHTML(id)}" aria-label="Supprimer l'annonce ${escapeHTML(product)}">×</button>` : ""}</div><h2>${escapeHTML(product)}</h2><p class="market-quantity">${escapeHTML(quantity)}</p><strong class="market-price">${Number(price).toLocaleString("fr-FR")} <small>FCFA</small></strong><div class="market-meta"><span>⌖ ${escapeHTML(location)}</span><span>${escapeHTML(owner)}</span></div>${contactLink}</article>`;
  }).join("") : '<p class="empty-state">Aucune annonce ne correspond à votre recherche.</p>';
  const featured = filterListings(state.listings, "")[0];
  $("#home-market").innerHTML = featured ? `<div class="list-row"><span class="list-icon">🌾</span><div><strong>${escapeHTML(featured.product)}</strong><small>${escapeHTML(featured.quantity)} · ${escapeHTML(featured.location)}</small></div><strong class="preview-price">${Number(featured.price).toLocaleString("fr-FR")} F</strong></div>` : '<p class="empty-state">Aucune annonce pour le moment.</p>';
}

function setZone(zoneId) {
  if (!ZONES[zoneId]) return;
  state.zone = zoneId;
  saveState();
  const zone = ZONES[zoneId];
  $("#home-zone").textContent = zone.city;
  renderCalendar();
}

function showWeatherResults(alerts) {
  $("#weather-results").innerHTML = alerts.map(({ level, title, detail }) => `<div class="weather-result ${escapeHTML(level)}"><strong>${escapeHTML(title)}</strong><p>${escapeHTML(detail)}</p></div>`).join("");
}

$("#zone").value = state.zone;
$("#home-zone").textContent = ZONES[state.zone].city;
renderCalendar();
renderAlerts();
renderMarket();

$("#settings-form").elements.notifications.checked = state.settings.notifications;
$("#settings-form").elements.smsEnabled.checked = state.settings.smsEnabled;
$("#settings-form").elements.phone.value = state.settings.phone;

$$("[data-view]").forEach((button) => button.addEventListener("click", () => navigate(button.dataset.view)));
$$("[data-goto]").forEach((button) => button.addEventListener("click", () => navigate(button.dataset.goto)));
$("#zone").addEventListener("change", (event) => setZone(event.target.value));

$("#weather-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const alerts = assessWeather(Number(form.get("temperature")), Number(form.get("rain")));
  const now = new Date();
  const timestamp = new Intl.DateTimeFormat("fr", { hour: "2-digit", minute: "2-digit" }).format(now);
  state.alerts = [...alerts.map((alert) => ({ ...alert, createdAt: timestamp, zone: state.zone })), ...state.alerts].slice(0, 20);
  saveState();
  showWeatherResults(alerts);
  renderAlerts();
  if (state.settings.notifications && "Notification" in window && Notification.permission === "granted") {
    alerts.filter(({ level }) => level === "warning" || level === "danger").forEach(({ title, detail }) => new Notification(title, { body: detail }));
  }
});

$("#settings-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  state.settings.notifications = form.has("notifications");
  state.settings.smsEnabled = form.has("smsEnabled");
  state.settings.phone = String(form.get("phone") || "").trim();
  if (state.settings.notifications && "Notification" in window && Notification.permission === "default") {
    const permission = await Notification.requestPermission();
    if (permission !== "granted") state.settings.notifications = false;
  }
  saveState();
  event.currentTarget.elements.notifications.checked = state.settings.notifications;
  announce("Préférences enregistrées sur cet appareil.");
});

$("#plant-photo").addEventListener("change", (event) => {
  const file = event.target.files?.[0];
  selectedImage = file && file.type.startsWith("image/") ? file : null;
  $("#analyze-photo").disabled = !selectedImage;
  const preview = $("#photo-preview");
  if (selectedImage) {
    preview.src = URL.createObjectURL(selectedImage);
    preview.hidden = false;
  } else {
    preview.removeAttribute("src");
    preview.hidden = true;
  }
});

$("#analyze-photo").addEventListener("click", async () => {
  if (!selectedImage) return;
  const button = $("#analyze-photo");
  button.disabled = true;
  button.textContent = "Observation en cours…";
  try {
    const bitmap = await createImageBitmap(selectedImage);
    const canvas = document.createElement("canvas");
    const scale = Math.min(1, 128 / Math.max(bitmap.width, bitmap.height));
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext("2d", { willReadFrequently: true });
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const stats = inspectLeafPixels(context.getImageData(0, 0, canvas.width, canvas.height).data);
    const result = describeLeafImage(stats, $("#symptoms").value);
    $("#diagnosis-result").className = "diagnosis-result";
    $("#diagnosis-result").innerHTML = `<span class="result-symbol" aria-hidden="true">♧</span><h3>${escapeHTML(result.title)}</h3><p>${escapeHTML(result.detail)}</p><small>Culture : ${escapeHTML($("#crop-type").value)} · Observation locale, non confirmée</small>`;
  } catch {
    $("#diagnosis-result").className = "diagnosis-result";
    $("#diagnosis-result").innerHTML = "<h3>Image impossible à analyser</h3><p>Essayez une autre photo, bien éclairée et centrée sur les feuilles.</p>";
  } finally {
    button.disabled = false;
    button.textContent = "Analyser la photo";
  }
});

$("#show-listing-form").addEventListener("click", () => {
  $("#listing-form").hidden = false;
  $("#listing-form").scrollIntoView({ behavior: "smooth", block: "start" });
  $("#listing-form").elements.product.focus();
});
$("#cancel-listing").addEventListener("click", () => { $("#listing-form").hidden = true; });
$("#listing-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const product = String(form.get("product")).trim();
  const quantity = String(form.get("quantity")).trim();
  const price = Number(form.get("price"));
  const location = String(form.get("location")).trim();
  const contact = String(form.get("contact")).trim();
  if (!product || !quantity || !location || !contact || !Number.isFinite(price) || price <= 0) return;
  state.listings.unshift({ id: `local-${crypto.randomUUID()}`, product, quantity, price, location, contact, owner: "Votre annonce" });
  saveState();
  event.currentTarget.reset();
  event.currentTarget.hidden = true;
  renderMarket();
  announce("Annonce enregistrée sur cet appareil.");
});

$("#market-search").addEventListener("input", renderMarket);
$("#market-list").addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove]");
  if (!removeButton) return;
  state.listings = state.listings.filter(({ id }) => id !== removeButton.dataset.remove);
  saveState();
  renderMarket();
});

window.addEventListener("online", () => announce("Connexion internet disponible · données locales conservées."));
window.addEventListener("offline", () => announce("Mode hors ligne · données locales disponibles."));
if (!navigator.onLine) announce("Mode hors ligne · données locales disponibles.");
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => announce("Le cache hors ligne n'a pas pu démarrer.")));
}
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  $("#install-app").hidden = false;
});
$("#install-app").addEventListener("click", async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  $("#install-app").hidden = true;
});

$("#today-label").textContent = new Intl.DateTimeFormat("fr", { weekday: "long", day: "numeric", month: "long" }).format(new Date()).toLocaleUpperCase("fr");
