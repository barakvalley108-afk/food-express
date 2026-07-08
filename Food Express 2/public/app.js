const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

const copy = {
  en: {
    order: "Order",
    user: "User",
    admin: "Admin",
    superadmin: "Super Admin",
    restaurant: "Restaurant",
    delivery: "Delivery",
    heroTitle: "Food Express for many shops.",
    heroText: "Choose a shop, search food, pay by COD or UPI, and send the order directly to that shop.",
    shops: "Shops",
    searchShop: "Search shops",
    searchFood: "Search food",
    all: "All",
    open: "Open today",
    deliveryCharge: "Delivery charge",
    rating: "Rating",
    add: "Add",
    cart: "Your order",
    emptyCart: "Add food items from this shop to start your order.",
    subtotal: "Subtotal",
    total: "Total",
    name: "Name",
    phone: "Phone",
    address: "Delivery address",
    notes: "Notes",
    payment: "Payment",
    cod: "COD",
    upi: "UPI",
    placeOrder: "Place order",
    notifyShop: "Notify shop on WhatsApp",
    payUpi: "Pay fixed UPI amount",
    orderReceived: "Order received",
    loginTitle: "Private panel",
    username: "Username",
    password: "Password",
    login: "Login",
    logout: "Logout",
    shopList: "Shop settings",
    addShop: "Add shop",
    foodList: "Food listing",
    orders: "Orders",
    save: "Save",
    delete: "Delete",
    active: "Active",
    price: "Price",
    category: "Category",
    veg: "Veg",
    nonVeg: "Non-veg",
    addFood: "Add food",
    status: "Status",
    riderName: "Delivery person",
    riderPhone: "Delivery phone",
    update: "Update",
    noOrders: "No orders yet.",
    deliveryPanel: "Delivery panel",
    markOut: "Out for delivery",
    markDone: "Delivered",
    panelUsers: "Panel users",
    addPanelUser: "Add panel user"
  },
  hi: {
    order: "ऑर्डर",
    user: "यूजर",
    admin: "एडमिन",
    superadmin: "सुपर एडमिन",
    restaurant: "रेस्टोरेंट",
    delivery: "डिलीवरी",
    heroTitle: "कई दुकानों वाला Food Express.",
    heroText: "दुकान चुनें, खाना खोजें, COD या UPI से पे करें, और ऑर्डर सीधे उसी दुकान को भेजें।",
    shops: "दुकानें",
    searchShop: "दुकान खोजें",
    searchFood: "खाना खोजें",
    all: "सभी",
    open: "आज खुला है",
    deliveryCharge: "डिलीवरी चार्ज",
    rating: "रेटिंग",
    add: "जोड़ें",
    cart: "आपका ऑर्डर",
    emptyCart: "ऑर्डर शुरू करने के लिए इस दुकान से खाना जोड़ें।",
    subtotal: "सबटोटल",
    total: "कुल",
    name: "नाम",
    phone: "फोन",
    address: "डिलीवरी पता",
    notes: "नोट्स",
    payment: "पेमेंट",
    cod: "COD",
    upi: "UPI",
    placeOrder: "ऑर्डर करें",
    notifyShop: "WhatsApp पर दुकान को भेजें",
    payUpi: "फिक्स UPI अमाउंट पे करें",
    orderReceived: "ऑर्डर मिल गया",
    loginTitle: "प्राइवेट पैनल",
    username: "यूजरनेम",
    password: "पासवर्ड",
    login: "लॉगिन",
    logout: "लॉगआउट",
    shopList: "दुकान सेटिंग्स",
    addShop: "दुकान जोड़ें",
    foodList: "फूड लिस्टिंग",
    orders: "ऑर्डर",
    save: "सेव",
    delete: "डिलीट",
    active: "एक्टिव",
    price: "प्राइस",
    category: "कैटेगरी",
    veg: "वेज",
    nonVeg: "नॉन-वेज",
    addFood: "फूड जोड़ें",
    status: "स्टेटस",
    riderName: "डिलीवरी व्यक्ति",
    riderPhone: "डिलीवरी फोन",
    update: "अपडेट",
    noOrders: "अभी कोई ऑर्डर नहीं।",
    deliveryPanel: "डिलीवरी पैनल",
    markOut: "डिलीवरी के लिए निकला",
    markDone: "डिलीवर हुआ",
    panelUsers: "पैनल यूजर",
    addPanelUser: "पैनल यूजर जोड़ें"
  },
  bn: {
    order: "অর্ডার",
    user: "ইউজার",
    admin: "অ্যাডমিন",
    superadmin: "সুপার অ্যাডমিন",
    restaurant: "রেস্টুরেন্ট",
    delivery: "ডেলিভারি",
    heroTitle: "অনেক দোকানের Food Express.",
    heroText: "দোকান বেছে খাবার খুঁজুন, COD বা UPI দিয়ে অর্ডার করুন, আর অর্ডার সরাসরি দোকানে পাঠান।",
    shops: "দোকান",
    searchShop: "দোকান খুঁজুন",
    searchFood: "খাবার খুঁজুন",
    all: "সব",
    open: "আজ খোলা",
    deliveryCharge: "ডেলিভারি চার্জ",
    rating: "রেটিং",
    add: "যোগ করুন",
    cart: "আপনার অর্ডার",
    emptyCart: "অর্ডার শুরু করতে এই দোকান থেকে খাবার যোগ করুন।",
    subtotal: "সাবটোটাল",
    total: "মোট",
    name: "নাম",
    phone: "ফোন",
    address: "ডেলিভারি ঠিকানা",
    notes: "নোটস",
    payment: "পেমেন্ট",
    cod: "COD",
    upi: "UPI",
    placeOrder: "অর্ডার করুন",
    notifyShop: "WhatsApp-এ দোকানকে জানান",
    payUpi: "ফিক্সড UPI টাকা দিন",
    orderReceived: "অর্ডার পাওয়া গেছে",
    loginTitle: "প্রাইভেট প্যানেল",
    username: "ইউজারনেম",
    password: "পাসওয়ার্ড",
    login: "লগইন",
    logout: "লগআউট",
    shopList: "দোকান সেটিংস",
    addShop: "দোকান যোগ করুন",
    foodList: "ফুড লিস্টিং",
    orders: "অর্ডার",
    save: "সেভ",
    delete: "ডিলিট",
    active: "অ্যাকটিভ",
    price: "দাম",
    category: "ক্যাটেগরি",
    veg: "ভেজ",
    nonVeg: "নন-ভেজ",
    addFood: "খাবার যোগ করুন",
    status: "স্ট্যাটাস",
    riderName: "ডেলিভারি ব্যক্তি",
    riderPhone: "ডেলিভারি ফোন",
    update: "আপডেট",
    noOrders: "এখনও কোনো অর্ডার নেই।",
    deliveryPanel: "ডেলিভারি প্যানেল",
    markOut: "ডেলিভারির জন্য বেরিয়েছে",
    markDone: "ডেলিভারড",
    panelUsers: "প্যানেল ইউজার",
    addPanelUser: "প্যানেল ইউজার যোগ করুন"
  }
};

const routePaths = {
  home: "/",
  superadmin: "/super-admin",
  restaurant: "/restaurant-panel",
  delivery: "/delivery-panel"
};

const pathRoutes = {
  "/": "home",
  "/super-admin": "superadmin",
  "/restaurant-panel": "restaurant",
  "/delivery-panel": "delivery"
};

const SERVICE_AREA = {
  name: "Lalabazar, Assam",
  pincode: "788163",
  contact: "7099850326",
  latitude: 24.55,
  longitude: 92.6,
  radiusKm: 32,
  areas: [
    "Lala Pt-I",
    "Lala Pt-II",
    "Betlapar",
    "Umednagar",
    "Niamatpur",
    "Aynakhal",
    "Dhanipur",
    "Kalachera",
    "Kaiya Grant",
    "Mahamadpur",
    "Chandrapur",
    "Dhalchera",
    "Gaglachera",
    "Jalalpur",
    "Joykrishnapur",
    "Lakshinagar",
    "Monachura Grant",
    "Saidpur",
    "Sarbanandapur",
    "Sheralipur",
    "Tantoo",
    "Uttarjashabad",
    "Vichingcha",
    "Nimaichandpur",
    "Rajyeswarpur",
    "Kitterbond",
    "Gobil",
    "Bangalpur",
    "Behul",
    "Moragang",
    "Paglanala"
  ]
};

const TRACKING_STEPS = ["Received", "Accepted", "Preparing", "Ready", "Out for delivery", "Delivered"];

const state = {
  route: "home",
  shops: [],
  menu: [],
  orders: [],
  panelUsers: [],
  selectedShopId: localStorage.getItem("fx_selected_shop") || "",
  adminShopId: localStorage.getItem("fx_admin_shop") || "",
  shopSearch: "",
  foodSearch: "",
  category: "All",
  carts: JSON.parse(localStorage.getItem("fx_carts") || "{}"),
  orderHistory: JSON.parse(localStorage.getItem("fx_order_history") || "[]"),
  lang: localStorage.getItem("fx_lang") || "en",
  token: localStorage.getItem("fx_token") || "",
  user: JSON.parse(localStorage.getItem("fx_user") || "null"),
  lastOrder: null,
  locationStatus: sessionStorage.getItem("fx_service_allowed") === "yes" ? "allowed" : "idle",
  locationMessage: "",
  serviceAddress: sessionStorage.getItem("fx_service_address") || "",
  orderNotificationSeen: new Set(),
  orderNotificationKey: "",
  orderPollTimer: null,
  orderPollBusy: false
};

function t(key) {
  return copy[state.lang]?.[key] || copy.en[key] || key;
}

function localText(value) {
  if (!value) return "";
  if (typeof value === "string") return value;
  return value[state.lang] || value.en || Object.values(value)[0] || "";
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function money(value) {
  return "Rs " + Number(value || 0).toLocaleString("en-IN");
}

async function api(path, options = {}) {
  const headers = { "Content-Type": "application/json" };
  if (options.auth && state.token) headers.Authorization = "Bearer " + state.token;
  const response = await fetch(path, {
    method: options.method || "GET",
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Something went wrong.");
  return data;
}

async function loadPublicData() {
  const shopData = await api("/api/shops");
  state.shops = shopData.shops;
  if (!state.shops.some(shop => shop.id === state.selectedShopId)) {
    state.selectedShopId = state.shops[0]?.id || "";
    localStorage.setItem("fx_selected_shop", state.selectedShopId);
  }
  const menuData = state.selectedShopId
    ? await api("/api/menu?shopId=" + encodeURIComponent(state.selectedShopId))
    : { menu: [] };
  state.menu = menuData.menu;
}

async function loadAdminData() {
  const [shopData, menuData, orderData, userData] = await Promise.all([
    api("/api/admin/shops", { auth: true }),
    api("/api/menu", { auth: true }),
    api("/api/admin/orders", { auth: true }),
    api("/api/admin/users", { auth: true })
  ]);
  state.shops = shopData.shops;
  state.menu = menuData.menu;
  state.orders = orderData.orders;
  state.panelUsers = userData.users || [];
  if (!state.shops.some(shop => shop.id === state.adminShopId)) {
    state.adminShopId = state.user?.shopId || state.shops[0]?.id || "";
    localStorage.setItem("fx_admin_shop", state.adminShopId);
  }
}

function selectedShop() {
  return state.shops.find(shop => shop.id === state.selectedShopId) || state.shops[0] || null;
}

function adminShop() {
  return state.shops.find(shop => shop.id === state.adminShopId) || state.shops[0] || null;
}

function isSuperAdmin() {
  return state.user?.panel === "superadmin" || state.user?.scope === "all";
}

function isRestaurantUser() {
  return state.user?.panel === "restaurant" || state.user?.role === "Restaurant";
}

function isDeliveryUser() {
  return state.user?.panel === "delivery" || state.user?.role === "Delivery";
}

function orderStatusOptions() {
  if (state.route === "restaurant") {
    return ["Accepted", "Preparing", "Out for delivery", "Cancelled"];
  }
  return ["Received", "Accepted", "Preparing", "Ready", "Out for delivery", "Delivered", "Cancelled"];
}

function currentCart() {
  if (!state.selectedShopId) return {};
  if (!state.carts[state.selectedShopId]) state.carts[state.selectedShopId] = {};
  return state.carts[state.selectedShopId];
}

function saveCarts() {
  localStorage.setItem("fx_carts", JSON.stringify(state.carts));
}

function saveOrderHistory() {
  localStorage.setItem("fx_order_history", JSON.stringify(state.orderHistory.slice(0, 20)));
}

function compactOrder(order) {
  return {
    id: order.id,
    shopId: order.shopId,
    shopName: order.shopName,
    total: order.total,
    paymentMethod: order.paymentMethod,
    status: order.status,
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
    items: order.items || []
  };
}

function rememberOrder(order) {
  state.orderHistory = [
    compactOrder(order),
    ...state.orderHistory.filter(item => item.id !== order.id)
  ].slice(0, 20);
  saveOrderHistory();
}

async function refreshOrderHistory() {
  if (!state.orderHistory.length) return;
  const updated = await Promise.all(state.orderHistory.map(async order => {
    try {
      const data = await api("/api/orders/" + encodeURIComponent(order.id));
      return compactOrder(data.order);
    } catch {
      return order;
    }
  }));
  state.orderHistory = updated;
  saveOrderHistory();
}

function normalizeAddress(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function serviceAreaKeywords() {
  return [
    SERVICE_AREA.pincode,
    SERVICE_AREA.name,
    "Lalabazar",
    "Lala Bazar",
    "Lala",
    ...SERVICE_AREA.areas
  ].map(normalizeAddress).filter(Boolean);
}

function addressMatchesServiceArea(address) {
  const normalized = normalizeAddress(address);
  if (!normalized) return false;
  return serviceAreaKeywords().some(keyword => normalized.includes(keyword));
}

function handleAddressGateSubmit(event) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const address = String(form.get("serviceAddress") || "").trim();
  state.serviceAddress = address;
  if (addressMatchesServiceArea(address)) {
    state.locationStatus = "allowed";
    state.locationMessage = "";
    sessionStorage.setItem("fx_service_allowed", "yes");
    sessionStorage.setItem("fx_service_address", address);
  } else {
    state.locationStatus = "blocked";
    state.locationMessage = "We are currently not available at your city.";
    sessionStorage.removeItem("fx_service_allowed");
  }
  render();
}

function renderServiceAreas() {
  return '<div class="service-areas">' +
    '<strong>Available under PIN ' + escapeHtml(SERVICE_AREA.pincode) + '</strong>' +
    '<div class="service-area-list">' + SERVICE_AREA.areas.map(area => '<span>' + escapeHtml(area) + '</span>').join("") + '</div>' +
  '</div>';
}

function renderAddressGate() {
  $("#app").innerHTML = '<section class="location-gate">' +
    '<div class="location-card">' +
      '<img src="/assets/food-express-logo.png" alt="Food Express" />' +
      '<h1>Enter delivery address</h1>' +
      '<p class="muted">Food Express is currently available for ' + escapeHtml(SERVICE_AREA.name) + ' / PIN ' + escapeHtml(SERVICE_AREA.pincode) + ' only.</p>' +
      '<form id="addressGateForm" class="address-gate-form">' +
        '<div class="field"><label for="serviceAddress">Address, area, or PIN</label><textarea id="serviceAddress" name="serviceAddress" required placeholder="Example: Lala Pt-I, 788163">' + escapeHtml(state.serviceAddress) + '</textarea></div>' +
        '<button class="primary-button" type="submit">Continue</button>' +
      '</form>' +
      renderServiceAreas() +
    '</div>' +
  '</section>';
  $("#addressGateForm")?.addEventListener("submit", handleAddressGateSubmit);
}

function renderLocationBlocked() {
  $("#app").innerHTML = '<section class="location-gate">' +
    '<div class="location-card">' +
      '<img src="/assets/food-express-logo.png" alt="Food Express" />' +
      '<h1>' + escapeHtml(state.locationMessage || "We are currently not available at your city.") + '</h1>' +
      renderServiceAreas() +
      '<p class="muted">Please contact us</p>' +
      '<a class="primary-button" href="tel:' + SERVICE_AREA.contact + '">' + SERVICE_AREA.contact + '</a>' +
      '<button class="secondary-button" id="changeAddressButton" type="button">Change address</button>' +
      '<button class="secondary-button" id="locationDoneButton" type="button">Done</button>' +
    '</div>' +
  '</section>';
  $("#changeAddressButton")?.addEventListener("click", () => {
    state.locationStatus = "idle";
    state.locationMessage = "";
    sessionStorage.removeItem("fx_service_allowed");
    render();
  });
  $("#locationDoneButton")?.addEventListener("click", () => {
    if (history.length > 1) history.back();
    else window.location.href = "about:blank";
  });
}

function cartItems() {
  const cart = currentCart();
  return Object.entries(cart)
    .map(([id, qty]) => {
      const item = state.menu.find(food => food.id === id);
      return item ? { ...item, qty } : null;
    })
    .filter(Boolean);
}

function subtotal() {
  return cartItems().reduce((sum, item) => sum + Number(item.price) * item.qty, 0);
}

function total() {
  const shop = selectedShop();
  return subtotal() + Number(shop?.deliveryCharge || 20);
}

function upiUrlForCart(shop) {
  if (!shop?.upiId) return "";
  const params = new URLSearchParams({
    pa: shop.upiId,
    pn: localText(shop.name) || "Food Express",
    am: String(total()),
    cu: "INR",
    tn: "Food Express fixed amount"
  });
  return "upi://pay?" + params.toString();
}

function qrImageUrl(value) {
  return "https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=10&data=" + encodeURIComponent(value || "");
}

function toast(message) {
  const node = $("#toastTemplate").content.firstElementChild.cloneNode(true);
  node.textContent = message;
  $("#toastHost").appendChild(node);
  setTimeout(() => node.remove(), 2800);
}

function panelNotificationsEnabled() {
  return localStorage.getItem("fx_panel_notifications") === "enabled";
}

function panelNotificationSupported() {
  return "Notification" in window;
}

function notificationButtonText() {
  if (!panelNotificationSupported()) return "Notifications not supported";
  if (Notification.permission === "denied") return "Notifications blocked";
  if (Notification.permission === "granted" && panelNotificationsEnabled()) return "Phone notifications on";
  return "Enable phone notifications";
}

function renderNotificationButton() {
  if (!["restaurant", "delivery"].includes(state.route)) return "";
  const disabled = !panelNotificationSupported() || Notification.permission === "denied" ? "disabled" : "";
  return '<button class="secondary-button notify-button" id="enableNotifyButton" type="button" ' + disabled + ">" + notificationButtonText() + "</button>";
}

async function enablePanelNotifications() {
  if (!panelNotificationSupported()) {
    toast("This browser does not support notifications.");
    return;
  }

  let permission = Notification.permission;
  if (permission === "default") permission = await Notification.requestPermission();
  if (permission !== "granted") {
    toast("Please allow notifications in your browser settings.");
    render();
    return;
  }

  localStorage.setItem("fx_panel_notifications", "enabled");
  playOrderAlert();
  toast("Phone notifications enabled.");
  render();
}

function playOrderAlert() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) {
      const context = new AudioContext();
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(880, context.currentTime);
      gain.gain.setValueAtTime(0.0001, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.18, context.currentTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.38);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start();
      oscillator.stop(context.currentTime + 0.42);
    }
  } catch {
    // Some mobile browsers allow sound only after a user gesture.
  }
  if (navigator.vibrate) navigator.vibrate([180, 80, 180]);
}

function orderNotificationScopeKey() {
  const shopId = state.route === "restaurant" ? (state.adminShopId || state.user?.shopId || "all") : (state.user?.shopId || "all");
  return [state.route, state.user?.id || state.user?.username || "", shopId].join(":");
}

function visiblePanelOrders(orders) {
  if (state.route === "restaurant") {
    const shopId = state.adminShopId || state.user?.shopId || "";
    return orders.filter(order => !shopId || order.shopId === shopId);
  }
  if (state.route === "delivery") {
    return orders.filter(order => !["Delivered", "Cancelled"].includes(order.status));
  }
  return [];
}

function detectNewPanelOrders(orders) {
  const key = orderNotificationScopeKey();
  if (state.orderNotificationKey !== key) {
    state.orderNotificationKey = key;
    state.orderNotificationSeen = new Set(orders.map(order => order.id));
    return [];
  }

  const fresh = orders.filter(order => !state.orderNotificationSeen.has(order.id));
  orders.forEach(order => state.orderNotificationSeen.add(order.id));
  return fresh;
}

function notifyPanelOrder(order) {
  const body = localText(order.shopName) + " | " + order.customer.name + " | " + money(order.total);
  toast("New order: " + order.id);
  if (panelNotificationsEnabled()) {
    playOrderAlert();
    if (panelNotificationSupported() && Notification.permission === "granted") {
      const notification = new Notification("New Food Express order", {
        body,
        icon: "/assets/food-express-logo.png",
        tag: "food-express-" + order.id
      });
      notification.onclick = () => window.focus();
    }
  }
}

async function pollPanelOrders() {
  if (state.orderPollBusy || !state.token || !["restaurant", "delivery"].includes(state.route)) return;
  state.orderPollBusy = true;
  try {
    const data = await api("/api/admin/orders", { auth: true });
    const orders = data.orders || [];
    const visibleOrders = visiblePanelOrders(orders);
    const fresh = detectNewPanelOrders(visibleOrders);
    state.orders = orders;
    fresh.forEach(notifyPanelOrder);
    if (fresh.length) {
      if (state.route === "restaurant") await renderAdmin();
      if (state.route === "delivery") await renderDelivery();
    }
  } catch (error) {
    console.warn(error.message);
  } finally {
    state.orderPollBusy = false;
  }
}

function startPanelOrderPolling() {
  stopPanelOrderPolling();
  if (!state.token || !["restaurant", "delivery"].includes(state.route)) return;
  state.orderPollTimer = setInterval(pollPanelOrders, 15000);
}

function stopPanelOrderPolling() {
  if (state.orderPollTimer) clearInterval(state.orderPollTimer);
  state.orderPollTimer = null;
}

function bindPanelNotificationButton() {
  $("#enableNotifyButton")?.addEventListener("click", enablePanelNotifications);
}

function closeLogoPopup() {
  $("#logoPopup")?.classList.add("hidden");
}

function bindLogoPopup() {
  const popup = $("#logoPopup");
  if (!popup) return;
  $$("[data-logo-popup-close]", popup).forEach(button => {
    button.addEventListener("click", closeLogoPopup);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeLogoPopup();
  });
}

function setRoute(route) {
  state.route = route;
  const path = routePaths[route] || "/";
  history.pushState({}, "", path);
  render();
}

function routeFromLocation() {
  const cleanPath = location.pathname.length > 1 ? location.pathname.replace(/\/$/, "") : location.pathname;
  const pathRoute = pathRoutes[cleanPath];
  if (pathRoute) return pathRoute;

  const hashRoute = location.hash.replace("#", "");
  if (["home", "superadmin", "restaurant", "delivery"].includes(hashRoute)) return hashRoute;

  return "home";
}

function panelForRoute(route = state.route) {
  if (route === "superadmin") return "superadmin";
  if (route === "restaurant") return "restaurant";
  if (route === "delivery") return "delivery";
  return "";
}

function panelLabelForRoute(route = state.route) {
  if (route === "superadmin") return "Super Admin";
  if (route === "restaurant") return "Restaurant";
  if (route === "delivery") return "Delivery";
  return "Private";
}

function userMatchesPrivateRoute() {
  const panel = panelForRoute();
  return !panel || state.user?.panel === panel;
}

function filteredShops() {
  const search = state.shopSearch.trim().toLowerCase();
  return state.shops.filter(shop => {
    if (!search) return true;
    const text = [localText(shop.name), localText(shop.tagline), shop.category, shop.address].join(" ").toLowerCase();
    return text.includes(search);
  });
}

function categories() {
  return [t("all"), ...new Set(state.menu.filter(item => item.active !== false).map(item => item.category))];
}

function filteredMenu() {
  const search = state.foodSearch.trim().toLowerCase();
  return state.menu
    .filter(item => item.active !== false)
    .filter(item => state.category === "All" || item.category === state.category)
    .filter(item => {
      if (!search) return true;
      const text = [
        item.category,
        localText(item.name),
        localText(item.desc),
        item.name?.en,
        item.name?.hi,
        item.name?.bn
      ].join(" ").toLowerCase();
      return text.includes(search);
    });
}

function renderHome() {
  const app = $("#app");
  const shop = selectedShop();
  const shops = filteredShops();
  const menu = filteredMenu();
  const shopCount = state.shops.length;

  app.innerHTML =
    (state.lastOrder ? renderSuccess(state.lastOrder) : "") +
    '<section class="hero-band" id="order">' +
      '<div class="hero-copy">' +
        "<h1>" + t("heroTitle") + "</h1>" +
        "<p>" + t("heroText") + "</p>" +
        '<div class="hero-meta">' +
          '<span class="meta-pill">' + shopCount + " " + t("shops") + "</span>" +
          '<span class="meta-pill">COD + UPI</span>' +
          '<span class="meta-pill">' + t("deliveryCharge") + ": " + money(shop?.deliveryCharge || 20) + "</span>" +
        "</div>" +
      "</div>" +
      '<aside class="market-card">' +
        "<div><h2>" + escapeHtml(shop ? localText(shop.name) : "Food Express") + "</h2>" +
        '<p class="muted">' + escapeHtml(shop ? localText(shop.tagline) : "") + "</p>" +
        "<p><strong>" + escapeHtml(shop?.openingHours || "") + "</strong></p></div>" +
        '<div class="market-art" aria-hidden="true"></div>' +
      "</aside>" +
    "</section>" +
    '<div class="toolbar" id="shops">' +
      '<input id="shopSearch" class="search-input" type="search" placeholder="' + t("searchShop") + '" value="' + escapeHtml(state.shopSearch) + '" />' +
      '<div class="chip-row"><span class="meta-pill" style="color:var(--ink);background:#fff;border-color:var(--line)">' + t("shops") + "</span></div>" +
    "</div>" +
    '<section class="shop-grid">' + (shops.length ? shops.map(renderShopCard).join("") : '<div class="empty-state">' + t("searchShop") + "</div>") + "</section>" +
    '<div class="toolbar" id="menu">' +
      '<input id="foodSearch" class="search-input" type="search" placeholder="' + t("searchFood") + '" value="' + escapeHtml(state.foodSearch) + '" />' +
      '<div class="chip-row">' + categories().map(category => {
        const value = category === t("all") ? "All" : category;
        return '<button class="chip ' + (state.category === value ? "active" : "") + '" data-category="' + escapeHtml(value) + '" type="button">' + escapeHtml(category) + "</button>";
      }).join("") + "</div>" +
    "</div>" +
    '<section class="order-layout">' +
      '<div class="menu-grid">' + (menu.length ? menu.map(renderFoodCard).join("") : '<div class="empty-state">' + t("searchFood") + "</div>") + "</div>" +
      renderCart() +
    "</section>" +
    renderOrderHistory() +
    renderWebsiteFooter(shopCount);

  $("#shopSearch").addEventListener("input", event => {
    state.shopSearch = event.target.value;
    renderHome();
  });
  $("#foodSearch").addEventListener("input", event => {
    state.foodSearch = event.target.value;
    renderHome();
  });
  $$(".chip").forEach(button => {
    button.addEventListener("click", () => {
      state.category = button.dataset.category;
      renderHome();
    });
  });
  $$(".shop-card").forEach(button => {
    button.addEventListener("click", () => {
      state.selectedShopId = button.dataset.shopId;
      localStorage.setItem("fx_selected_shop", state.selectedShopId);
      state.category = "All";
      state.foodSearch = "";
      render();
    });
  });
  $$(".add-food").forEach(button => {
    button.addEventListener("click", () => {
      const cart = currentCart();
      cart[button.dataset.id] = (cart[button.dataset.id] || 0) + 1;
      saveCarts();
      renderHome();
    });
  });
  bindCartEvents();
  bindOrderHistoryEvents();
}

function renderOrderHistory() {
  const orders = state.orderHistory || [];
  return '<section class="history-panel" id="history">' +
    '<div class="panel-head"><div><h2>Order history</h2><p class="muted">Order tracking for this phone/browser.</p></div>' +
    '<button class="secondary-button" id="refreshHistoryButton" type="button" ' + (orders.length ? "" : "disabled") + '>Refresh tracking</button></div>' +
    '<div class="history-list">' +
      (orders.length ? orders.map(renderHistoryCard).join("") : '<div class="empty-state">No order history yet.</div>') +
    '</div>' +
  '</section>';
}

function renderHistoryCard(order) {
  const itemCount = (order.items || []).reduce((sum, item) => sum + Number(item.qty || 0), 0);
  const date = order.createdAt ? new Date(order.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "";
  return '<article class="history-card">' +
    '<div class="history-card-head">' +
      '<div><span class="status-pill">' + escapeHtml(order.status || "Received") + '</span><h3>' + escapeHtml(order.id) + '</h3></div>' +
      '<strong>' + money(order.total) + '</strong>' +
    '</div>' +
    '<p class="muted">' + escapeHtml(localText(order.shopName)) + ' | ' + escapeHtml(order.paymentMethod || "") + ' | ' + itemCount + ' item' + (itemCount === 1 ? "" : "s") + '</p>' +
    '<p class="muted">' + escapeHtml(date) + '</p>' +
    renderTracking(order) +
  '</article>';
}

function renderTracking(order) {
  if (order.status === "Cancelled") {
    return '<div class="tracking-steps cancelled"><span class="tracking-step current">Cancelled</span></div>';
  }
  const current = Math.max(0, TRACKING_STEPS.indexOf(order.status || "Received"));
  return '<div class="tracking-steps">' + TRACKING_STEPS.map((step, index) => {
    const stateClass = index < current ? "done" : (index === current ? "current" : "");
    return '<span class="tracking-step ' + stateClass + '">' + escapeHtml(step) + '</span>';
  }).join("") + '</div>';
}

function bindOrderHistoryEvents() {
  $("#refreshHistoryButton")?.addEventListener("click", async () => {
    try {
      await refreshOrderHistory();
      toast("Order tracking updated");
      renderHome();
    } catch (error) {
      toast(error.message);
    }
  });
}

function renderWebsiteFooter(shopCount) {
  return '<section class="website-band" id="contact">' +
    '<div class="website-panel">' +
      '<img src="/assets/food-express-logo.png" alt="Food Express" />' +
      '<div>' +
        '<h2>Food Express</h2>' +
        '<p class="muted">Multi shop food ordering website for COD, UPI, fresh food, and fast delivery.</p>' +
      '</div>' +
    '</div>' +
    '<div class="website-stats">' +
      '<div><strong>' + shopCount + '</strong><span>Shops</span></div>' +
      '<div><strong>COD</strong><span>Payment</span></div>' +
      '<div><strong>UPI</strong><span>Fixed QR</span></div>' +
      '<div><strong>Rs 20</strong><span>Delivery</span></div>' +
    '</div>' +
    '<div class="website-contact">' +
      '<div><strong>Contact</strong><p class="muted">Food Express website orders go directly to the selected restaurant.</p></div>' +
      '<a class="primary-button" href="#order" data-scroll-target="order">Order now</a>' +
    '</div>' +
  '</section>';
}

function renderShopCard(shop) {
  const tones = shop.tones || ["#d94b2b", "#f4b942", "#243b55"];
  const active = shop.id === state.selectedShopId;
  return '<button class="shop-card ' + (active ? "active" : "") + '" data-shop-id="' + escapeHtml(shop.id) + '" type="button">' +
    '<span class="shop-thumb" style="--tone-a:' + tones[0] + ';--tone-b:' + tones[1] + ';--tone-c:' + tones[2] + '"></span>' +
    "<span>" +
      "<h3>" + escapeHtml(localText(shop.name)) + "</h3>" +
      "<p>" + escapeHtml(localText(shop.tagline)) + "</p>" +
      '<span class="shop-facts">' +
        '<span class="fact">' + escapeHtml(shop.category) + "</span>" +
        '<span class="fact">' + t("rating") + " " + escapeHtml(shop.rating || "4.5") + "</span>" +
        '<span class="fact">' + money(shop.deliveryCharge || 20) + "</span>" +
      "</span>" +
    "</span>" +
  "</button>";
}

function renderFoodCard(item) {
  const tones = item.tones || ["#d94b2b", "#f4b942", "#fff5df"];
  return '<article class="food-card">' +
    '<div class="food-media" style="--tone-a:' + tones[0] + ';--tone-b:' + tones[1] + ';--tone-c:' + tones[2] + '"></div>' +
    "<div>" +
      '<span class="badge ' + (item.veg ? "" : "nonveg") + '">' + (item.veg ? t("veg") : t("nonVeg")) + "</span>" +
      "<h3>" + escapeHtml(localText(item.name)) + "</h3>" +
      "<p>" + escapeHtml(localText(item.desc)) + "</p>" +
      '<div class="food-footer">' +
        '<span class="price">' + money(item.price) + "</span>" +
        '<button class="primary-button add-food" data-id="' + escapeHtml(item.id) + '" type="button">+ ' + t("add") + "</button>" +
      "</div>" +
    "</div>" +
  "</article>";
}

function renderCart() {
  const items = cartItems();
  const shop = selectedShop();
  const lines = items.length
    ? items.map(item =>
        '<div class="cart-line">' +
          "<div><strong>" + escapeHtml(localText(item.name)) + "</strong><small>" + money(item.price) + " x " + item.qty + "</small></div>" +
          '<div class="qty-control" aria-label="Quantity">' +
            '<button data-cart-minus="' + escapeHtml(item.id) + '" type="button">-</button>' +
            "<span>" + item.qty + "</span>" +
            '<button data-cart-plus="' + escapeHtml(item.id) + '" type="button">+</button>' +
          "</div>" +
        "</div>"
      ).join("")
    : '<div class="empty-state">' + t("emptyCart") + "</div>";

  return '<aside class="cart-panel">' +
    "<h2>" + t("cart") + "</h2>" +
    '<p class="muted">' + escapeHtml(shop ? localText(shop.name) : "") + "</p>" +
    lines +
    '<div class="totals">' +
      '<div class="total-row"><span>' + t("subtotal") + "</span><strong>" + money(subtotal()) + "</strong></div>" +
      '<div class="total-row"><span>' + t("deliveryCharge") + "</span><strong>" + money(shop?.deliveryCharge || 20) + "</strong></div>" +
      '<div class="total-row final"><span>' + t("total") + "</span><strong>" + money(total()) + "</strong></div>" +
    "</div>" +
    '<form id="orderForm" class="field-grid">' +
      '<div class="field"><label for="customerName">' + t("name") + '</label><input id="customerName" name="customerName" autocomplete="name" required /></div>' +
      '<div class="field"><label for="customerPhone">' + t("phone") + '</label><input id="customerPhone" name="customerPhone" autocomplete="tel" required /></div>' +
      '<div class="field full"><label for="customerAddress">' + t("address") + '</label><textarea id="customerAddress" name="customerAddress" required>' + escapeHtml(state.serviceAddress) + '</textarea></div>' +
      '<div class="field full"><label for="notes">' + t("notes") + '</label><input id="notes" name="notes" /></div>' +
      '<div class="field full"><span class="payment-title">' + t("payment") + " (" + money(total()) + ')</span><div class="payment-options">' +
        '<label class="payment-option"><input type="radio" name="paymentMethod" value="COD" checked /> ' + t("cod") + "</label>" +
        '<label class="payment-option"><input type="radio" name="paymentMethod" value="UPI" /> ' + t("upi") + "</label>" +
      "</div></div>" +
      renderPreOrderUpiQr(shop, items.length > 0) +
      '<button id="placeOrderButton" class="primary-button field full" type="submit" ' + (items.length ? "" : "disabled") + ">" + t("placeOrder") + "</button>" +
    "</form>" +
  "</aside>";
}

function renderPreOrderUpiQr(shop, hasItems) {
  const upiUrl = hasItems ? upiUrlForCart(shop) : "";
  if (!upiUrl) return "";
  return '<div id="preOrderUpiQr" class="upi-qr order-pay-qr field full hidden">' +
    '<img src="' + escapeHtml(qrImageUrl(upiUrl)) + '" alt="Fixed amount UPI QR" loading="lazy" />' +
    '<div><strong>Pay fixed amount: ' + money(total()) + '</strong>' +
      '<p class="muted">Scan this QR, pay, then press the submit button.</p>' +
      '<a class="secondary-button" href="' + escapeHtml(upiUrl) + '">' + t("payUpi") + '</a>' +
    '</div>' +
  '</div>';
}

function updatePaymentQrPreview() {
  const method = $('input[name="paymentMethod"]:checked')?.value || "COD";
  const qr = $("#preOrderUpiQr");
  const button = $("#placeOrderButton");
  if (qr) qr.classList.toggle("hidden", method !== "UPI");
  if (button) button.textContent = method === "UPI" ? "I paid, place order" : t("placeOrder");
}

function bindCartEvents() {
  $$("[data-cart-plus]").forEach(button => {
    button.addEventListener("click", () => {
      const cart = currentCart();
      cart[button.dataset.cartPlus] += 1;
      saveCarts();
      renderHome();
    });
  });

  $$("[data-cart-minus]").forEach(button => {
    button.addEventListener("click", () => {
      const cart = currentCart();
      const id = button.dataset.cartMinus;
      cart[id] -= 1;
      if (cart[id] <= 0) delete cart[id];
      saveCarts();
      renderHome();
    });
  });

  $("#orderForm")?.addEventListener("submit", async event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (form.get("paymentMethod") === "UPI" && !selectedShop()?.upiId) {
      toast("UPI ID is not set for this shop.");
      return;
    }
    const payload = {
      shopId: state.selectedShopId,
      customerName: form.get("customerName"),
      customerPhone: form.get("customerPhone"),
      customerAddress: form.get("customerAddress"),
      notes: form.get("notes"),
      paymentMethod: form.get("paymentMethod"),
      items: Object.entries(currentCart()).map(([id, qty]) => ({ id, qty }))
    };

    try {
      const data = await api("/api/orders", { method: "POST", body: payload });
      state.lastOrder = data.order;
      rememberOrder(data.order);
      state.carts[state.selectedShopId] = {};
      saveCarts();
      toast(t("orderReceived") + ": " + data.order.id);
      await loadPublicData();
      renderHome();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      toast(error.message);
    }
  });

  $$('input[name="paymentMethod"]').forEach(input => {
    input.addEventListener("change", updatePaymentQrPreview);
  });
  updatePaymentQrPreview();
}

function upiQrImageUrl(order) {
  return qrImageUrl(order.upiUrl || "");
}

function renderUpiQr(order) {
  if (order.paymentMethod !== "UPI" || !order.upiUrl) return "";
  return '<div class="upi-qr">' +
    '<img src="' + escapeHtml(upiQrImageUrl(order)) + '" alt="UPI QR for exact amount" loading="lazy" />' +
    '<div><strong>Fixed UPI QR: ' + money(order.total) + '</strong><p class="muted">Scan to pay this restaurant exact order amount.</p></div>' +
  '</div>';
}

function renderSuccess(order) {
  return '<section class="success-panel">' +
    "<h2>" + t("orderReceived") + ": " + escapeHtml(order.id) + "</h2>" +
    '<p class="muted">' + escapeHtml(localText(order.shopName)) + " | " + t("total") + ": <strong>" + money(order.total) + "</strong> | " + escapeHtml(order.paymentMethod) + "</p>" +
    '<div class="success-actions">' +
      (order.whatsappUrl ? '<a class="primary-button" href="' + escapeHtml(order.whatsappUrl) + '" target="_blank" rel="noreferrer">' + t("notifyShop") + "</a>" : "") +
    "</div>" +
  "</section>";
}

function renderLoginPanel() {
  return '<section class="login-panel">' +
    "<h1>" + t("loginTitle") + "</h1>" +
    '<p class="muted">' + escapeHtml(panelLabelForRoute()) + ' account only. Other panel IDs will not open here.</p>' +
    '<form id="loginForm">' +
      '<div class="field"><label for="username">' + t("username") + '</label><input id="username" name="username" autocomplete="username" required /></div>' +
      '<div class="field"><label for="password">' + t("password") + '</label><input id="password" name="password" type="password" autocomplete="current-password" required /></div>' +
      '<button class="primary-button" type="submit">' + t("login") + "</button>" +
    "</form>" +
  "</section>";
}

async function handleLogin(event) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  try {
    const data = await api("/api/login", {
      method: "POST",
      body: { username: form.get("username"), password: form.get("password"), panel: panelForRoute() }
    });
    state.token = data.token;
    state.user = data.user;
    localStorage.setItem("fx_token", state.token);
    localStorage.setItem("fx_user", JSON.stringify(state.user));
    toast("Logged in");
    render();
  } catch (error) {
    toast(error.message);
  }
}

function logout() {
  stopPanelOrderPolling();
  state.token = "";
  state.user = null;
  localStorage.removeItem("fx_token");
  localStorage.removeItem("fx_user");
  render();
}

async function renderAdmin() {
  const app = $("#app");
  if (!state.token) {
    app.innerHTML = renderLoginPanel();
    $("#loginForm").addEventListener("submit", handleLogin);
    return;
  }

  if (!userMatchesPrivateRoute()) {
    logout();
    toast("Please login with the right panel account.");
    return;
  }

  try {
    await loadAdminData();
  } catch (error) {
    logout();
    toast(error.message);
    return;
  }

  if (state.route === "superadmin" && !isSuperAdmin()) {
    app.innerHTML = '<section class="empty-state">Only super admin can open this panel.</section>';
    return;
  }

  if (state.route === "restaurant" && !isRestaurantUser()) {
    app.innerHTML = '<section class="empty-state">Only restaurant users can open this panel.</section>';
    return;
  }

  const currentShop = adminShop();
  const shopMenu = state.menu.filter(item => item.shopId === currentShop?.id);
  const shopOrders = state.orders.filter(order => order.shopId === currentShop?.id);
  const pending = shopOrders.filter(order => !["Delivered", "Cancelled"].includes(order.status)).length;
  const sales = shopOrders.filter(order => order.status !== "Cancelled").reduce((sum, order) => sum + Number(order.total), 0);
  const heading = state.route === "superadmin" ? t("superadmin") : t("restaurant");
  detectNewPanelOrders(state.route === "restaurant" ? shopOrders : []);

  app.innerHTML =
    '<section class="panel-head"><div><h1>' + heading + '</h1><p class="muted">' + escapeHtml(state.user?.role || "") + "</p></div>" +
    '<div class="panel-actions">' + renderNotificationButton() + '<button class="secondary-button" id="logoutButton" type="button">' + t("logout") + "</button></div></section>" +
    '<section class="admin-grid">' +
      '<aside class="admin-side">' +
        '<div class="metric"><span>' + t("shops") + "</span><strong>" + state.shops.length + "</strong></div>" +
        '<div class="metric"><span>' + t("orders") + "</span><strong>" + shopOrders.length + "</strong></div>" +
        '<div class="metric"><span>Pending</span><strong>' + pending + "</strong></div>" +
        '<div class="metric"><span>Sales</span><strong>' + money(sales) + "</strong></div>" +
      "</aside>" +
      '<div class="admin-main">' +
        renderShopManager(currentShop) +
        (isSuperAdmin() ? renderUserManager(currentShop) : "") +
        renderFoodManager(currentShop, shopMenu) +
        renderOrderManager(shopOrders) +
      "</div>" +
    "</section>";

  $("#logoutButton").addEventListener("click", logout);
  bindPanelNotificationButton();
  if (state.route === "restaurant") startPanelOrderPolling();
  else stopPanelOrderPolling();
  bindShopManager();
  if (isSuperAdmin()) bindUserManager();
  bindMenuManager();
  bindOrderManager();
}

function renderShopManager(shop) {
  if (!shop) return '<section class="admin-block"><h2>' + t("shopList") + "</h2></section>";
  const ownerSelect = isSuperAdmin()
    ? '<div class="field"><label>Manage shop</label><select id="adminShopSelect">' + state.shops.map(item => '<option value="' + escapeHtml(item.id) + '" ' + (item.id === state.adminShopId ? "selected" : "") + ">" + escapeHtml(localText(item.name)) + "</option>").join("") + "</select></div>"
    : "";
  const addShop = isSuperAdmin()
    ? '<form id="addShopForm" class="shop-form"><h3>' + t("addShop") + '</h3><div class="field-grid">' +
      '<div class="field"><label>Shop name</label><input name="nameEn" required /></div>' +
      '<div class="field"><label>' + t("category") + '</label><input name="category" value="Restaurant" /></div>' +
      '<div class="field"><label>' + t("phone") + '</label><input name="phone" /></div>' +
      '<div class="field"><label>UPI ID</label><input name="upiId" value="foodexpress@upi" /></div>' +
      '<div class="field"><label>' + t("deliveryCharge") + '</label><input name="deliveryCharge" type="number" min="0" value="20" /></div>' +
      '<div class="field"><label>' + t("address") + '</label><input name="address" /></div>' +
      '</div><button class="secondary-button" type="submit">+ ' + t("addShop") + "</button></form>"
    : "";

  return '<section class="admin-block">' +
    '<div class="panel-head"><h2>' + t("shopList") + "</h2></div>" +
    ownerSelect +
    '<form id="shopForm" class="settings-form">' +
      '<div class="field-grid">' +
        '<div class="field"><label>English name</label><input name="nameEn" value="' + escapeHtml(shop.name?.en || "") + '" /></div>' +
        '<div class="field"><label>Hindi name</label><input name="nameHi" value="' + escapeHtml(shop.name?.hi || "") + '" /></div>' +
        '<div class="field"><label>Bengali name</label><input name="nameBn" value="' + escapeHtml(shop.name?.bn || "") + '" /></div>' +
        '<div class="field"><label>' + t("category") + '</label><input name="category" value="' + escapeHtml(shop.category || "") + '" /></div>' +
        '<div class="field"><label>' + t("phone") + '</label><input name="phone" value="' + escapeHtml(shop.phone || "") + '" /></div>' +
        '<div class="field"><label>UPI ID</label><input name="upiId" value="' + escapeHtml(shop.upiId || "") + '" /></div>' +
        '<div class="field"><label>' + t("deliveryCharge") + '</label><input name="deliveryCharge" type="number" min="0" value="' + escapeHtml(shop.deliveryCharge || 20) + '" /></div>' +
        '<div class="field"><label>Opening hours</label><input name="openingHours" value="' + escapeHtml(shop.openingHours || "") + '" /></div>' +
        '<div class="field full"><label>' + t("address") + '</label><input name="address" value="' + escapeHtml(shop.address || "") + '" /></div>' +
        '<label class="payment-option"><input name="active" type="checkbox" ' + (shop.active !== false ? "checked" : "") + " /> " + t("active") + "</label>" +
      "</div>" +
      '<button class="primary-button" type="submit">' + t("save") + "</button>" +
      (isSuperAdmin() ? '<button class="danger-button" data-delete-shop="' + escapeHtml(shop.id) + '" type="button">' + t("delete") + ' shop</button>' : "") +
    "</form>" +
    addShop +
  "</section>";
}

function renderUserManager(shop) {
  if (!shop || !isSuperAdmin()) return "";
  const users = state.panelUsers.filter(user => user.shopId === shop.id);
  const panelSelect = '<div class="field"><label>Panel</label><select name="panel"><option value="restaurant">Restaurant panel</option><option value="delivery">Delivery panel</option></select></div>';

  return '<section class="admin-block">' +
    '<div class="panel-head"><h2>' + t("panelUsers") + '</h2></div>' +
    '<form id="panelUserForm" class="shop-form">' +
      '<div class="field-grid">' +
        panelSelect +
        '<div class="field"><label>' + t("username") + '</label><input name="username" required /></div>' +
        '<div class="field"><label>' + t("password") + '</label><input name="password" required /></div>' +
      '</div>' +
      '<button class="secondary-button" type="submit">+ ' + t("addPanelUser") + '</button>' +
    '</form>' +
    '<div class="table-list" style="margin-top:16px">' +
      (users.length ? users.map(renderPanelUserRow).join("") : '<div class="empty-state">No panel users yet.</div>') +
    '</div>' +
  '</section>';
}

function renderPanelUserRow(user) {
  return '<div class="food-row panel-user-row" data-panel-user="' + escapeHtml(user.id) + '">' +
    '<div class="field"><label>' + t("username") + '</label><input data-panel-username value="' + escapeHtml(user.username) + '" /></div>' +
    '<div class="field"><label>' + t("password") + '</label><input data-panel-password value="' + escapeHtml(user.password || "") + '" /></div>' +
    '<div class="field"><label>Shop</label><input value="' + escapeHtml(user.shopId || "") + '" disabled /></div>' +
    '<div class="field"><label>Panel</label><input value="' + escapeHtml(user.panel || "") + '" disabled /></div>' +
    '<div class="success-actions"><button class="secondary-button" data-save-panel-user="' + escapeHtml(user.id) + '" type="button">' + t("save") + '</button><button class="danger-button" data-delete-panel-user="' + escapeHtml(user.id) + '" type="button">' + t("delete") + '</button></div>' +
  '</div>';
}

function renderFoodManager(shop, menu) {
  if (!shop) return "";
  return '<section class="admin-block">' +
    '<div class="panel-head"><h2>' + t("foodList") + "</h2></div>" +
    '<form id="foodForm" class="food-form">' +
      '<div class="field-grid">' +
        '<div class="field"><label>English name</label><input name="nameEn" required /></div>' +
        '<div class="field"><label>Hindi name</label><input name="nameHi" /></div>' +
        '<div class="field"><label>Bengali name</label><input name="nameBn" /></div>' +
        '<div class="field"><label>' + t("category") + '</label><input name="category" value="Specials" /></div>' +
        '<div class="field"><label>' + t("price") + '</label><input name="price" type="number" min="1" value="99" /></div>' +
        '<div class="field full"><label>Description</label><input name="desc" /></div>' +
        '<label class="payment-option"><input name="veg" type="checkbox" checked /> ' + t("veg") + "</label>" +
      "</div>" +
      '<button class="primary-button" type="submit">+ ' + t("addFood") + "</button>" +
    "</form>" +
    '<div class="table-list" style="margin-top:16px">' + menu.map(renderFoodRow).join("") + "</div>" +
  "</section>";
}

function renderFoodRow(item) {
  return '<div class="food-row" data-food-row="' + escapeHtml(item.id) + '">' +
    '<div class="field"><label>' + t("name") + '</label><input data-name-en value="' + escapeHtml(item.name?.en || "") + '" /></div>' +
    '<div class="field"><label>' + t("price") + '</label><input data-price type="number" min="1" value="' + escapeHtml(item.price) + '" /></div>' +
    '<div class="field"><label>' + t("category") + '</label><input data-category-input value="' + escapeHtml(item.category) + '" /></div>' +
    '<label class="payment-option"><input data-active type="checkbox" ' + (item.active !== false ? "checked" : "") + " /> " + t("active") + "</label>" +
    '<div class="success-actions"><button class="secondary-button" data-save-food="' + escapeHtml(item.id) + '" type="button">' + t("save") + '</button><button class="danger-button" data-delete-food="' + escapeHtml(item.id) + '" type="button">' + t("delete") + "</button></div>" +
  "</div>";
}

function renderOrderManager(orders) {
  return '<section class="admin-block"><h2>' + t("orders") + "</h2>" +
    '<div class="order-list">' + (orders.length ? orders.map(renderOrderCard).join("") : '<div class="empty-state">' + t("noOrders") + "</div>") + "</div>" +
  "</section>";
}

function renderOrderCard(order) {
  const restaurantPanelActions = state.route === "restaurant"
    ? renderRestaurantOrderActions(order)
    : renderAdminOrderEditor(order);

  return '<article class="order-card" data-order-card="' + escapeHtml(order.id) + '">' +
    "<div>" +
      '<span class="status-pill">' + escapeHtml(order.status) + "</span>" +
      "<h3>" + escapeHtml(order.id) + " - " + escapeHtml(order.customer.name) + "</h3>" +
      '<p class="muted">' + escapeHtml(localText(order.shopName)) + " | " + escapeHtml(order.customer.phone) + " | " + escapeHtml(order.customer.address) + "</p>" +
      '<ul class="order-items">' + order.items.map(item => "<li>" + item.qty + " x " + escapeHtml(localText(item.name)) + " - " + money(item.lineTotal) + "</li>").join("") + "</ul>" +
      "<p><strong>" + t("total") + ": " + money(order.total) + "</strong> | " + escapeHtml(order.paymentMethod) + "</p>" +
    "</div>" +
    restaurantPanelActions +
  "</article>";
}

function renderAdminOrderEditor(order) {
  return '<div class="field-grid">' +
    '<div class="field full"><label>' + t("status") + '</label><select data-order-status>' +
      orderStatusOptions().map(status => '<option ' + (order.status === status ? "selected" : "") + ">" + status + "</option>").join("") +
    "</select></div>" +
    '<div class="field"><label>' + t("riderName") + '</label><input data-rider-name value="' + escapeHtml(order.riderName || "") + '" /></div>' +
    '<div class="field"><label>' + t("riderPhone") + '</label><input data-rider-phone value="' + escapeHtml(order.riderPhone || "") + '" /></div>' +
    '<button class="primary-button field full" data-save-order="' + escapeHtml(order.id) + '" type="button">' + t("update") + "</button>" +
  "</div>";
}

function renderRestaurantOrderActions(order) {
  const finalStatus = ["Delivered", "Cancelled"].includes(order.status);
  const disabled = finalStatus ? "disabled" : "";
  return '<div class="success-actions restaurant-order-actions">' +
    '<button class="secondary-button" data-restaurant-order-status="Accepted" data-id="' + escapeHtml(order.id) + '" type="button" ' + disabled + ">Accept</button>" +
    '<button class="secondary-button" data-restaurant-order-status="Preparing" data-id="' + escapeHtml(order.id) + '" type="button" ' + disabled + ">Preparing</button>" +
    '<button class="primary-button" data-restaurant-order-status="Out for delivery" data-id="' + escapeHtml(order.id) + '" type="button" ' + disabled + ">Out for delivery</button>" +
    '<button class="danger-button" data-restaurant-order-status="Cancelled" data-id="' + escapeHtml(order.id) + '" type="button" ' + disabled + ">Cancel order</button>" +
  "</div>";
}

function bindShopManager() {
  $("#adminShopSelect")?.addEventListener("change", event => {
    state.adminShopId = event.target.value;
    localStorage.setItem("fx_admin_shop", state.adminShopId);
    renderAdmin();
  });

  $("#shopForm")?.addEventListener("submit", async event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const body = {
      name: { en: form.get("nameEn"), hi: form.get("nameHi"), bn: form.get("nameBn") },
      category: form.get("category"),
      phone: form.get("phone"),
      upiId: form.get("upiId"),
      deliveryCharge: Number(form.get("deliveryCharge")),
      openingHours: form.get("openingHours"),
      address: form.get("address"),
      active: form.has("active")
    };
    try {
      await api("/api/admin/shops/" + encodeURIComponent(state.adminShopId), { method: "PATCH", body, auth: true });
      toast("Shop saved");
      renderAdmin();
    } catch (error) {
      toast(error.message);
    }
  });

  $("#addShopForm")?.addEventListener("submit", async event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const body = {
      name: { en: form.get("nameEn"), hi: form.get("nameEn"), bn: form.get("nameEn") },
      category: form.get("category"),
      phone: form.get("phone"),
      upiId: form.get("upiId"),
      deliveryCharge: Number(form.get("deliveryCharge")),
      address: form.get("address")
    };
    try {
      const data = await api("/api/admin/shops", { method: "POST", body, auth: true });
      state.adminShopId = data.shop.id;
      localStorage.setItem("fx_admin_shop", state.adminShopId);
      toast("Shop added");
      renderAdmin();
    } catch (error) {
      toast(error.message);
    }
  });

  $("[data-delete-shop]")?.addEventListener("click", async event => {
    if (!confirm("Delete this shop, its food list, and its panel users?")) return;
    try {
      await api("/api/admin/shops/" + encodeURIComponent(event.currentTarget.dataset.deleteShop), { method: "DELETE", auth: true });
      state.adminShopId = "";
      localStorage.removeItem("fx_admin_shop");
      toast("Shop deleted");
      renderAdmin();
    } catch (error) {
      toast(error.message);
    }
  });
}

function bindUserManager() {
  $("#panelUserForm")?.addEventListener("submit", async event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const body = {
      shopId: state.adminShopId,
      panel: form.get("panel"),
      username: form.get("username"),
      password: form.get("password")
    };
    try {
      await api("/api/admin/users", { method: "POST", body, auth: true });
      toast("Panel user added");
      renderAdmin();
    } catch (error) {
      toast(error.message);
    }
  });

  $$("[data-delete-panel-user]").forEach(button => {
    button.addEventListener("click", async () => {
      if (!confirm("Delete this panel user?")) return;
      try {
        await api("/api/admin/users/" + encodeURIComponent(button.dataset.deletePanelUser), { method: "DELETE", auth: true });
        toast("Panel user deleted");
        renderAdmin();
      } catch (error) {
        toast(error.message);
      }
    });
  });

  $$("[data-save-panel-user]").forEach(button => {
    button.addEventListener("click", async () => {
      const row = button.closest("[data-panel-user]");
      const body = {
        username: $("[data-panel-username]", row).value,
        password: $("[data-panel-password]", row).value
      };
      try {
        await api("/api/admin/users/" + encodeURIComponent(button.dataset.savePanelUser), { method: "PATCH", body, auth: true });
        toast("Panel user saved");
        renderAdmin();
      } catch (error) {
        toast(error.message);
      }
    });
  });
}

function bindMenuManager() {
  $("#foodForm")?.addEventListener("submit", async event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const desc = form.get("desc") || "Freshly prepared by Food Express.";
    const body = {
      shopId: state.adminShopId,
      name: {
        en: form.get("nameEn"),
        hi: form.get("nameHi") || form.get("nameEn"),
        bn: form.get("nameBn") || form.get("nameEn")
      },
      desc: { en: desc, hi: desc, bn: desc },
      category: form.get("category"),
      price: Number(form.get("price")),
      veg: form.has("veg")
    };
    try {
      await api("/api/admin/menu", { method: "POST", body, auth: true });
      toast("Food added");
      renderAdmin();
    } catch (error) {
      toast(error.message);
    }
  });

  $$("[data-save-food]").forEach(button => {
    button.addEventListener("click", async () => {
      const row = button.closest("[data-food-row]");
      const body = {
        name: { en: $("[data-name-en]", row).value },
        price: Number($("[data-price]", row).value),
        category: $("[data-category-input]", row).value,
        active: $("[data-active]", row).checked
      };
      try {
        await api("/api/admin/menu/" + encodeURIComponent(button.dataset.saveFood), { method: "PATCH", body, auth: true });
        toast("Food saved");
        renderAdmin();
      } catch (error) {
        toast(error.message);
      }
    });
  });

  $$("[data-delete-food]").forEach(button => {
    button.addEventListener("click", async () => {
      if (!confirm("Delete this food item?")) return;
      try {
        await api("/api/admin/menu/" + encodeURIComponent(button.dataset.deleteFood), { method: "DELETE", auth: true });
        toast("Food deleted");
        renderAdmin();
      } catch (error) {
        toast(error.message);
      }
    });
  });
}

function bindOrderManager() {
  $$("[data-save-order]").forEach(button => {
    button.addEventListener("click", async () => {
      const card = button.closest("[data-order-card]");
      const body = {
        status: $("[data-order-status]", card).value,
        riderName: $("[data-rider-name]", card).value,
        riderPhone: $("[data-rider-phone]", card).value
      };
      try {
        await api("/api/admin/orders/" + encodeURIComponent(button.dataset.saveOrder), { method: "PATCH", body, auth: true });
        toast("Order updated");
        renderAdmin();
      } catch (error) {
        toast(error.message);
      }
    });
  });

  $$("[data-restaurant-order-status]").forEach(button => {
    button.addEventListener("click", async () => {
      const status = button.dataset.restaurantOrderStatus;
      if (status === "Cancelled" && !confirm("Cancel this order?")) return;
      try {
        await api("/api/admin/orders/" + encodeURIComponent(button.dataset.id), {
          method: "PATCH",
          auth: true,
          body: { status }
        });
        toast(status === "Cancelled" ? "Order cancelled" : "Order updated");
        renderAdmin();
      } catch (error) {
        toast(error.message);
      }
    });
  });
}

async function renderDelivery() {
  const app = $("#app");
  if (!state.token) {
    app.innerHTML = renderLoginPanel();
    $("#loginForm").addEventListener("submit", handleLogin);
    return;
  }

  if (!userMatchesPrivateRoute()) {
    logout();
    toast("Please login with the right panel account.");
    return;
  }

  try {
    await loadAdminData();
  } catch (error) {
    logout();
    toast(error.message);
    return;
  }

  const activeOrders = state.orders.filter(order => !["Delivered", "Cancelled"].includes(order.status));
  detectNewPanelOrders(activeOrders);
  app.innerHTML =
    '<section class="panel-head"><div><h1>' + t("deliveryPanel") + '</h1><p class="muted">Active delivery orders from your shops.</p></div>' +
    '<div class="panel-actions">' + renderNotificationButton() + '<button class="secondary-button" id="logoutButton" type="button">' + t("logout") + "</button></div></section>" +
    '<section class="delivery-board"><div class="delivery-list">' +
      (activeOrders.length ? activeOrders.map(renderDeliveryCard).join("") : '<div class="empty-state">' + t("noOrders") + "</div>") +
    "</div></section>";

  $("#logoutButton").addEventListener("click", logout);
  bindPanelNotificationButton();
  startPanelOrderPolling();
  bindDeliveryEvents();
}

function renderDeliveryCard(order) {
  return '<article class="delivery-card">' +
    "<div>" +
      '<span class="status-pill">' + escapeHtml(order.status) + "</span>" +
      "<h3>" + escapeHtml(order.id) + " - " + escapeHtml(order.customer.name) + "</h3>" +
      '<p class="muted">' + escapeHtml(localText(order.shopName)) + " | " + escapeHtml(order.customer.phone) + " | " + escapeHtml(order.customer.address) + "</p>" +
      "<p><strong>" + t("total") + ": " + money(order.total) + "</strong></p>" +
    "</div>" +
    '<div class="success-actions">' +
      '<button class="secondary-button" data-delivery-status="Out for delivery" data-id="' + escapeHtml(order.id) + '" type="button">' + t("markOut") + "</button>" +
      '<button class="primary-button" data-delivery-status="Delivered" data-id="' + escapeHtml(order.id) + '" type="button">' + t("markDone") + "</button>" +
    "</div>" +
  "</article>";
}

function bindDeliveryEvents() {
  $$("[data-delivery-status]").forEach(button => {
    button.addEventListener("click", async () => {
      try {
        await api("/api/admin/orders/" + encodeURIComponent(button.dataset.id), {
          method: "PATCH",
          auth: true,
          body: { status: button.dataset.deliveryStatus }
        });
        toast("Delivery updated");
        renderDelivery();
      } catch (error) {
        toast(error.message);
      }
    });
  });
}

async function render() {
  if (!["restaurant", "delivery"].includes(state.route)) stopPanelOrderPolling();
  $$(".nav-link").forEach(button => {
    const key = button.dataset.route === "home" ? "user" : button.dataset.route;
    button.textContent = t(key);
    button.classList.toggle("active", button.dataset.route === state.route);
  });

  try {
    if (state.route === "superadmin" || state.route === "restaurant") return await renderAdmin();
    if (state.route === "delivery") return await renderDelivery();
    if (state.locationStatus === "idle") {
      renderAddressGate();
      return;
    }
    if (state.locationStatus !== "allowed") {
      renderLocationBlocked();
      return;
    }
    await loadPublicData();
    await refreshOrderHistory();
    renderHome();
  } catch (error) {
    $("#app").innerHTML = '<div class="empty-state">' + escapeHtml(error.message) + "</div>";
  }
}

function init() {
  bindLogoPopup();
  $("#languageSelect").value = state.lang;
  $("#languageSelect").addEventListener("change", event => {
    state.lang = event.target.value;
    localStorage.setItem("fx_lang", state.lang);
    render();
  });

  $$(".brand").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      setRoute(link.dataset.route || "home");
    });
  });

  $$("[data-scroll-target]").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      const target = link.dataset.scrollTarget;
      state.route = "home";
      history.pushState({}, "", "/#" + target);
      render().then(() => {
        document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  });

  window.addEventListener("popstate", () => {
    state.route = routeFromLocation();
    render();
  });

  window.addEventListener("hashchange", () => {
    state.route = routeFromLocation();
    render();
  });

  state.route = routeFromLocation();
  render();
}

init();
