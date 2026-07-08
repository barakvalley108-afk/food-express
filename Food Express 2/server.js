const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const PORT = Number(process.env.PORT || 3000);
const ROOT = __dirname;
const PUBLIC_DIR = path.join(ROOT, "public");
const DATA_DIR = path.join(ROOT, "data");

const FILES = {
  shops: path.join(DATA_DIR, "shops.json"),
  menu: path.join(DATA_DIR, "menu.json"),
  orders: path.join(DATA_DIR, "orders.json"),
  users: path.join(DATA_DIR, "users.json")
};

const defaultUsers = [
  {
    id: "user-super-admin",
    username: process.env.SUPER_ADMIN_USER || "Koron2013",
    password: process.env.SUPER_ADMIN_PASS || "Msdhoni@7",
    role: "Super Admin",
    panel: "superadmin",
    scope: "all",
    shopId: ""
  },
  {
    id: "user-spice-restaurant",
    username: process.env.SHOP_ONE_USER || "spice",
    password: process.env.SHOP_ONE_PASS || "spice@123",
    role: "Restaurant",
    panel: "restaurant",
    scope: "shop",
    shopId: "spice-corner"
  },
  {
    id: "user-bengal-restaurant",
    username: process.env.SHOP_TWO_USER || "bengal",
    password: process.env.SHOP_TWO_PASS || "bengal@123",
    role: "Restaurant",
    panel: "restaurant",
    scope: "shop",
    shopId: "bengal-bites"
  },
  {
    id: "user-tandoor-restaurant",
    username: process.env.SHOP_THREE_USER || "tandoor",
    password: process.env.SHOP_THREE_PASS || "tandoor@123",
    role: "Restaurant",
    panel: "restaurant",
    scope: "shop",
    shopId: "tandoor-house"
  },
  {
    id: "user-spice-delivery",
    username: "spice-delivery",
    password: "delivery@123",
    role: "Delivery",
    panel: "delivery",
    scope: "delivery",
    shopId: "spice-corner"
  }
];

const sessions = new Map();

const defaultShops = [
  {
    id: "spice-corner",
    name: { en: "Spice Corner", hi: "स्पाइस कॉर्नर", bn: "স্পাইস কর্নার" },
    tagline: {
      en: "North Indian meals and rolls",
      hi: "नॉर्थ इंडियन खाना और रोल्स",
      bn: "নর্থ ইন্ডিয়ান খাবার ও রোল"
    },
    category: "North Indian",
    phone: "919999999999",
    address: "Main Market, Kolkata",
    openingHours: "10:00 AM - 11:00 PM",
    upiId: "spicecorner@upi",
    deliveryCharge: 20,
    rating: 4.7,
    active: true,
    tones: ["#d94b2b", "#f4b942", "#243b55"]
  },
  {
    id: "bengal-bites",
    name: { en: "Bengal Bites", hi: "बंगाल बाइट्स", bn: "বেঙ্গল বাইটস" },
    tagline: {
      en: "Bengali thali, sweets, and snacks",
      hi: "बंगाली थाली, मिठाई और स्नैक्स",
      bn: "বাঙালি থালি, মিষ্টি ও স্ন্যাকস"
    },
    category: "Bengali",
    phone: "918888888888",
    address: "Lake Road, Kolkata",
    openingHours: "9:30 AM - 10:30 PM",
    upiId: "bengalbites@upi",
    deliveryCharge: 20,
    rating: 4.6,
    active: true,
    tones: ["#1f8a70", "#f2d06b", "#8c3b1f"]
  },
  {
    id: "tandoor-house",
    name: { en: "Tandoor House", hi: "तंदूर हाउस", bn: "তন্দুর হাউস" },
    tagline: {
      en: "Kebabs, biryani, and hot breads",
      hi: "कबाब, बिरयानी और गरम ब्रेड",
      bn: "কাবাব, বিরিয়ানি ও গরম রুটি"
    },
    category: "Tandoor",
    phone: "917777777777",
    address: "City Center, Howrah",
    openingHours: "11:00 AM - 12:00 AM",
    upiId: "tandoorhouse@upi",
    deliveryCharge: 20,
    rating: 4.8,
    active: true,
    tones: ["#b9361d", "#f4b942", "#17212b"]
  }
];

const defaultMenu = [
  menuItem("spice-corner", "paneer-butter-masala", "Paneer Butter Masala", "पनीर बटर मसाला", "পনির বাটার মসলা", "Soft paneer in tomato-butter gravy.", "Main Course", 180, true, ["#d94b2b", "#f4b942", "#fff5df"]),
  menuItem("spice-corner", "chicken-roll", "Chicken Kathi Roll", "चिकन काठी रोल", "চিকেন কাঠি রোল", "Flaky paratha roll with spiced chicken.", "Rolls", 120, false, ["#c0392b", "#f5c16c", "#243b55"]),
  menuItem("spice-corner", "veg-hakka-noodles", "Veg Hakka Noodles", "वेज हक्का नूडल्स", "ভেজ হাক্কা নুডলস", "Street-style noodles with crunchy vegetables.", "Chinese", 150, true, ["#cc4b24", "#f2b84b", "#2f8f5b"]),
  menuItem("bengal-bites", "fish-thali", "Fish Thali", "फिश थाली", "মাছের থালি", "Rice, dal, fish curry, bhaja, and chutney.", "Thali", 210, false, ["#1f8a70", "#f2d06b", "#2d4f3a"]),
  menuItem("bengal-bites", "veg-thali", "Veg Bengali Thali", "वेज बंगाली थाली", "ভেজ বাঙালি থালি", "Rice, dal, sabzi, bhaja, and chutney.", "Thali", 160, true, ["#24845b", "#f4b942", "#fff5df"]),
  menuItem("bengal-bites", "mishti-doi", "Mishti Doi", "मिष्टी दोई", "মিষ্টি দই", "Creamy sweet curd served chilled.", "Desserts", 70, true, ["#8c3b1f", "#e2a349", "#fff0d6"]),
  menuItem("tandoor-house", "chicken-biryani", "Chicken Biryani", "चिकन बिरयानी", "চিকেন বিরিয়ানি", "Aromatic rice, tender chicken, spices, and raita.", "Biryani", 220, false, ["#b26a1f", "#f2d06b", "#314d2e"]),
  menuItem("tandoor-house", "tandoori-roti", "Tandoori Roti", "तंदूरी रोटी", "তন্দুরি রুটি", "Hot tandoor bread with butter option.", "Breads", 25, true, ["#d98c2b", "#f7df9b", "#17212b"]),
  menuItem("tandoor-house", "seekh-kebab", "Seekh Kebab", "सीख कबाब", "সিক কাবাব", "Juicy minced kebab cooked over flame.", "Kebab", 190, false, ["#9e2a2b", "#f4b942", "#243b55"])
];

function menuItem(shopId, id, en, hi, bn, desc, category, price, veg, tones) {
  return {
    id,
    shopId,
    name: { en, hi, bn },
    desc: { en: desc, hi: desc, bn: desc },
    category,
    price,
    veg,
    active: true,
    tones
  };
}

function ensureData() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(FILES.shops)) writeJson(FILES.shops, defaultShops);
  if (!fs.existsSync(FILES.menu)) writeJson(FILES.menu, defaultMenu);
  if (!fs.existsSync(FILES.orders)) writeJson(FILES.orders, []);
  if (!fs.existsSync(FILES.users)) writeJson(FILES.users, defaultUsers);
}

function readJson(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return fallback;
  }
}

function writeJson(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2), "utf8");
}

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body)
  });
  res.end(body);
}

function sendError(res, status, message) {
  sendJson(res, status, { error: message });
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", chunk => {
      body += chunk;
      if (body.length > 1_000_000) {
        reject(new Error("Request is too large"));
        req.destroy();
      }
    });
    req.on("end", () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

function publicShops() {
  return readJson(FILES.shops, defaultShops).filter(shop => shop.active !== false);
}

function allShopsFor(user) {
  const shops = readJson(FILES.shops, defaultShops);
  if (!user || isSuperAdmin(user)) return shops;
  return shops.filter(shop => shop.id === user.shopId);
}

function allMenuFor(user, shopId) {
  const menu = readJson(FILES.menu, defaultMenu);
  return menu.filter(item => {
    if (shopId && item.shopId !== shopId) return false;
    if (!user) return item.active !== false;
    if (isSuperAdmin(user)) return true;
    return item.shopId === user.shopId;
  });
}

function allOrdersFor(user) {
  const orders = readJson(FILES.orders, []);
  if (!user || isSuperAdmin(user)) return orders;
  return orders.filter(order => order.shopId === user.shopId);
}

function normalizePhone(phone) {
  return String(phone || "").replace(/[^\d]/g, "");
}

function localName(value) {
  return value?.en || Object.values(value || {})[0] || "";
}

function allUsers() {
  return readJson(FILES.users, defaultUsers);
}

function getAuthUser(req) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  return token ? sessions.get(token) : null;
}

function requireAuth(req, res) {
  const user = getAuthUser(req);
  if (!user) {
    sendError(res, 401, "Private panel login required.");
    return null;
  }
  return user;
}

function isSuperAdmin(user) {
  return Boolean(user && (user.panel === "superadmin" || user.scope === "all"));
}

function isRestaurantUser(user) {
  return Boolean(user && (user.panel === "restaurant" || user.role === "Restaurant"));
}

function isDeliveryUser(user) {
  return Boolean(user && (user.panel === "delivery" || user.role === "Delivery"));
}

function canManageShop(user, shopId) {
  return Boolean(user && (isSuperAdmin(user) || (isRestaurantUser(user) && user.shopId === shopId)));
}

function canHandleDelivery(user, shopId) {
  return Boolean(user && (isSuperAdmin(user) || ((isRestaurantUser(user) || isDeliveryUser(user)) && user.shopId === shopId)));
}

function allowedStatusesFor(user) {
  if (isSuperAdmin(user)) {
    return ["Received", "Accepted", "Preparing", "Ready", "Out for delivery", "Delivered", "Cancelled"];
  }
  if (isRestaurantUser(user)) {
    return ["Accepted", "Preparing", "Out for delivery", "Cancelled"];
  }
  if (isDeliveryUser(user)) {
    return ["Out for delivery", "Delivered"];
  }
  return [];
}

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function createWhatsAppUrl(order, shop) {
  const phone = normalizePhone(shop.phone);
  const items = order.items.map(item => `${item.qty} x ${item.name.en} - Rs ${item.lineTotal}`).join("\n");
  const text = [
    `New Food Express order: ${order.id}`,
    `Shop: ${shop.name.en}`,
    `Customer: ${order.customer.name}`,
    `Phone: ${order.customer.phone}`,
    `Address: ${order.customer.address}`,
    "",
    items,
    "",
    `Subtotal: Rs ${order.subtotal}`,
    `Delivery: Rs ${order.deliveryCharge}`,
    `Total: Rs ${order.total}`,
    `Payment: ${order.paymentMethod}`,
    order.customer.notes ? `Notes: ${order.customer.notes}` : ""
  ].filter(Boolean).join("\n");

  return phone ? `https://wa.me/${phone}?text=${encodeURIComponent(text)}` : "";
}

function createUpiUrl(order, shop) {
  if (!shop.upiId) return "";
  const params = new URLSearchParams({
    pa: shop.upiId,
    pn: shop.name.en,
    am: String(order.total),
    cu: "INR",
    tn: `Food Express order ${order.id}`
  });
  return `upi://pay?${params.toString()}`;
}

function makeOrder(payload, authCustomer) {
  const shops = publicShops();
  const shop = shops.find(item => item.id === payload.shopId);
  if (!shop) throw new Error("Please select an active shop.");

  const menu = allMenuFor(null, shop.id);
  const items = Array.isArray(payload.items) ? payload.items : [];
  const selected = [];

  for (const item of items) {
    const menuItem = menu.find(food => food.id === item.id);
    const qty = Math.max(1, Math.min(20, Number(item.qty || 1)));
    if (menuItem) {
      selected.push({
        id: menuItem.id,
        name: menuItem.name,
        price: Number(menuItem.price),
        qty,
        lineTotal: Number(menuItem.price) * qty
      });
    }
  }

  if (!selected.length) throw new Error("Please add at least one food item.");

  const customer = {
    id: authCustomer?.id || "",
    name: String(authCustomer?.name || payload.customerName || "").trim(),
    phone: String(authCustomer?.phone || payload.customerPhone || "").trim(),
    address: String(payload.customerAddress || "").trim(),
    notes: String(payload.notes || "").trim()
  };

  if (!customer.name || !customer.phone || !customer.address) {
    throw new Error("Customer name, phone, and address are required.");
  }

  const subtotal = selected.reduce((sum, item) => sum + item.lineTotal, 0);
  const deliveryCharge = Number(shop.deliveryCharge || 20);
  const total = subtotal + deliveryCharge;
  const paymentMethod = payload.paymentMethod === "UPI" ? "UPI" : "COD";
  const now = new Date();
  const order = {
    id: `FX-${now.getTime().toString(36).toUpperCase()}`,
    shopId: shop.id,
    shopName: shop.name,
    customer,
    items: selected,
    subtotal,
    deliveryCharge,
    total,
    paymentMethod,
    paymentStatus: paymentMethod === "COD" ? "Collect on delivery" : "UPI amount fixed",
    status: "Received",
    riderName: "",
    riderPhone: "",
    createdAt: now.toISOString(),
    updatedAt: now.toISOString()
  };

  order.whatsappUrl = createWhatsAppUrl(order, shop);
  order.upiUrl = paymentMethod === "UPI" ? createUpiUrl(order, shop) : "";
  return order;
}

function updateOrder(user, id, patch) {
  const orders = readJson(FILES.orders, []);
  const index = orders.findIndex(order => order.id === id);
  if (index === -1) return null;
  if (!canHandleDelivery(user, orders[index].shopId)) return false;

  const statuses = allowedStatusesFor(user);
  const order = orders[index];
  if (patch.status && !statuses.includes(patch.status)) return false;
  if (patch.status) order.status = patch.status;
  if (typeof patch.riderName === "string") order.riderName = patch.riderName.trim();
  if (typeof patch.riderPhone === "string") order.riderPhone = patch.riderPhone.trim();
  order.updatedAt = new Date().toISOString();
  orders[index] = order;
  writeJson(FILES.orders, orders);
  return order;
}

function updateShop(user, id, patch) {
  const shops = readJson(FILES.shops, defaultShops);
  const index = shops.findIndex(shop => shop.id === id);
  if (index === -1) return null;
  if (!canManageShop(user, id)) return false;

  const current = shops[index];
  const next = {
    ...current,
    name: patch.name ? { ...current.name, ...patch.name } : current.name,
    tagline: patch.tagline ? { ...current.tagline, ...patch.tagline } : current.tagline,
    category: typeof patch.category === "string" ? patch.category.trim() : current.category,
    phone: normalizePhone(patch.phone ?? current.phone),
    address: typeof patch.address === "string" ? patch.address.trim() : current.address,
    openingHours: typeof patch.openingHours === "string" ? patch.openingHours.trim() : current.openingHours,
    upiId: typeof patch.upiId === "string" ? patch.upiId.trim() : current.upiId,
    deliveryCharge: Number.isFinite(Number(patch.deliveryCharge)) ? Math.max(0, Number(patch.deliveryCharge)) : current.deliveryCharge,
    active: typeof patch.active === "boolean" ? patch.active : current.active
  };

  shops[index] = next;
  writeJson(FILES.shops, shops);
  return next;
}

function addShop(user, payload) {
  if (!isSuperAdmin(user)) throw new Error("Only super admin can add shops.");
  const shops = readJson(FILES.shops, defaultShops);
  const name = String(payload.name?.en || payload.name || "").trim();
  if (!name) throw new Error("Shop name is required.");

  const idBase = slugify(name);
  let id = idBase || `shop-${Date.now()}`;
  let suffix = 2;
  while (shops.some(shop => shop.id === id)) id = `${idBase}-${suffix++}`;

  const shop = {
    id,
    name: {
      en: name,
      hi: String(payload.name?.hi || name).trim(),
      bn: String(payload.name?.bn || name).trim()
    },
    tagline: {
      en: String(payload.tagline?.en || "Fresh food shop").trim(),
      hi: String(payload.tagline?.hi || "Fresh food shop").trim(),
      bn: String(payload.tagline?.bn || "Fresh food shop").trim()
    },
    category: String(payload.category || "Restaurant").trim(),
    phone: normalizePhone(payload.phone || ""),
    address: String(payload.address || "").trim(),
    openingHours: String(payload.openingHours || "10:00 AM - 11:00 PM").trim(),
    upiId: String(payload.upiId || "foodexpress@upi").trim(),
    deliveryCharge: Math.max(0, Number(payload.deliveryCharge || 20)),
    rating: 4.5,
    active: true,
    tones: ["#d94b2b", "#f4b942", "#243b55"]
  };

  shops.unshift(shop);
  writeJson(FILES.shops, shops);
  return shop;
}

function deleteShop(user, id) {
  if (!isSuperAdmin(user)) return false;
  const shops = readJson(FILES.shops, defaultShops);
  const shop = shops.find(item => item.id === id);
  if (!shop) return null;

  writeJson(FILES.shops, shops.filter(item => item.id !== id));

  const menu = readJson(FILES.menu, defaultMenu);
  writeJson(FILES.menu, menu.filter(item => item.shopId !== id));

  const users = allUsers();
  writeJson(FILES.users, users.filter(account => account.panel === "superadmin" || account.shopId !== id));
  return true;
}

function updateMenuItem(user, id, patch) {
  const menu = readJson(FILES.menu, defaultMenu);
  const index = menu.findIndex(item => item.id === id);
  if (index === -1) return null;
  if (!canManageShop(user, menu[index].shopId)) return false;

  const item = menu[index];
  const next = {
    ...item,
    name: patch.name ? { ...item.name, ...patch.name } : item.name,
    desc: patch.desc ? { ...item.desc, ...patch.desc } : item.desc,
    category: typeof patch.category === "string" ? patch.category.trim() : item.category,
    price: Number.isFinite(Number(patch.price)) ? Math.max(1, Number(patch.price)) : item.price,
    veg: typeof patch.veg === "boolean" ? patch.veg : item.veg,
    active: typeof patch.active === "boolean" ? patch.active : item.active
  };

  menu[index] = next;
  writeJson(FILES.menu, menu);
  return next;
}

function addMenuItem(user, payload) {
  const shopId = String(payload.shopId || user.shopId || "").trim();
  if (!canManageShop(user, shopId)) throw new Error("You cannot add food for this shop.");
  const shops = readJson(FILES.shops, defaultShops);
  if (!shops.some(shop => shop.id === shopId)) throw new Error("Shop not found.");

  const menu = readJson(FILES.menu, defaultMenu);
  const baseName = String(payload.name?.en || payload.name || "").trim();
  if (!baseName) throw new Error("Food name is required.");

  const idBase = slugify(`${shopId}-${baseName}`);
  let id = idBase || `item-${Date.now()}`;
  let suffix = 2;
  while (menu.some(item => item.id === id)) id = `${idBase}-${suffix++}`;

  const desc = String(payload.desc?.en || payload.desc || "Freshly prepared by Food Express.").trim();
  const item = {
    id,
    shopId,
    name: {
      en: baseName,
      hi: String(payload.name?.hi || baseName).trim(),
      bn: String(payload.name?.bn || baseName).trim()
    },
    desc: {
      en: desc,
      hi: String(payload.desc?.hi || desc).trim(),
      bn: String(payload.desc?.bn || desc).trim()
    },
    category: String(payload.category || "Specials").trim(),
    price: Math.max(1, Number(payload.price || 99)),
    veg: payload.veg !== false,
    active: true,
    tones: ["#d94b2b", "#f4b942", "#2f8f5b"]
  };

  menu.unshift(item);
  writeJson(FILES.menu, menu);
  return item;
}

function usersForPanel(user) {
  if (isSuperAdmin(user)) {
    return allUsers().filter(account => account.panel !== "superadmin");
  }
  return [];
}

function canCreatePanelUser(manager, payload) {
  const panel = String(payload.panel || "").trim();
  const shopId = String(payload.shopId || manager?.shopId || "").trim();
  if (!manager) return false;
  if (isSuperAdmin(manager)) return panel === "restaurant" || panel === "delivery";
  return false;
}

function addPanelUser(manager, payload) {
  if (!canCreatePanelUser(manager, payload)) throw new Error("You cannot create this panel user.");
  const users = allUsers();
  const username = String(payload.username || "").trim();
  const password = String(payload.password || "").trim();
  const panel = String(payload.panel || "").trim();
  const shopId = String(payload.shopId || manager.shopId || "").trim();
  if (!username || !password) throw new Error("Username and password are required.");
  if (users.some(account => account.username === username)) throw new Error("Username already exists.");
  if (!readJson(FILES.shops, defaultShops).some(shop => shop.id === shopId)) throw new Error("Shop not found.");

  const user = {
    id: `user-${Date.now().toString(36)}-${crypto.randomBytes(3).toString("hex")}`,
    username,
    password,
    role: panel === "restaurant" ? "Restaurant" : "Delivery",
    panel,
    scope: panel === "restaurant" ? "shop" : "delivery",
    shopId,
    active: true
  };

  users.push(user);
  writeJson(FILES.users, users);
  return user;
}

function updatePanelUser(manager, id, patch) {
  if (!isSuperAdmin(manager)) return false;
  const users = allUsers();
  const index = users.findIndex(account => account.id === id);
  if (index === -1) return null;
  if (users[index].panel === "superadmin") return false;

  const current = users[index];
  const username = String(patch.username ?? current.username).trim();
  const password = String(patch.password ?? current.password).trim();
  const panel = String(patch.panel ?? current.panel).trim();
  const shopId = String(patch.shopId ?? current.shopId).trim();

  if (!username || !password) throw new Error("Username and password are required.");
  if (!["restaurant", "delivery"].includes(panel)) throw new Error("Panel must be restaurant or delivery.");
  if (users.some((account, accountIndex) => accountIndex !== index && account.username === username)) {
    throw new Error("Username already exists.");
  }
  if (!readJson(FILES.shops, defaultShops).some(shop => shop.id === shopId)) throw new Error("Shop not found.");

  const next = {
    ...current,
    username,
    password,
    panel,
    role: panel === "restaurant" ? "Restaurant" : "Delivery",
    scope: panel === "restaurant" ? "shop" : "delivery",
    shopId,
    active: typeof patch.active === "boolean" ? patch.active : current.active !== false
  };

  users[index] = next;
  writeJson(FILES.users, users);
  return next;
}

function deletePanelUser(manager, id) {
  const users = allUsers();
  const target = users.find(account => account.id === id);
  if (!target) return null;
  if (target.panel === "superadmin") return false;
  if (isSuperAdmin(manager)) {
    writeJson(FILES.users, users.filter(account => account.id !== id));
    return true;
  }
  return false;
}

async function handleApi(req, res, url) {
  if (req.method === "GET" && url.pathname === "/api/shops") {
    const user = getAuthUser(req);
    return sendJson(res, 200, { shops: user ? allShopsFor(user) : publicShops() });
  }

  if (req.method === "GET" && url.pathname === "/api/menu") {
    const user = getAuthUser(req);
    const shopId = url.searchParams.get("shopId") || "";
    return sendJson(res, 200, { menu: allMenuFor(user, shopId) });
  }

  if (req.method === "POST" && url.pathname === "/api/login") {
    const body = await parseBody(req);
    const panel = String(body.panel || "").trim();
    const username = String(body.username || "").trim();
    const password = String(body.password || "");
    if (!["superadmin", "restaurant", "delivery"].includes(panel)) {
      return sendError(res, 400, "Please login from the correct private panel link.");
    }
    const user = allUsers().find(account =>
      account.username === username &&
      account.password === password &&
      account.panel === panel &&
      account.active !== false
    );
    if (!user) return sendError(res, 401, "Wrong username or password for this panel.");

    const token = crypto.randomBytes(24).toString("hex");
    const publicUser = { id: user.id, username: user.username, role: user.role, panel: user.panel, scope: user.scope, shopId: user.shopId || "" };
    sessions.set(token, publicUser);
    return sendJson(res, 200, { token, user: publicUser });
  }

  if (req.method === "POST" && url.pathname === "/api/orders") {
    try {
      const order = makeOrder(await parseBody(req), null);
      const orders = readJson(FILES.orders, []);
      orders.unshift(order);
      writeJson(FILES.orders, orders);
      return sendJson(res, 201, { order });
    } catch (error) {
      return sendError(res, 400, error.message);
    }
  }

  const publicOrderMatch = url.pathname.match(/^\/api\/orders\/([^/]+)$/);
  if (publicOrderMatch && req.method === "GET") {
    const id = decodeURIComponent(publicOrderMatch[1]);
    const order = readJson(FILES.orders, []).find(item => item.id === id);
    return order ? sendJson(res, 200, { order }) : sendError(res, 404, "Order not found.");
  }

  if (url.pathname.startsWith("/api/admin")) {
    const user = requireAuth(req, res);
    if (!user) return;

    if (req.method === "GET" && url.pathname === "/api/admin/shops") {
      return sendJson(res, 200, { shops: allShopsFor(user) });
    }

    if (req.method === "GET" && url.pathname === "/api/admin/users") {
      return sendJson(res, 200, { users: usersForPanel(user) });
    }

    if (req.method === "POST" && url.pathname === "/api/admin/users") {
      try {
        return sendJson(res, 201, { user: addPanelUser(user, await parseBody(req)) });
      } catch (error) {
        return sendError(res, 400, error.message);
      }
    }

    if (req.method === "POST" && url.pathname === "/api/admin/shops") {
      try {
        return sendJson(res, 201, { shop: addShop(user, await parseBody(req)) });
      } catch (error) {
        return sendError(res, 400, error.message);
      }
    }

    if (req.method === "GET" && url.pathname === "/api/admin/orders") {
      return sendJson(res, 200, { orders: allOrdersFor(user) });
    }

    if (req.method === "POST" && url.pathname === "/api/admin/menu") {
      try {
        return sendJson(res, 201, { item: addMenuItem(user, await parseBody(req)) });
      } catch (error) {
        return sendError(res, 400, error.message);
      }
    }

    const shopMatch = url.pathname.match(/^\/api\/admin\/shops\/([^/]+)$/);
    if (shopMatch && req.method === "PATCH") {
      const shop = updateShop(user, decodeURIComponent(shopMatch[1]), await parseBody(req));
      if (shop === false) return sendError(res, 403, "You cannot manage this shop.");
      return shop ? sendJson(res, 200, { shop }) : sendError(res, 404, "Shop not found.");
    }

    if (shopMatch && req.method === "DELETE") {
      const deleted = deleteShop(user, decodeURIComponent(shopMatch[1]));
      if (deleted === false) return sendError(res, 403, "Only super admin can delete shops.");
      return deleted ? sendJson(res, 200, { ok: true }) : sendError(res, 404, "Shop not found.");
    }

    const orderMatch = url.pathname.match(/^\/api\/admin\/orders\/([^/]+)$/);
    if (orderMatch && req.method === "PATCH") {
      const order = updateOrder(user, decodeURIComponent(orderMatch[1]), await parseBody(req));
      if (order === false) return sendError(res, 403, "You cannot manage this order.");
      return order ? sendJson(res, 200, { order }) : sendError(res, 404, "Order not found.");
    }

    const menuMatch = url.pathname.match(/^\/api\/admin\/menu\/([^/]+)$/);
    if (menuMatch && req.method === "PATCH") {
      const item = updateMenuItem(user, decodeURIComponent(menuMatch[1]), await parseBody(req));
      if (item === false) return sendError(res, 403, "You cannot manage this food item.");
      return item ? sendJson(res, 200, { item }) : sendError(res, 404, "Food item not found.");
    }

    if (menuMatch && req.method === "DELETE") {
      const id = decodeURIComponent(menuMatch[1]);
      const menu = readJson(FILES.menu, defaultMenu);
      const item = menu.find(food => food.id === id);
      if (!item) return sendError(res, 404, "Food item not found.");
      if (!canManageShop(user, item.shopId)) return sendError(res, 403, "You cannot manage this food item.");
      writeJson(FILES.menu, menu.filter(food => food.id !== id));
      return sendJson(res, 200, { ok: true });
    }

    const userMatch = url.pathname.match(/^\/api\/admin\/users\/([^/]+)$/);
    if (userMatch && req.method === "PATCH") {
      try {
        const panelUser = updatePanelUser(user, decodeURIComponent(userMatch[1]), await parseBody(req));
        if (panelUser === false) return sendError(res, 403, "Only super admin can edit panel users.");
        return panelUser ? sendJson(res, 200, { user: panelUser }) : sendError(res, 404, "User not found.");
      } catch (error) {
        return sendError(res, 400, error.message);
      }
    }

    if (userMatch && req.method === "DELETE") {
      const deleted = deletePanelUser(user, decodeURIComponent(userMatch[1]));
      if (deleted === false) return sendError(res, 403, "You cannot remove this user.");
      return deleted ? sendJson(res, 200, { ok: true }) : sendError(res, 404, "User not found.");
    }
  }

  return sendError(res, 404, "API route not found.");
}

function serveStatic(req, res, url) {
  const safePath = path.normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, "");
  let filePath = path.join(PUBLIC_DIR, safePath === "/" ? "index.html" : safePath);

  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  fs.stat(filePath, (error, stat) => {
    if (error || !stat.isFile()) filePath = path.join(PUBLIC_DIR, "index.html");
    const types = {
      ".html": "text/html; charset=utf-8",
      ".css": "text/css; charset=utf-8",
      ".js": "text/javascript; charset=utf-8",
      ".json": "application/json; charset=utf-8",
      ".png": "image/png",
      ".jpg": "image/jpeg",
      ".jpeg": "image/jpeg",
      ".webp": "image/webp",
      ".svg": "image/svg+xml"
    };

    fs.readFile(filePath, (readError, content) => {
      if (readError) {
        res.writeHead(500);
        return res.end("Server error");
      }
      res.writeHead(200, { "Content-Type": types[path.extname(filePath).toLowerCase()] || "application/octet-stream" });
      res.end(content);
    });
  });
}

async function handleRequest(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  try {
    if (req.method === "GET" && url.pathname === "/healthz") {
      return sendJson(res, 200, { ok: true, name: "Food Express" });
    }
    if (url.pathname.startsWith("/api/")) return await handleApi(req, res, url);
    return serveStatic(req, res, url);
  } catch (error) {
    return sendError(res, 500, error.message || "Server error");
  }
}

ensureData();
http.createServer(handleRequest).listen(PORT, () => {
  console.log(`Food Express multi-shop is running at http://localhost:${PORT}`);
  console.log("Super admin: Koron2013 / Msdhoni@7");
  console.log("Restaurant: spice / spice@123, tandoor / tandoor@123");
  console.log("Delivery: spice-delivery / delivery@123");
});
