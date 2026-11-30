const categories = [
  { name: "Home", icon: "⌂", color: "#6ea8ff", description: "Every service on this colourful desk, ready to open." },
  { name: "Education", icon: "▤", color: "#3ee7ff", description: "Results, boards, certificates and student portals." },
  { name: "Kerala Government", icon: "⌂", color: "#25d366", description: "Kerala government portals and citizen services." },
  { name: "Central Government", icon: "▦", color: "#a78bfa", description: "National services and central government sites." },
  { name: "Vehicle & Transport", icon: "▰", color: "#ffc857", description: "Licence, registration, challan and transport." },
  { name: "Tools", icon: "⚙", color: "#6ea8ff", description: "Everyday utilities for the counter." },
  { name: "Others", icon: "✧", color: "#ff6bb5", description: "Social, chat and other frequent destinations." }
];

const categoryStyles = {
  "Home": { color: "#6ea8ff" },
  "Education": { color: "#3ee7ff" },
  "Kerala Government": { color: "#25d366" },
  "Central Government": { color: "#a78bfa" },
  "Vehicle & Transport": { color: "#ffc857" },
  "Tools": { color: "#60a5fa" },
  "Others": { color: "#ff6bb5" }
};

const sideNav = document.getElementById("sideNav");
const linkGrid = document.getElementById("linkGrid");
const searchInput = document.getElementById("searchInput");
const clearSearch = document.getElementById("clearSearch");
const categorySearchInput = document.getElementById("categorySearchInput");
const clearCategorySearch = document.getElementById("clearCategorySearch");
const categorySearchHint = document.getElementById("categorySearchHint");
const categoryChips = document.getElementById("categoryChips");
const currentSection = document.getElementById("currentSection");
const sectionTitle = document.getElementById("sectionTitle");
const sectionDescription = document.getElementById("sectionDescription");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const sidebar = document.getElementById("sidebar");
let activeCategory = "Home";

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function safeUrl(url) {
  try {
    const parsed = new URL(url);
    return ["http:", "https:"].includes(parsed.protocol) ? parsed.href : null;
  } catch {
    return null;
  }
}

function linkMatches(link, query) {
  if (!query) return true;
  const siteNames = (link.links || []).map(site => site.title || "");
  const haystack = [
    link.title, link.category, link.description, ...(link.keywords || []), ...siteNames
  ].join(" ").toLocaleLowerCase();
  return query.trim().toLocaleLowerCase().split(/\s+/).every(term => haystack.includes(term));
}

function getVisibleLinks() {
  const globalQuery = searchInput.value.trim();
  const categoryQuery = categorySearchInput.value.trim();
  const query = globalQuery || categoryQuery;
  const isGlobalSearching = globalQuery.length > 0;
  return quickLinks.filter(link => {
    const categoryMatch = activeCategory === "Home" || link.category === activeCategory;
    return (isGlobalSearching || categoryMatch) && linkMatches(link, query);
  });
}

function renderNavigation() {
  sideNav.innerHTML = categories.map(category => {
    const count = category.name === "Home" ? quickLinks.length : quickLinks.filter(link => link.category === category.name).length;
    return `<button class="nav-item ${activeCategory === category.name ? "active" : ""}" data-category="${escapeHtml(category.name)}">
      <span class="nav-icon">${escapeHtml(category.icon)}</span>
      <span class="nav-name">${escapeHtml(category.name)}</span>
      <span class="nav-count">${count}</span>
    </button>`;
  }).join("");
  categoryChips.innerHTML = categories.map(category =>
    `<button class="category-chip ${activeCategory === category.name ? "active" : ""}" data-category="${escapeHtml(category.name)}">${escapeHtml(category.name)}</button>`
  ).join("");
}

function renderLinks() {
  const globalQuery = searchInput.value.trim();
  const categoryQuery = categorySearchInput.value.trim();
  const links = getVisibleLinks();
  const isGlobalSearching = globalQuery.length > 0;
  const isCategorySearching = !isGlobalSearching && categoryQuery.length > 0;
  currentSection.textContent = isGlobalSearching ? "Search" : activeCategory;
  const current = categories.find(item => item.name === activeCategory);
  sectionTitle.textContent = isGlobalSearching
    ? `Results for “${globalQuery}”`
    : isCategorySearching
      ? `${activeCategory}`
      : (activeCategory === "Home" ? "All services" : activeCategory);
  sectionDescription.textContent = isGlobalSearching
    ? "Matching boxes across every category."
    : isCategorySearching
      ? `Filtered inside ${activeCategory}.`
      : (current ? current.description : "Choose a category or search for a service.");
  resultCount.textContent = String(links.length);
  clearSearch.hidden = !globalQuery;
  clearCategorySearch.hidden = !categoryQuery;
  categorySearchInput.placeholder = activeCategory === "Home" ? "Filter the whole desk..." : `Filter ${activeCategory}...`;
  categorySearchHint.textContent = activeCategory === "Home"
    ? "Showing every service"
    : `Only ${activeCategory}`;
  emptyState.hidden = links.length !== 0;
  linkGrid.hidden = links.length === 0;
  linkGrid.innerHTML = links.map(link => {
    const styles = categoryStyles[link.category] || categoryStyles.Others;
    const serviceId = `service-${quickLinks.indexOf(link)}`;
    const sites = (link.links || []).map((site, siteIndex) => {
      const url = safeUrl(site.url);
      return `<a class="service-link ${url ? "" : "service-link-disabled"}" ${url ? `href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer"` : 'href="#" data-invalid-url="true"'}>
        <span class="service-link-number">${siteIndex + 1}</span>
        <span class="service-link-copy"><strong>${escapeHtml(site.title || `Site ${siteIndex + 1}`)}</strong><small>${url ? "Opens in a new tab" : "Fix this URL in content.js"}</small></span>
        <span class="service-link-arrow">↗</span>
      </a>`;
    }).join("");
    return `<article class="link-card service-card" style="--accent-local:${styles.color}">
      <button class="link-card-toggle" type="button" data-service-toggle="${serviceId}" aria-expanded="false" aria-controls="${serviceId}-links">
        <span class="link-card-top"><span class="link-icon">${escapeHtml(link.icon || "↗")}</span><span class="external-icon service-chevron">⌄</span></span>
        <h3>${escapeHtml(link.title)}</h3>
        <p>${escapeHtml(link.description || "Choose a website below.")}</p>
        <span class="link-card-bottom"><span class="link-category">${escapeHtml(link.category)}</span><span class="link-open-label">${((link.links || []).length)} link${(link.links || []).length === 1 ? "" : "s"}</span></span>
      </button>
      <div class="service-links" id="${serviceId}-links" hidden>${sites || '<p class="service-no-links">No websites yet. Add them in content.js.</p>'}</div>
    </article>`;
  }).join("");
}

function setCategory(name) {
  if (!categories.some(category => category.name === name)) return;
  activeCategory = name;
  searchInput.value = "";
  categorySearchInput.value = "";
  renderNavigation();
  renderLinks();
  sidebar.classList.remove("open");
}

sideNav.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (button) setCategory(button.dataset.category);
});
categoryChips.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (button) setCategory(button.dataset.category);
});
linkGrid.addEventListener("click", event => {
  const toggle = event.target.closest("[data-service-toggle]");
  if (toggle) {
    const panel = document.getElementById(`${toggle.dataset.serviceToggle}-links`);
    const card = toggle.closest(".service-card");
    const isOpening = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(isOpening));
    panel.hidden = !isOpening;
    card.classList.toggle("is-expanded", isOpening);
    const label = toggle.querySelector(".link-open-label");
    if (label) label.textContent = isOpening ? "Hide" : `${panel.querySelectorAll(".service-link").length} link${panel.querySelectorAll(".service-link").length === 1 ? "" : "s"}`;
    return;
  }
  const invalid = event.target.closest("[data-invalid-url]");
  if (invalid) {
    event.preventDefault();
    showToast("This link needs a valid URL in content.js.");
  }
});
searchInput.addEventListener("input", renderLinks);
clearSearch.addEventListener("click", () => { searchInput.value = ""; renderLinks(); searchInput.focus(); });
categorySearchInput.addEventListener("input", renderLinks);
clearCategorySearch.addEventListener("click", () => { categorySearchInput.value = ""; renderLinks(); categorySearchInput.focus(); });
document.getElementById("resetSearch").addEventListener("click", () => {
  searchInput.value = "";
  categorySearchInput.value = "";
  setCategory("Home");
});
document.getElementById("brandHome").addEventListener("click", event => {
  event.preventDefault();
  searchInput.value = "";
  setCategory("Home");
  window.scrollTo({ top: 0, behavior: "smooth" });
});
document.getElementById("menuToggle").addEventListener("click", () => sidebar.classList.toggle("open"));
document.querySelectorAll("[data-tool]").forEach(button => {
  button.addEventListener("click", () => {
    const target = button.dataset.tool === "whatsapp" ? document.getElementById("whatsappPanel") : document.getElementById("profilePanel");
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    const field = button.dataset.tool === "whatsapp" ? document.getElementById("phoneInput") : document.getElementById("profileInput");
    setTimeout(() => field.focus({ preventScroll: true }), 350);
    sidebar.classList.remove("open");
  });
});
document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === "Escape") {
    if (document.activeElement === searchInput) { searchInput.value = ""; renderLinks(); searchInput.blur(); }
    if (document.activeElement === categorySearchInput) { categorySearchInput.value = ""; renderLinks(); categorySearchInput.blur(); }
    sidebar.classList.remove("open");
  }
});

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 3200);
}

function normalizePhone(raw) {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.length === 10) digits = "91" + digits;
  else if (digits.length === 11 && digits.startsWith("0")) digits = "91" + digits.slice(1);
  if (digits.length < 10 || digits.length > 15) return null;
  if (digits.startsWith("0")) return null;
  return digits;
}

document.getElementById("whatsappForm").addEventListener("submit", event => {
  event.preventDefault();
  const phone = normalizePhone(document.getElementById("phoneInput").value.trim());
  const feedback = document.getElementById("whatsappFeedback");
  if (!phone) {
    feedback.textContent = "Enter a valid mobile number. Include country code if needed.";
    return;
  }
  const message = document.getElementById("messageInput").value.trim();
  const url = "https://wa.me/" + phone + (message ? "?text=" + encodeURIComponent(message) : "");
  feedback.textContent = "";
  window.open(url, "_blank", "noopener,noreferrer");
  showToast("WhatsApp opened. Review the chat and press Send yourself.");
});

const profileOptions = {
  linkedin: { label: "Username or profile URL", placeholder: "username or linkedin.com/in/username", hint: "Handle or full LinkedIn URL." },
  facebook: { label: "Username or profile URL", placeholder: "username or facebook.com/username", hint: "Facebook username or full URL." },
  instagram: { label: "Username or profile URL", placeholder: "username or @username", hint: "Instagram handle. @ is optional." },
  x: { label: "Username or profile URL", placeholder: "username or @username", hint: "X username. @ is optional." },
  youtube: { label: "Channel handle or URL", placeholder: "@channel or youtube.com/@channel", hint: "YouTube handle or channel URL." },
  email: { label: "Email address", placeholder: "customer@example.com", hint: "Opens the email app on this computer." },
  website: { label: "Website URL", placeholder: "https://example.com", hint: "Full website URL works best." }
};
const platformSelect = document.getElementById("platformSelect");
const profileInput = document.getElementById("profileInput");
const profileInputLabel = document.getElementById("profileInputLabel");
const profileHint = document.getElementById("profileHint");

function updateProfileFields() {
  const option = profileOptions[platformSelect.value];
  profileInputLabel.textContent = option.label;
  profileInput.placeholder = option.placeholder;
  profileHint.textContent = option.hint;
  profileInput.value = "";
  document.getElementById("profileFeedback").textContent = "";
}
platformSelect.addEventListener("change", updateProfileFields);

function makeProfileUrl(platform, raw) {
  const value = raw.trim();
  if (!value) return null;
  if (platform === "email") {
    const email = value.replace(/^mailto:/i, "");
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "mailto:" + email : null;
  }
  if (platform === "website") {
    const withProtocol = /^https?:\/\//i.test(value) ? value : "https://" + value;
    try {
      const parsed = new URL(withProtocol);
      return ["http:", "https:"].includes(parsed.protocol) && parsed.hostname.includes(".") ? parsed.href : null;
    } catch { return null; }
  }
  const direct = /^https?:\/\//i.test(value) ? safeUrl(value) : null;
  if (direct) return direct;
  const handle = value.replace(/^@/, "").replace(/^\/+|\/+$/g, "");
  if (!handle || /\s/.test(handle)) return null;
  const enc = encodeURIComponent(handle);
  const roots = {
    linkedin: "https://www.linkedin.com/in/",
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    x: "https://x.com/",
    youtube: "https://www.youtube.com/@"
  };
  if (platform === "youtube" && handle.startsWith("@")) return "https://www.youtube.com/" + enc;
  return roots[platform] ? roots[platform] + enc : null;
}

document.getElementById("profileForm").addEventListener("submit", event => {
  event.preventDefault();
  const platform = platformSelect.value;
  const url = makeProfileUrl(platform, profileInput.value);
  const feedback = document.getElementById("profileFeedback");
  if (!url) {
    feedback.textContent = platform === "email" ? "Enter a valid email address." : "Enter a valid handle or URL.";
    return;
  }
  feedback.textContent = "";
  if (url.startsWith("mailto:")) window.location.href = url;
  else window.open(url, "_blank", "noopener,noreferrer");
  showToast("Opened. Availability depends on the platform.");
});

const THEME_KEY = "nexia-desk-theme";
const themeToggle = document.getElementById("themeToggle");
const themeToggleLabel = document.getElementById("themeToggleLabel");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme) {
  const next = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
  if (themeColorMeta) themeColorMeta.setAttribute("content", next === "light" ? "#e8edff" : "#07091a");
  const isLight = next === "light";
  themeToggle.setAttribute("aria-pressed", String(isLight));
  themeToggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
  themeToggleLabel.textContent = isLight ? "Light" : "Dark";
}

applyTheme(document.documentElement.getAttribute("data-theme") || "dark");
themeToggle.addEventListener("click", () => {
  applyTheme(document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light");
});

function tickClock() {
  const now = new Date();
  const timeEl = document.getElementById("clockTime");
  const dateEl = document.getElementById("clockDate");
  const greetEl = document.getElementById("greeting");
  if (timeEl) timeEl.textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  if (dateEl) dateEl.textContent = now.toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" });
  if (greetEl) {
    const hour = now.getHours();
    greetEl.textContent = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  }
}
tickClock();
setInterval(tickClock, 30000);

renderNavigation();
renderLinks();
