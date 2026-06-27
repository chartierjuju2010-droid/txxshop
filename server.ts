import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;
const ORDERS_FILE = path.join(process.cwd(), "orders.json");
const PRODUCTS_FILE = path.join(process.cwd(), "products.json");

app.use(express.json());

// Helper to generate a random 4-character uppercase alphanumeric order code
function generateOrderCode(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "";
  for (let i = 0; i < 4; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `TX-${result}`;
}

// Interfaces
interface OrderItem {
  name: string;
  selectedOption?: string;
  unitPrice: number;
  quantity: number;
  total: number;
}

interface Order {
  id: string;
  discordUsername: string;
  items: OrderItem[];
  totalPrice: number;
  status: "En attente" | "Livré" | "Annulé";
  createdAt: string;
  notes?: string;
}

interface ProductOption {
  label: string;
  price: number;
  description?: string;
}

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  hasOptions: boolean;
  options?: ProductOption[];
  category: string;
  badge?: string;
  image?: string;
}

// Fallback initial products
const DEFAULT_PRODUCTS: Product[] = [
  {
    id: "nord-vpn",
    name: "ACC0UNT N0RD VPN FULL ACCESS",
    description: "Compte Nord VPN avec accès complet. Sécurisé, stable et opérationnel.",
    price: 6.5,
    hasOptions: false,
    category: "VPN",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "infra-vpn",
    name: "INFRA VPN NO L0GS",
    description: "VPN ultra-sécurisé sans aucun log de connexion enregistré.",
    price: 4.5,
    hasOptions: true,
    options: [
      { label: "1 MOIS", price: 4.5 },
      { label: "LIFETIME (À vie)", price: 10.0 }
    ],
    category: "VPN",
    image: "https://images.unsplash.com/photo-1601597111158-2fceff270190?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "tunnelbear",
    name: "ACC0UNT TUNN3L B3AR VPN FULL ACCESS",
    description: "Accès complet premium au service TunnelBear VPN pour un compte.",
    price: 3.0,
    hasOptions: false,
    category: "VPN",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "crunchyroll",
    name: "ACC0UNT CRUNCHYR0LL",
    description: "Entièrement vérifié et opérationnel ! Email + Mot de passe fournis pour l'accès.",
    price: 2.5,
    hasOptions: false,
    category: "Streaming & Abonnements",
    image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "youtube",
    name: "ACC0UNT Y0UTUBE",
    description: "Entièrement vérifié et opérationnel ! Email + Mot de passe fournis pour l'accès premium pendant 3 mois.",
    price: 5.0,
    hasOptions: false,
    category: "Streaming & Abonnements",
    badge: "3 MOIS",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "netflix",
    name: "ACC0UNT NETFL1X",
    description: "Entièrement vérifié et opérationnel ! Email + Mot de passe fournis pour l'accès.",
    price: 2.0,
    hasOptions: false,
    category: "Streaming & Abonnements",
    image: "https://images.unsplash.com/photo-1574375927938-d5a98e8edd85?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "paramount",
    name: "ACC0UNT PARAMOUNT",
    description: "Entièrement vérifié et opérationnel ! Email + Mot de passe fournis pour l'accès.",
    price: 1.35,
    hasOptions: false,
    category: "Streaming & Abonnements",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "nba-site",
    name: "ACC0UNT NBA S1TE",
    description: "Entièrement vérifié et opérationnel ! Email + Mot de passe fournis pour l'accès.",
    price: 2.5,
    hasOptions: false,
    category: "Streaming & Abonnements",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "adn",
    name: "ACC0UNT ADN",
    description: "Entièrement vérifié et opérationnel ! Email + Mot de passe fournis pour l'accès.",
    price: 2.0,
    hasOptions: false,
    category: "Streaming & Abonnements",
    image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "supercell",
    name: "ACC0UNT SUP3RCELL",
    description: "Entièrement vérifié et opérationnel ! Email + Mot de passe fournis pour l'accès.",
    price: 5.0,
    hasOptions: false,
    category: "Gaming & Comptes",
    badge: "3 MOIS",
    image: "https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "xbox-gamepass",
    name: "ACC0UNT XB0X GAM3PASS 1 MONTH FULL ACCESS !!",
    description: "Accès complet 1 Mois au Xbox GamePass. Sûr, rapide et sécurisé.",
    price: 7.5,
    hasOptions: false,
    category: "Gaming & Comptes",
    badge: "1 MOIS",
    image: "https://images.unsplash.com/photo-1605901309584-818e25960a8f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "steam",
    name: "ACC0UNT ST3AM",
    description: "Entièrement vérifié et opérationnel ! Email + Mot de passe fournis pour l'accès.",
    price: 2.5,
    hasOptions: false,
    category: "Gaming & Comptes",
    image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "nitro-boost-deco",
    name: "N1TR0 B0OST AND DEC0",
    description: "Sous forme de lien d'activation direct. Sûr et sécurisé. Grosse réduction si vous en prenez plusieurs !",
    price: 2.25,
    hasOptions: true,
    options: [
      { label: "Option 4.99", price: 2.25 },
      { label: "Option 5.99", price: 2.55 },
      { label: "Option 6.99", price: 2.95 },
      { label: "Option 7.99", price: 3.05 },
      { label: "Option 8.49", price: 3.25 },
      { label: "Option 9.99", price: 3.95 },
      { label: "Option 11.99", price: 4.4 }
    ],
    category: "Discord & Nitro",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "discord-server-boost",
    name: "DISC0RD SERVER B0OST",
    description: "Livraison de 14 Boosts pour votre serveur Discord pendant 1 Mois.",
    price: 4.5,
    hasOptions: false,
    category: "Discord & Nitro",
    badge: "14 BOOSTS",
    image: "https://images.unsplash.com/photo-1596496356611-d602334b07fb?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "valorant-skins",
    name: "ACC0UNT VAL0RANT WITH SK1NS",
    description: "Compte Valorant aléatoire (Full Random) contenant divers skins de jeu.",
    price: 3.4,
    hasOptions: false,
    category: "Gaming & Comptes",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "fortnite-skins-no-fa",
    name: "ACC0UNT FORTN1TE SKINS LIFETIME ( NO FULL ACCESS )",
    description: "Compte Fortnite avec skins à vie (sans accès email d'origine).",
    price: 3.0,
    hasOptions: true,
    options: [
      { label: "PACK DE 10 ACCOUNTS (1-5 Skins)", price: 3.50 },
      { label: "PACK DE 5 ACCOUNTS (1-20 Skins)", price: 3.00 }
    ],
    category: "Gaming & Comptes",
    image: "https://images.unsplash.com/photo-1589241062272-c0a000072dfa?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "fortnite-skins-fa",
    name: "ACC0UNT FORTN1TE SKINS LIFETIME AND FULL ACCESS !!",
    description: "Compte Fortnite à vie avec accès complet à l'adresse mail d'origine (FA).",
    price: 4.0,
    hasOptions: true,
    options: [
      { label: "10-20 SKINS FA", price: 4.0 },
      { label: "20-40 SKINS FA", price: 6.0 },
      { label: "40-50 SKINS FA", price: 7.0 }
    ],
    category: "Gaming & Comptes",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "fortnite-vbucks",
    name: "ACC0UNT FORTN1TE WITH VBUCKS",
    description: "Compte Fortnite pré-chargé avec des V-Bucks.",
    price: 4.0,
    hasOptions: false,
    category: "Gaming & Comptes",
    image: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "spotify-premium",
    name: "ACC0UNT SP0TIFY PR3MIUM",
    description: "Compte Spotify Premium avec accès permanent à vie (Lifetime).",
    price: 4.0,
    hasOptions: false,
    category: "Streaming & Abonnements",
    badge: "LIFETIME",
    image: "https://images.unsplash.com/photo-1614680376593-902f74fa0d41?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "deezer",
    name: "ACC0UNT DEEZER",
    description: "Entièrement vérifié et opérationnel ! Email + Mot de passe fournis pour l'accès.",
    price: 1.5,
    hasOptions: false,
    category: "Streaming & Abonnements",
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "snapchat-plus",
    name: "SN@PCHAT+",
    description: "Abonnement Snapchat+ entièrement vérifié et opérationnel.",
    price: 4.3,
    hasOptions: true,
    options: [
      { label: "3 MOIS", price: 4.3 },
      { label: "6 MOIS", price: 7.5 },
      { label: "1 AN", price: 13.5 }
    ],
    category: "Discord & Nitro",
    image: "https://images.unsplash.com/photo-1611162616305-c6a135c33a4a?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "hotmail",
    name: "ACC0UNT H0TMA1L",
    description: "Compte de messagerie Hotmail entièrement vérifié, opérationnel et sécurisé (Email + Mot de passe).",
    price: 0.75,
    hasOptions: false,
    category: "Autre",
    image: "https://images.unsplash.com/photo-1557200134-90327ee9fafa?auto=format&fit=crop&w=600&q=80"
  }
];

let orders: Order[] = [];
let products: Product[] = [];

// Load existing orders
try {
  if (fs.existsSync(ORDERS_FILE)) {
    const fileData = fs.readFileSync(ORDERS_FILE, "utf-8");
    orders = JSON.parse(fileData);
    console.log(`Loaded ${orders.length} orders from ${ORDERS_FILE}`);
  } else {
    orders = [
      {
        id: "TX-A1B2",
        discordUsername: "Lucas#1234",
        items: [
          {
            name: "ACC0UNT N0RD VPN FULL ACCESS",
            unitPrice: 6.5,
            quantity: 1,
            total: 6.5
          },
          {
            name: "ACC0UNT NETFL1X",
            unitPrice: 2.0,
            quantity: 2,
            total: 4.0
          }
        ],
        totalPrice: 10.5,
        status: "Livré",
        createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
        notes: "Merci de me livrer rapidement !"
      }
    ];
    fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2), "utf-8");
  }
} catch (err) {
  console.error("Error reading or writing orders file:", err);
}

// Load existing products
try {
  if (fs.existsSync(PRODUCTS_FILE)) {
    const prodData = fs.readFileSync(PRODUCTS_FILE, "utf-8");
    products = JSON.parse(prodData);
    
    // Auto-migrate missing images from DEFAULT_PRODUCTS
    let updated = false;
    products = products.map(p => {
      const def = DEFAULT_PRODUCTS.find(d => d.id === p.id);
      if (def && !p.image) {
        p.image = def.image;
        updated = true;
      }
      return p;
    });
    
    if (updated) {
      fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2), "utf-8");
      console.log("Migrated products.json to include premium product images.");
    }
    
    console.log(`Loaded ${products.length} products from ${PRODUCTS_FILE}`);
  } else {
    products = DEFAULT_PRODUCTS;
    fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2), "utf-8");
    console.log(`Seeded default products at ${PRODUCTS_FILE}`);
  }
} catch (err) {
  console.error("Error reading or writing products file:", err);
  products = DEFAULT_PRODUCTS;
}

// Persist orders to disk
function saveOrders() {
  try {
    fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2), "utf-8");
  } catch (err) {
    console.error("Failed to save orders file:", err);
  }
}

// Persist products to disk
function saveProducts() {
  try {
    fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2), "utf-8");
  } catch (err) {
    console.error("Failed to save products file:", err);
  }
}

const getAdminPassword = () => process.env.ADMIN_PASSWORD || "admin123";

// --- API ROUTES ---

// Get active products
app.get("/api/products", (req, res) => {
  res.json(products);
});

// Update single product's price or option prices (Admin only)
app.patch("/api/admin/products/:id", (req, res) => {
  const password = req.headers["x-admin-password"] || req.query.password;
  const productId = req.params.id;
  const { price, options } = req.body;

  if (password !== getAdminPassword()) {
    return res.status(401).json({ error: "Mot de passe administrateur incorrect" });
  }

  const prodIndex = products.findIndex((p) => p.id === productId);
  if (prodIndex === -1) {
    return res.status(404).json({ error: "Produit introuvable" });
  }

  if (price !== undefined) {
    products[prodIndex].price = parseFloat(price);
  }

  if (options !== undefined && Array.isArray(options)) {
    products[prodIndex].options = options.map((opt: any) => ({
      label: opt.label,
      price: parseFloat(opt.price),
      description: opt.description
    }));
  }

  saveProducts();
  res.json(products[prodIndex]);
});

// Create an Order
app.post("/api/orders", (req, res) => {
  const { discordUsername, items, totalPrice, notes } = req.body;

  if (!discordUsername || !items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "Champs requis manquants ou invalides" });
  }

  let newId = generateOrderCode();
  while (orders.some((o) => o.id === newId)) {
    newId = generateOrderCode();
  }

  const newOrder: Order = {
    id: newId,
    discordUsername,
    items,
    totalPrice: parseFloat(totalPrice) || 0,
    status: "En attente",
    createdAt: new Date().toISOString(),
    notes: notes || ""
  };

  orders.unshift(newOrder);
  saveOrders();

  res.status(201).json(newOrder);
});

// Lookup a single order by code
app.get("/api/orders/:id", (req, res) => {
  const orderId = req.params.id.toUpperCase();
  const order = orders.find((o) => o.id === orderId);

  if (!order) {
    return res.status(404).json({ error: "Commande introuvable" });
  }

  res.json(order);
});

// Get all orders (Admin)
app.get("/api/admin/orders", (req, res) => {
  const password = req.headers["x-admin-password"] || req.query.password;

  if (password !== getAdminPassword()) {
    return res.status(401).json({ error: "Mot de passe administrateur incorrect" });
  }

  res.json(orders);
});

// Update order status (Admin)
app.patch("/api/admin/orders/:id", (req, res) => {
  const password = req.headers["x-admin-password"] || req.query.password;
  const orderId = req.params.id.toUpperCase();
  const { status } = req.body;

  if (password !== getAdminPassword()) {
    return res.status(401).json({ error: "Mot de passe administrateur incorrect" });
  }

  if (!["En attente", "Livré", "Annulé"].includes(status)) {
    return res.status(400).json({ error: "Statut invalide" });
  }

  const orderIndex = orders.findIndex((o) => o.id === orderId);
  if (orderIndex === -1) {
    return res.status(404).json({ error: "Commande introuvable" });
  }

  orders[orderIndex].status = status;
  saveOrders();

  res.json(orders[orderIndex]);
});

// Delete an order (Admin)
app.delete("/api/admin/orders/:id", (req, res) => {
  const password = req.headers["x-admin-password"] || req.query.password;
  const orderId = req.params.id.toUpperCase();

  if (password !== getAdminPassword()) {
    return res.status(401).json({ error: "Mot de passe administrateur incorrect" });
  }

  const orderIndex = orders.findIndex((o) => o.id === orderId);
  if (orderIndex === -1) {
    return res.status(404).json({ error: "Commande introuvable" });
  }

  orders.splice(orderIndex, 1);
  saveOrders();

  res.json({ success: true, message: "Commande supprimée" });
});

// Test/Verify admin password
app.post("/api/admin/verify", (req, res) => {
  const { password } = req.body;
  if (password === getAdminPassword()) {
    return res.json({ valid: true });
  }
  res.status(401).json({ valid: false, error: "Mot de passe incorrect" });
});

// --- VITE MIDDLEWARE SETUP ---
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware mounted.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static production build from dist.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
