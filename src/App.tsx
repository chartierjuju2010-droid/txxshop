import React, { useState, useEffect } from "react";
import { 
  ShoppingBag, 
  Search, 
  Lock, 
  Trash2, 
  Plus, 
  Minus, 
  X, 
  ExternalLink, 
  Copy, 
  Check, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  ChevronRight, 
  Sliders, 
  Tag, 
  Sparkles,
  Info
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { PRODUCTS } from "./data";
import { Product, ProductOption, CartItem, Order, OrderItem } from "./types";

// Dedicated Premium Editor Row for Product Prices and Options
interface ProductPriceEditorRowProps {
  key?: string | number;
  product: Product;
  isSaving: boolean;
  onSave: (productId: string, basePrice: number, updatedOptions?: ProductOption[]) => Promise<void>;
}

function ProductPriceEditorRow({ product, onSave, isSaving }: ProductPriceEditorRowProps) {
  const [basePrice, setBasePrice] = useState<number>(product.price);
  const [options, setOptions] = useState<ProductOption[]>(product.options || []);

  useEffect(() => {
    setBasePrice(product.price);
    setOptions(product.options || []);
  }, [product]);

  const handleOptionPriceChange = (index: number, val: string) => {
    const updated = [...options];
    updated[index] = { ...updated[index], price: parseFloat(val) || 0 };
    setOptions(updated);
  };

  return (
    <div className="border border-neutral-900 bg-neutral-950/40 p-5 rounded-xl space-y-4 hover:border-neutral-800 transition-all">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-neutral-900">
        <div>
          <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block">{product.category}</span>
          <h4 className="text-sm font-black text-white">{product.name}</h4>
        </div>
        <span className="text-[10px] self-start bg-neutral-900 border border-neutral-800 text-neutral-400 font-mono px-2.5 py-1 rounded">
          REF: {product.id}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
        {/* Base Price Column */}
        <div className="space-y-1.5">
          <label className="text-[10px] text-neutral-400 uppercase font-mono block font-bold">
            Tarif de base (€)
          </label>
          <div className="relative flex items-center">
            <input
              type="number"
              step="0.05"
              min="0"
              value={basePrice}
              onChange={(e) => setBasePrice(parseFloat(e.target.value) || 0)}
              className="w-full bg-neutral-900/60 border border-neutral-800 rounded-lg pl-3 pr-8 py-2 text-xs font-mono text-white focus:outline-none focus:border-white transition-all font-bold"
            />
            <span className="absolute right-3 text-xs text-neutral-500 font-mono">€</span>
          </div>
          {product.hasOptions && (
            <span className="text-[9px] text-neutral-500 block leading-relaxed">
              * Ce produit comporte des options. Ce tarif sert d'indicateur "À partir de".
            </span>
          )}
        </div>

        {/* Options Editor Column if applicable */}
        {product.hasOptions && options.length > 0 ? (
          <div className="md:col-span-2 space-y-2">
            <span className="text-[10px] text-neutral-400 uppercase font-mono block font-bold">Tarifs des Options</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {options.map((opt, idx) => (
                <div key={idx} className="flex items-center gap-2 bg-neutral-900/40 border border-neutral-900 px-3 py-1.5 rounded-lg">
                  <span className="text-[10px] text-neutral-300 font-semibold font-mono flex-1 truncate" title={opt.label}>
                    {opt.label}
                  </span>
                  <div className="relative flex items-center max-w-[90px]">
                    <input
                      type="number"
                      step="0.05"
                      min="0"
                      value={opt.price}
                      onChange={(e) => handleOptionPriceChange(idx, e.target.value)}
                      className="w-full bg-black border border-neutral-800 rounded px-2 py-1 text-right text-xs font-mono text-white focus:outline-none focus:border-white transition-all font-bold"
                    />
                    <span className="absolute right-1 text-[10px] text-neutral-500 font-mono">€</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="md:col-span-2 flex items-center justify-center p-4 border border-dashed border-neutral-900 rounded-lg bg-neutral-950/20">
            <span className="text-[10px] text-neutral-500 font-mono">Pas d'options configurées pour cet article.</span>
          </div>
        )}
      </div>

      <div className="flex justify-end pt-2">
        <button
          onClick={() => onSave(product.id, basePrice, product.hasOptions ? options : undefined)}
          disabled={isSaving}
          className="bg-white hover:bg-neutral-200 text-black text-xs font-extrabold px-4 py-2 rounded-lg transition-all flex items-center gap-1.5"
        >
          {isSaving ? (
            <>
              <div className="w-3 h-3 border-2 border-black border-t-transparent rounded-full animate-spin" />
              <span>Sauvegarde...</span>
            </>
          ) : (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Enregistrer le tarif</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

// Interactive stage rendering a vector logo of the concerned app in shiny black and white
function ProductLogoStage({ product }: { product: Product }) {
  const renderLogo = () => {
    switch (product.id) {
      case "nord-vpn":
        return (
          <svg className="w-14 h-14 text-white filter drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 3L2 21h20L12 3z" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12 7l6 11H6l12-11z" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="12" cy="14" r="2.5" fill="currentColor" />
          </svg>
        );
      case "infra-vpn":
        return (
          <svg className="w-14 h-14 text-white filter drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="3" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            <circle cx="12" cy="16" r="1.5" fill="currentColor" />
          </svg>
        );
      case "tunnelbear":
        return (
          <svg className="w-14 h-14 text-white filter drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="8" />
            <path d="M9 10.5c.5-.5 1.5-.5 2 0m2 0c.5-.5 1.5-.5 2 0" strokeLinecap="round" />
            <path d="M11 14.5h2l-1 1.5-1-1.5z" fill="currentColor" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M6.5 8a2 2 0 1 1 2.5-1.5" strokeLinecap="round" />
            <path d="M17.5 8a2 2 0 1 0-2.5-1.5" strokeLinecap="round" />
          </svg>
        );
      case "crunchyroll":
        return (
          <svg className="w-14 h-14 text-white filter drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 6a6 6 0 0 0-6 6c0 1.5.55 2.87 1.47 3.93A5.485 5.485 0 0 1 12 11c1.5 0 2.87.55 3.93 1.47A5.967 5.967 0 0 0 12 6z" fill="currentColor" />
            <circle cx="14" cy="12" r="2.5" fill="currentColor" />
          </svg>
        );
      case "youtube":
        return (
          <svg className="w-14 h-14 text-white filter drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.516 0-9.387.507a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.507 9.387.507 9.387.507s7.517 0 9.387-.507a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
          </svg>
        );
      case "netflix":
        return (
          <svg className="w-11 h-14 text-white filter drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M4 2v20h4V9.5l8 12.5h4V2h-4v12.5L8 2H4z" />
          </svg>
        );
      case "paramount":
        return (
          <svg className="w-14 h-14 text-white filter drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 4l8 14H4l8-14z" />
            <path d="M12 8l5 8H7l5-8z" />
            <circle cx="12" cy="13" r="5" strokeDasharray="2 2" />
          </svg>
        );
      case "nba-site":
        return (
          <svg className="w-14 h-14 text-white filter drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10" />
            <path d="M6.2 6.2c3 3 3 8.6 0 11.6m11.6-11.6c-3 3-3 8.6 0 11.6M2 12h20M12 2v20" />
          </svg>
        );
      case "adn":
        return (
          <svg className="w-14 h-14 text-white filter drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="12,2 22,8.5 22,15.5 12,22 2,15.5 2,8.5" />
            <path d="M12 6l5 9H7z" fill="currentColor" />
          </svg>
        );
      case "supercell":
        return (
          <svg className="w-14 h-14 text-white filter drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="4" y="4" width="16" height="16" rx="3" />
            <path d="M7 14V8l2.5 2.5L12 8l2.5 2.5L17 8v6H7z" fill="currentColor" />
          </svg>
        );
      case "xbox-gamepass":
        return (
          <svg className="w-14 h-14 text-white filter drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10" />
            <path d="M4 12c2.5-3.5 6-4.5 8-4.5s5.5 1 8 4.5M4 12c2.5 3.5 6 4.5 8 4.5s5.5-1 8-4.5" />
          </svg>
        );
      case "steam":
        return (
          <svg className="w-14 h-14 text-white filter drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 .002A12 12 0 0 0 .193 10.37l5.378 2.223a3.52 3.52 0 0 1 .432-.613l2.843-4.108a3.52 3.52 0 0 1 3.553-1.42l2.361-3.398a3.523 3.523 0 1 1 .65.454L13.11 6.843c-.022.682-.243 1.341-.652 1.895l-2.846 4.1a3.521 3.521 0 0 1-3.55 1.417L.684 12.032A12 12 0 1 0 12 .002zm2.378 17.514a1.864 1.864 0 1 1-2.636-2.636 1.864 1.864 0 0 1 2.636 2.636z" />
          </svg>
        );
      case "nitro-boost-deco":
      case "discord-server-boost":
        return (
          <svg className="w-14 h-14 text-white filter drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.873-.894.077.077 0 0 1-.008-.128c.126-.093.252-.19.372-.287a.075.075 0 0 1 .077-.011c3.92 1.793 8.18 1.793 12.061 0a.073.073 0 0 1 .078.009c.12.099.246.195.373.289a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.156-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.156 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.156-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.156 2.418z" />
          </svg>
        );
      case "valorant-skins":
        return (
          <svg className="w-14 h-14 text-white filter drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.657 3h-4.95L8 14.343 3.293 3h-4.95l8 18 11.314-18z" />
          </svg>
        );
      case "fortnite-skins-no-fa":
      case "fortnite-skins-fa":
      case "fortnite-vbucks":
        return (
          <svg className="w-12 h-14 text-white filter drop-shadow-[0_0_15px_rgba(255,255,255,0.55)]" viewBox="0 0 100 100" fill="currentColor">
            <path d="M22 10h56v20H44v13h32v21H44v26H22z" />
          </svg>
        );
      case "spotify-premium":
        return (
          <svg className="w-14 h-14 text-white filter drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.586 14.424c-.18.295-.565.387-.86.207-2.377-1.454-5.37-1.783-8.894-.982-.336.075-.668-.135-.744-.47-.077-.336.135-.668.47-.743 3.856-.88 7.15-.51 9.822 1.127.296.18.388.564.206.86zm1.224-2.723c-.226.367-.707.487-1.074.26-2.72-1.672-6.87-2.157-10.077-1.182-.413.125-.848-.107-.973-.52-.125-.413.108-.847.52-.972 3.67-1.114 8.24-.573 11.344 1.338.367.226.488.707.26 1.076zm.105-2.81c-3.263-1.938-8.648-2.115-11.75-1.173-.5.152-1.025-.133-1.177-.633-.152-.5.133-1.025.633-1.177 3.585-1.088 9.516-.885 13.275 1.347.45.267.6.845.333 1.295-.267.45-.845.6-1.295.333z" />
          </svg>
        );
      case "deezer":
        return (
          <svg className="w-14 h-14 text-white filter drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]" viewBox="0 0 24 24" fill="currentColor">
            <rect x="2" y="16" width="3" height="3" />
            <rect x="7" y="14" width="3" height="5" />
            <rect x="12" y="11" width="3" height="8" />
            <rect x="17" y="8" width="3" height="11" />
            <rect x="22" y="5" width="3" height="14" />
          </svg>
        );
      case "snapchat-plus":
        return (
          <svg className="w-14 h-14 text-white filter drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3c-4.418 0-8 3.134-8 7 0 1.29.41 2.49 1.11 3.5-.7.4-1.11.9-1.11 1.5 0 1.657 3.582 3 8 3s8-1.343 8-3c0-.6-.41-1.1-1.11-1.5.7-1.01 1.11-2.21 1.11-3.5 0-3.866-3.582-7-8-7z" />
            <path d="M9 12.5c1 .5 2 .5 3 0" />
          </svg>
        );
      case "hotmail":
        return (
          <svg className="w-14 h-14 text-white filter drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="4" width="20" height="16" rx="3" />
            <path d="M22 7l-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
        );
      default:
        return (
          <svg className="w-14 h-14 text-white filter drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8v8M8 12h8" />
          </svg>
        );
    }
  };

  return (
    <div className="relative h-44 w-full overflow-hidden rounded-xl mb-4 bg-neutral-950 border border-neutral-900 group-hover:border-neutral-500/30 transition-all duration-300 flex items-center justify-center">
      {/* Dynamic Animated Atmospheric Liquid / Smoke background blobs */}
      <div className="absolute inset-0 overflow-hidden opacity-30 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none">
        <div className="absolute -top-12 -left-12 w-32 h-32 rounded-full bg-gradient-to-br from-neutral-800 to-transparent blur-2xl animate-pulse" />
        <div className="absolute -bottom-12 -right-12 w-32 h-32 rounded-full bg-gradient-to-tl from-neutral-800 to-transparent blur-2xl animate-pulse delay-75" />
        
        {/* Subtle geometric grid backdrop */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#161616_1px,transparent_1px),linear-gradient(to_bottom,#161616_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40" />
      </div>

      {/* Radiant Glow Behind the Logo */}
      <div className="absolute w-24 h-24 rounded-full bg-white/[0.04] blur-xl group-hover:bg-white/[0.08] transition-all duration-500" />

      {/* Main vector logo */}
      <div className="relative z-10 transform group-hover:scale-110 transition-all duration-500 ease-out flex items-center justify-center">
        {renderLogo()}
      </div>

      {/* Ambient gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/40 via-transparent to-transparent pointer-events-none" />

      {/* Diagonal Metallic Sheen sweeping across on hover */}
      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />

      {/* Badge indicator */}
      {product.badge && (
        <span className="absolute top-3 right-3 bg-neutral-950/90 backdrop-blur-md border border-neutral-800 text-[9px] font-mono tracking-wider font-extrabold uppercase px-2 py-0.5 rounded text-neutral-300">
          {product.badge}
        </span>
      )}
    </div>
  );
}

export default function App() {
  // Navigation / Tab state
  const [activeTab, setActiveTab] = useState<"boutique" | "suivi" | "admin">("boutique");

  // Catalog / Filter state
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState<string>("Tous");
  const categories = ["Tous", "VPN", "Streaming & Abonnements", "Discord & Nitro", "Gaming & Comptes", "Autre"];

  // Selected product for detailed modal
  const [activeModalProduct, setActiveModalProduct] = useState<Product | null>(null);
  const [modalOption, setModalOption] = useState<ProductOption | undefined>(undefined);
  const [modalQuantity, setModalQuantity] = useState<number>(1);

  // Cart state
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [discordUsername, setDiscordUsername] = useState("");
  const [orderNotes, setOrderNotes] = useState("");
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

  // Search state (Public lookup)
  const [searchQuery, setSearchQuery] = useState("");
  const [searchedOrder, setSearchedOrder] = useState<Order | null>(null);
  const [searchError, setSearchError] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);

  // Admin state
  const [adminPassword, setAdminPassword] = useState("");
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminOrders, setAdminOrders] = useState<Order[]>([]);
  const [adminLoading, setAdminLoading] = useState(false);
  const [adminError, setAdminError] = useState("");
  const [adminSuccessMsg, setAdminSuccessMsg] = useState("");
  const [adminSubTab, setAdminSubTab] = useState<"orders" | "prices">("orders");
  const [savingProductId, setSavingProductId] = useState<string | null>(null);

  // Feedback states
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Load products from backend dynamically on mount
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/products");
      if (res.ok) {
        const data = await res.json();
        setProducts(data);
      }
    } catch (err) {
      console.error("Failed to load products from server, using local fallback.", err);
    }
  };

  // Filter products by category
  const filteredProducts = selectedCategory === "Tous"
    ? products
    : products.filter(p => p.category === selectedCategory);

  // Handle modal open
  const openProductModal = (product: Product) => {
    setActiveModalProduct(product);
    setModalOption(product.hasOptions && product.options ? product.options[0] : undefined);
    setModalQuantity(1);
  };

  // Add to cart from modal
  const handleAddToCart = () => {
    if (!activeModalProduct) return;

    const price = modalOption ? modalOption.price : activeModalProduct.price;
    const existingIndex = cart.findIndex(item => 
      item.product.id === activeModalProduct.id && 
      (!modalOption || item.selectedOption?.label === modalOption.label)
    );

    if (existingIndex > -1) {
      const updatedCart = [...cart];
      updatedCart[existingIndex].quantity += modalQuantity;
      updatedCart[existingIndex].totalPrice = updatedCart[existingIndex].quantity * price;
      setCart(updatedCart);
    } else {
      const newItem: CartItem = {
        product: activeModalProduct,
        selectedOption: modalOption,
        quantity: modalQuantity,
        totalPrice: modalQuantity * price
      };
      setCart([...cart, newItem]);
    }

    setActiveModalProduct(null);
    setIsCartOpen(true);
  };

  // Modify cart item quantity
  const updateCartQuantity = (index: number, change: number) => {
    const updatedCart = [...cart];
    const item = updatedCart[index];
    const newQty = item.quantity + change;

    if (newQty <= 0) {
      updatedCart.splice(index, 1);
    } else {
      const price = item.selectedOption ? item.selectedOption.price : item.product.price;
      item.quantity = newQty;
      item.totalPrice = newQty * price;
    }
    setCart(updatedCart);
  };

  // Calculate cart total
  const cartTotal = cart.reduce((acc, item) => acc + item.totalPrice, 0);

  // Handle order checkout submission
  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!discordUsername.trim()) return;
    if (cart.length === 0) return;

    setCheckoutLoading(true);

    const itemsPayload = cart.map(item => ({
      name: item.product.name,
      selectedOption: item.selectedOption ? item.selectedOption.label : undefined,
      unitPrice: item.selectedOption ? item.selectedOption.price : item.product.price,
      quantity: item.quantity,
      total: item.totalPrice
    }));

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          discordUsername,
          items: itemsPayload,
          totalPrice: cartTotal,
          notes: orderNotes
        })
      });

      if (!res.ok) throw new Error("Erreur de création de commande");

      const data = await res.json();
      setCreatedOrder(data);
      setCart([]); // clear cart
      setDiscordUsername("");
      setOrderNotes("");
    } catch (err) {
      console.error(err);
      alert("Une erreur est survenue lors de la validation. Veuillez réessayer.");
    } finally {
      setCheckoutLoading(false);
    }
  };

  // Look up an order publicly
  const handleOrderLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setSearchLoading(true);
    setSearchError("");
    setSearchedOrder(null);

    try {
      const res = await fetch(`/api/orders/${searchQuery.trim()}`);
      if (!res.ok) {
        throw new Error("Commande introuvable. Vérifiez l'orthographe (ex: TX-A1B2).");
      }
      const data = await res.json();
      setSearchedOrder(data);
    } catch (err: any) {
      setSearchError(err.message || "Une erreur s'est produite.");
    } finally {
      setSearchLoading(false);
    }
  };

  // Login as admin
  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminError("");
    setAdminLoading(true);

    try {
      const res = await fetch("/api/admin/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: adminPassword })
      });

      if (res.ok) {
        setIsAdminAuthenticated(true);
        fetchAdminOrders();
      } else {
        throw new Error("Mot de passe incorrect.");
      }
    } catch (err: any) {
      setAdminError(err.message || "Erreur de connexion.");
    } finally {
      setAdminLoading(false);
    }
  };

  // Fetch all orders for admin dashboard
  const fetchAdminOrders = async () => {
    setAdminLoading(true);
    try {
      const res = await fetch("/api/admin/orders", {
        headers: { "x-admin-password": adminPassword }
      });
      if (res.ok) {
        const data = await res.json();
        setAdminOrders(data);
      } else {
        throw new Error("Impossible de récupérer les commandes.");
      }
    } catch (err: any) {
      setAdminError(err.message);
    } finally {
      setAdminLoading(false);
    }
  };

  // Save product price and options to backend (Admin)
  const handleSaveProductPrice = async (productId: string, basePrice: number, updatedOptions?: ProductOption[]) => {
    setSavingProductId(productId);
    try {
      const res = await fetch(`/api/admin/products/${productId}`, {
        method: "PATCH",
        headers: { 
          "Content-Type": "application/json",
          "x-admin-password": adminPassword
        },
        body: JSON.stringify({
          price: basePrice,
          options: updatedOptions
        })
      });

      if (res.ok) {
        const updatedProduct = await res.json();
        setProducts(prev => prev.map(p => p.id === productId ? updatedProduct : p));
        setAdminSuccessMsg(`Les tarifs du produit "${updatedProduct.name}" ont été mis à jour.`);
        setTimeout(() => setAdminSuccessMsg(""), 4000);
      } else {
        const errData = await res.json();
        alert(`Erreur: ${errData.error || "Impossible de sauvegarder"}`);
      }
    } catch (err) {
      console.error(err);
      alert("Une erreur de communication est survenue lors de l'enregistrement.");
    } finally {
      setSavingProductId(null);
    }
  };

  // Update order status (Admin)
  const handleUpdateStatus = async (orderId: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: "PATCH",
        headers: { 
          "Content-Type": "application/json",
          "x-admin-password": adminPassword
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (res.ok) {
        setAdminOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus as any } : o));
        setAdminSuccessMsg(`Commande ${orderId} mise à jour en "${newStatus}".`);
        setTimeout(() => setAdminSuccessMsg(""), 3000);
      } else {
        alert("Erreur lors de la mise à jour du statut");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Delete order (Admin)
  const handleDeleteOrder = async (orderId: string) => {
    if (!confirm(`Voulez-vous vraiment supprimer la commande ${orderId} ?`)) return;

    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: "DELETE",
        headers: { "x-admin-password": adminPassword }
      });

      if (res.ok) {
        setAdminOrders(prev => prev.filter(o => o.id !== orderId));
        setAdminSuccessMsg(`Commande ${orderId} supprimée.`);
        setTimeout(() => setAdminSuccessMsg(""), 3000);
      } else {
        alert("Erreur lors de la suppression.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Copy code helper
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(text);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Load admin orders on Mount if authenticated
  useEffect(() => {
    if (isAdminAuthenticated) {
      fetchAdminOrders();
    }
  }, [isAdminAuthenticated]);

  return (
    <div className="min-h-screen bg-black text-white font-sans antialiased selection:bg-white selection:text-black">
      
      {/* Background visual style (grid pattern) */}
      <div className="absolute inset-0 bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:16px_16px] opacity-20 pointer-events-none" />

      {/* --- HEADER --- */}
      <header className="relative border-b border-neutral-900 bg-black/80 backdrop-blur sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* ULTRA PREMIUM TOP-LEFT LOGO (WHITE STYLE) */}
          <div 
            onClick={() => { setActiveTab("boutique"); setCreatedOrder(null); }}
            className="flex items-center gap-4 cursor-pointer group"
          >
            <div className="relative w-11 h-11 bg-white flex items-center justify-center rounded-xl transition-all duration-300 group-hover:bg-neutral-100 group-hover:scale-[1.03] shadow-[0_0_20px_rgba(255,255,255,0.08)]">
              <span className="text-black font-sans font-black tracking-tight text-xl">T<span className="text-neutral-700">X</span></span>
              {/* Subtle elegant pulsing glowing beacon */}
              <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white border border-black"></span>
              </span>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <h1 className="text-lg font-black tracking-[0.25em] text-white uppercase font-sans leading-none">
                  TX <span className="font-light text-neutral-400">SHOP</span>
                </h1>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex items-center bg-neutral-900/80 border border-neutral-800 rounded-lg p-1 text-sm font-mono">
            <button
              onClick={() => { setActiveTab("boutique"); setCreatedOrder(null); }}
              className={`px-4 py-1.5 rounded-md transition-all duration-200 ${
                activeTab === "boutique" 
                  ? "bg-white text-black font-semibold shadow-sm" 
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              Catalogue
            </button>
            <button
              onClick={() => { setActiveTab("suivi"); }}
              className={`px-4 py-1.5 rounded-md transition-all duration-200 ${
                activeTab === "suivi" 
                  ? "bg-white text-black font-semibold shadow-sm" 
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              Suivi Commande
            </button>
          </nav>

          {/* Outer Links / Actions */}
          <div className="flex items-center gap-3">
            <a 
              href="https://discord.gg/txshop"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-neutral-900 border border-neutral-800 text-xs font-mono text-neutral-300 hover:text-white hover:border-white transition-all"
            >
              <span>Discord Server</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            {/* Shopping Cart Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-full border border-neutral-800 bg-neutral-950 text-neutral-300 hover:text-white hover:border-white transition-all flex items-center justify-center"
              aria-label="Panier"
            >
              <ShoppingBag className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-white text-black text-xs font-black w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* --- MAIN MAIN --- */}
      <main className="max-w-6xl mx-auto px-4 py-8 relative">

        {/* --- Tab 1: CATALOGUE (Boutique) --- */}
        {activeTab === "boutique" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Banner Informatique */}
            <div className="relative border border-neutral-800 bg-neutral-950/60 rounded-2xl p-6 sm:p-8 mb-8 overflow-hidden flex flex-col md:flex-row items-center gap-6">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />
              
              <div className="flex-1 space-y-3 text-center md:text-left">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs text-neutral-400 font-mono">
                  <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
                  <span>Boutique Vitrine Interactive</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                  Bienvenue sur <span className="underline decoration-neutral-600 decoration-wavy">TX shop</span>
                </h2>
              </div>

              <div className="flex flex-col gap-2.5 min-w-[200px] w-full md:w-auto font-mono">
                <a
                  href="https://discord.gg/txshop"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-white text-black hover:bg-neutral-200 text-center py-3 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-lg"
                >
                  Ouvrir un Ticket
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex overflow-x-auto pb-4 mb-8 gap-2 scrollbar-none font-mono">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-xs border whitespace-nowrap transition-all duration-200 ${
                    selectedCategory === cat
                      ? "bg-white text-black border-white font-bold"
                      : "bg-neutral-950 text-neutral-400 border-neutral-800 hover:border-neutral-700 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => {
                const displayPrice = product.hasOptions && product.options 
                  ? `${Math.min(...product.options.map(o => o.price)).toFixed(2)}€`
                  : `${product.price.toFixed(2)}€`;

                return (
                  <div
                    key={product.id}
                    id={`product-${product.id}`}
                    className="group border border-neutral-900 bg-neutral-950/40 hover:border-neutral-600 rounded-xl p-5 flex flex-col justify-between transition-all duration-300 relative overflow-hidden shadow-md"
                  >
                    {/* Shiny Black and White Brand Logo Stage */}
                    <ProductLogoStage product={product} />

                    <div className="space-y-2.5 flex-1">
                      <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block">
                        {product.category}
                      </span>
                      <h3 className="text-base font-black tracking-tight group-hover:text-neutral-200 transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-xs text-neutral-400 line-clamp-3 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-neutral-900 flex items-center justify-between gap-4">
                      <div className="font-mono">
                        <span className="text-[10px] text-neutral-500 block">À partir de</span>
                        <span className="text-lg font-black text-white">{displayPrice}</span>
                      </div>

                      <button
                        onClick={() => openProductModal(product)}
                        className="bg-white text-black hover:bg-neutral-200 px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5"
                      >
                        <span>Configurer</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-16 border border-neutral-900 rounded-xl bg-neutral-950/20">
                <Tag className="w-8 h-8 mx-auto text-neutral-600 mb-2" />
                <p className="text-sm text-neutral-500 font-mono">Aucun produit dans cette catégorie pour le moment.</p>
              </div>
            )}
          </motion.div>
        )}

        {/* --- Tab 2: SUIVI COMMANDE --- */}
        {activeTab === "suivi" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-xl mx-auto space-y-8"
          >
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-black font-mono tracking-widest uppercase">Suivi de commande</h2>
              <p className="text-xs text-neutral-400 max-w-sm mx-auto">
                Entrez votre numéro de commande pour vérifier l'état de livraison de vos accès ou abonnements.
              </p>
            </div>

            {/* Search Input Box */}
            <form onSubmit={handleOrderLookup} className="flex gap-2 font-mono">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                <input
                  type="text"
                  placeholder="EX: TX-A1B2"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-lg py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-white transition-all uppercase placeholder-neutral-600 font-bold"
                />
              </div>
              <button
                type="submit"
                disabled={searchLoading}
                className="bg-white text-black hover:bg-neutral-200 px-6 py-3 rounded-lg text-sm font-bold transition-all flex items-center justify-center min-w-[100px]"
              >
                {searchLoading ? "Recherche..." : "Vérifier"}
              </button>
            </form>

            {/* Error view */}
            {searchError && (
              <div className="border border-red-900/30 bg-red-950/20 rounded-xl p-4 flex gap-3 text-red-400 text-sm">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <p className="font-mono text-xs">{searchError}</p>
              </div>
            )}

            {/* Searched Order Details */}
            {searchedOrder && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="border border-neutral-800 bg-neutral-950 rounded-2xl p-6 space-y-6"
              >
                {/* Header info */}
                <div className="flex items-start justify-between pb-4 border-b border-neutral-900 gap-4">
                  <div className="space-y-1 font-mono">
                    <span className="text-[10px] text-neutral-500 uppercase tracking-wider block">ID Commande</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-black">{searchedOrder.id}</span>
                      <button 
                        onClick={() => copyToClipboard(searchedOrder.id)}
                        className="p-1 rounded bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 transition-all"
                        type="button"
                        title="Copier"
                      >
                        {copiedId === searchedOrder.id ? (
                          <Check className="w-3 h-3 text-green-400" />
                        ) : (
                          <Copy className="w-3 h-3 text-neutral-400" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Status Indicator pill */}
                  <div>
                    <span className="text-[10px] text-neutral-500 font-mono block text-right mb-1">Statut</span>
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold font-mono border ${
                      searchedOrder.status === "Livré"
                        ? "bg-green-950/30 text-green-400 border-green-900/50"
                        : searchedOrder.status === "Annulé"
                        ? "bg-red-950/30 text-red-400 border-red-900/50"
                        : "bg-yellow-950/30 text-yellow-500 border-yellow-900/50"
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        searchedOrder.status === "Livré" ? "bg-green-400" : searchedOrder.status === "Annulé" ? "bg-red-400" : "bg-yellow-500 animate-pulse"
                      }`} />
                      {searchedOrder.status}
                    </span>
                  </div>
                </div>

                {/* Discord owner */}
                <div className="grid grid-cols-2 gap-4 text-xs font-mono border-b border-neutral-900 pb-4">
                  <div>
                    <span className="text-neutral-500 block">Acheteur</span>
                    <span className="font-semibold text-white break-all">{searchedOrder.discordUsername}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 block">Créée le</span>
                    <span className="font-semibold text-neutral-300">
                      {new Date(searchedOrder.createdAt).toLocaleDateString("fr-FR", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit"
                      })}
                    </span>
                  </div>
                </div>

                {/* Items list */}
                <div className="space-y-3">
                  <span className="text-[10px] text-neutral-500 font-mono uppercase tracking-wider block">Détails des articles</span>
                  <div className="space-y-2">
                    {searchedOrder.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center text-sm p-3 rounded-lg bg-neutral-900/40 border border-neutral-900">
                        <div className="space-y-1">
                          <p className="font-black text-white">{item.name}</p>
                          {item.selectedOption && (
                            <span className="inline-block bg-neutral-800 border border-neutral-700 text-[10px] text-neutral-300 font-mono px-2 py-0.5 rounded">
                              Option : {item.selectedOption}
                            </span>
                          )}
                          <span className="text-xs text-neutral-500 font-mono block">
                            Quantité : {item.quantity} x {item.unitPrice.toFixed(2)}€
                          </span>
                        </div>
                        <span className="font-bold text-white font-mono">
                          {item.total.toFixed(2)}€
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Notes if present */}
                {searchedOrder.notes && (
                  <div className="p-3 bg-neutral-900/20 border border-neutral-900 rounded-lg text-xs">
                    <span className="text-neutral-500 block font-mono mb-1">Notes client :</span>
                    <p className="text-neutral-300 italic">{searchedOrder.notes}</p>
                  </div>
                )}

                {/* Instructions depending on status */}
                <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 space-y-3">
                  <h4 className="text-xs font-mono font-black uppercase text-white flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5" />
                    <span>Que faire ensuite ?</span>
                  </h4>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {searchedOrder.status === "En attente" ? (
                      <>
                        Copie le code <strong className="text-white font-mono">{searchedOrder.id}</strong> et envoie-le directement dans ton ticket sur le serveur Discord 
                        afin que l'équipe valide ta commande et te livre tes accès.
                      </>
                    ) : searchedOrder.status === "Livré" ? (
                      <>
                        Ta commande a été livrée ! Rends-toi sur ton ticket Discord pour récupérer tes accès (E-mail + Mot de passe ou liens de validation).
                      </>
                    ) : (
                      <>
                        Cette commande a été annulée. Contacte le support sur Discord si tu penses qu'il s'agit d'une erreur.
                      </>
                    )}
                  </p>
                  <a
                    href="https://discord.gg/txshop"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-white underline hover:text-neutral-300 font-mono pt-1"
                  >
                    <span>Ouvrir notre Discord</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* --- Tab 3: ADMINISTRATION --- */}
        {activeTab === "admin" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-4xl mx-auto space-y-6"
          >
            {/* Login form */}
            {!isAdminAuthenticated ? (
              <div className="max-w-md mx-auto border border-neutral-800 bg-neutral-950 rounded-2xl p-6 space-y-6">
                <div className="text-center space-y-1.5">
                  <Lock className="w-8 h-8 mx-auto text-neutral-500 mb-2" />
                  <h2 className="text-xl font-black font-mono tracking-wider uppercase">Accès Administrateur</h2>
                  <p className="text-xs text-neutral-500">
                    Saisissez le mot de passe de la boutique pour visualiser et gérer les commandes clients ainsi que les tarifs du catalogue.
                  </p>
                </div>

                <form onSubmit={handleAdminLogin} className="space-y-4 font-mono">
                  <div className="space-y-1">
                    <label className="text-[10px] text-neutral-400 uppercase font-bold">Mot de passe</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-3 text-sm focus:outline-none focus:border-white transition-all text-center text-white"
                    />
                  </div>

                  {adminError && (
                    <p className="text-xs text-red-400 text-center">{adminError}</p>
                  )}

                  <button
                    type="submit"
                    disabled={adminLoading}
                    className="w-full bg-white text-black hover:bg-neutral-200 py-3 rounded-lg text-sm font-bold transition-all"
                  >
                    {adminLoading ? "Connexion..." : "Se connecter"}
                  </button>
                </form>
              </div>
            ) : (
              // Authenticated Dashboard View
              <div className="space-y-6">
                
                {/* Header Actions row */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-neutral-800">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h2 className="text-2xl font-black font-mono uppercase">
                        {adminSubTab === "orders" ? "Commandes Boutique" : "Tarification & Catalogue"}
                      </h2>
                    </div>
                    <p className="text-xs text-neutral-400 font-mono">
                      {adminSubTab === "orders" 
                        ? "Suivez l'état des tickets de commande clients et effectuez les livraisons." 
                        : "Modifiez instantanément les tarifs de vente et les paliers d'option du site."
                      }
                    </p>
                  </div>

                  <div className="flex items-center gap-2 font-mono">
                    <button
                      onClick={fetchAdminOrders}
                      disabled={adminLoading}
                      className="px-4 py-2 border border-neutral-800 rounded-lg text-xs font-semibold hover:border-white transition-all"
                    >
                      {adminLoading ? "Rafraîchissement..." : "Actualiser"}
                    </button>
                    <button
                      onClick={() => {
                        setIsAdminAuthenticated(false);
                        setAdminPassword("");
                        setAdminOrders([]);
                      }}
                      className="px-4 py-2 bg-red-950/20 text-red-400 border border-red-900/30 rounded-lg text-xs font-semibold hover:bg-red-950/40 transition-all"
                    >
                      Déconnexion
                    </button>
                  </div>
                </div>

                {/* Sub tabs inside Admin panel */}
                <div className="flex border-b border-neutral-900 pb-px mb-6 font-mono text-xs gap-6">
                  <button
                    onClick={() => setAdminSubTab("orders")}
                    className={`pb-3 relative transition-colors ${
                      adminSubTab === "orders" 
                        ? "text-white font-bold border-b-2 border-white -mb-[2px]" 
                        : "text-neutral-500 hover:text-neutral-300"
                    }`}
                  >
                    Commandes clients ({adminOrders.length})
                  </button>
                  <button
                    onClick={() => setAdminSubTab("prices")}
                    className={`pb-3 relative transition-colors ${
                      adminSubTab === "prices" 
                        ? "text-white font-bold border-b-2 border-white -mb-[2px]" 
                        : "text-neutral-500 hover:text-neutral-300"
                    }`}
                  >
                    Modifier les Tarifs ({products.length})
                  </button>
                </div>

                {/* Notifications in admin panel */}
                {adminSuccessMsg && (
                  <div className="border border-green-900/30 bg-green-950/20 rounded-lg p-3 text-green-400 text-xs font-mono">
                    {adminSuccessMsg}
                  </div>
                )}

                {/* Tab Content 1: Orders list */}
                {adminSubTab === "orders" && (
                  <div className="space-y-4">
                    {adminOrders.length === 0 ? (
                      <div className="text-center py-16 border border-neutral-900 rounded-2xl bg-neutral-950/20">
                        <Clock className="w-8 h-8 mx-auto text-neutral-700 mb-2" />
                        <p className="text-sm text-neutral-500 font-mono">Aucune commande enregistrée pour le moment.</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {adminOrders.map((order) => (
                          <div
                            key={order.id}
                            className="border border-neutral-900 bg-neutral-950 rounded-xl p-5 space-y-4 hover:border-neutral-800 transition-all"
                          >
                            {/* Order Meta Header */}
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-3 border-b border-neutral-900">
                              <div className="flex items-center gap-3">
                                <span className="font-mono text-xs text-neutral-500">ID Commande:</span>
                                <div className="flex items-center gap-1">
                                  <span className="font-mono text-base font-black text-white">{order.id}</span>
                                  <button
                                    onClick={() => copyToClipboard(order.id)}
                                    className="p-1 rounded hover:bg-neutral-900 border border-transparent hover:border-neutral-800"
                                  >
                                    {copiedId === order.id ? (
                                      <Check className="w-3.5 h-3.5 text-green-400" />
                                    ) : (
                                      <Copy className="w-3.5 h-3.5 text-neutral-500" />
                                    )}
                                  </button>
                                </div>
                                <span className="text-[10px] font-mono text-neutral-400 px-2 py-0.5 bg-neutral-900 rounded border border-neutral-800 max-w-[200px] truncate">
                                  Acheteur: {order.discordUsername}
                                </span>
                              </div>

                              {/* Status Control selectors */}
                              <div className="flex items-center gap-2 font-mono">
                                <span className="text-[10px] text-neutral-500">Statut :</span>
                                <select
                                  value={order.status}
                                  onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
                                  className={`text-xs font-bold px-2 py-1.5 rounded bg-black border ${
                                    order.status === "Livré"
                                      ? "border-green-900 text-green-400"
                                      : order.status === "Annulé"
                                      ? "border-red-900 text-red-400"
                                      : "border-yellow-900 text-yellow-500"
                                  } focus:outline-none`}
                                >
                                  <option value="En attente">🟡 En attente</option>
                                  <option value="Livré">🟢 Livré</option>
                                  <option value="Annulé">🔴 Annulé</option>
                                </select>

                                <button
                                  onClick={() => handleDeleteOrder(order.id)}
                                  className="p-1.5 text-neutral-500 hover:text-red-400 bg-neutral-900 border border-neutral-800 rounded transition-all ml-1"
                                  title="Supprimer la commande"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>

                            {/* Items and calculations details */}
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                              <div className="md:col-span-8 space-y-2">
                                <span className="text-[10px] text-neutral-500 font-mono uppercase tracking-wider block">Articles Commandés</span>
                                <div className="space-y-1.5">
                                  {order.items.map((item, idx) => (
                                    <div key={idx} className="flex justify-between text-xs text-neutral-300 p-2.5 rounded bg-neutral-900/30 border border-neutral-900">
                                      <div>
                                        <span className="font-semibold text-white">{item.name}</span>
                                        {item.selectedOption && (
                                          <span className="ml-2 bg-neutral-800 text-neutral-400 text-[9px] font-mono px-1.5 py-0.5 rounded border border-neutral-700">
                                            {item.selectedOption}
                                          </span>
                                        )}
                                        <span className="text-neutral-500 text-[10px] block font-mono">
                                          Qté: {item.quantity} x {item.unitPrice.toFixed(2)}€
                                        </span>
                                      </div>
                                      <span className="font-mono text-white text-xs self-center">
                                        {item.total.toFixed(2)}€
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div className="md:col-span-4 space-y-3 font-mono flex flex-col justify-between p-3 rounded-lg bg-neutral-900/20 border border-neutral-900">
                                <div>
                                  <span className="text-[10px] text-neutral-500 uppercase tracking-wider block">Total de la commande</span>
                                  <span className="text-xl font-black text-white">{order.totalPrice.toFixed(2)}€</span>
                                </div>

                                <div className="text-[10px] text-neutral-400 space-y-0.5">
                                  <span className="block text-neutral-500">Date de création :</span>
                                  <span>
                                    {new Date(order.createdAt).toLocaleString("fr-FR", {
                                      day: "2-digit",
                                      month: "2-digit",
                                      year: "numeric",
                                      hour: "2-digit",
                                      minute: "2-digit"
                                    })}
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* Order Notes if present */}
                            {order.notes && (
                              <div className="p-3 bg-neutral-900/10 border border-neutral-900 rounded-lg text-xs text-neutral-400">
                                <span className="text-[10px] text-neutral-500 font-mono block mb-1">Notes Client :</span>
                                <p className="italic">"{order.notes}"</p>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Tab Content 2: Price modification form */}
                {adminSubTab === "prices" && (
                  <div className="space-y-6">
                    <div className="p-4 bg-neutral-950/40 border border-neutral-900 rounded-xl flex items-start gap-3">
                      <Sparkles className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5 animate-pulse" />
                      <div className="space-y-1">
                        <h4 className="text-xs font-mono font-black uppercase text-white">Gestion Dynamique des Tarifs</h4>
                        <p className="text-xs text-neutral-400 leading-relaxed">
                          Chaque modification enregistrée ci-dessous met instantanément à jour la boutique. Les clients verront immédiatement les nouveaux prix lors de l'ajout au panier.
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {products.map((product) => (
                        <ProductPriceEditorRow
                          key={product.id}
                          product={product}
                          isSaving={savingProductId === product.id}
                          onSave={handleSaveProductPrice}
                        />
                      ))}
                    </div>
                  </div>
                )}

              </div>
            )}
          </motion.div>
        )}
      </main>

      {/* --- CART DRAWER OVERLAY --- */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-neutral-950 border-l border-neutral-800 z-50 p-6 flex flex-col justify-between shadow-2xl"
            >
              <div className="space-y-6 flex-1 overflow-y-auto pr-1 scrollbar-none">
                <div className="flex justify-between items-center pb-4 border-b border-neutral-900">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5" />
                    <h2 className="text-lg font-black font-mono uppercase tracking-wider">Votre Panier</h2>
                  </div>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="p-1 rounded-md hover:bg-neutral-900 text-neutral-400 hover:text-white transition-all"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {cart.length === 0 ? (
                  <div className="text-center py-16 font-mono text-neutral-500 space-y-2">
                    <p>Votre panier est vide.</p>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="text-xs text-white underline hover:text-neutral-300"
                    >
                      Retourner à la boutique
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item, index) => (
                      <div
                        key={index}
                        className="flex justify-between gap-4 p-3 rounded-lg border border-neutral-900 bg-neutral-900/30 hover:border-neutral-800 transition-all"
                      >
                        <div className="space-y-1 flex-1">
                          <h4 className="text-xs font-bold text-white leading-snug">{item.product.name}</h4>
                          {item.selectedOption && (
                            <span className="inline-block bg-neutral-800 border border-neutral-700 text-[9px] text-neutral-300 font-mono px-2 py-0.5 rounded">
                              {item.selectedOption.label} (+{(item.selectedOption.price - item.product.price) >= 0 ? "+" : ""}{(item.selectedOption.price - item.product.price).toFixed(2)}€)
                            </span>
                          )}
                          <p className="text-xs font-mono text-neutral-400 pt-1">
                            {item.totalPrice.toFixed(2)}€
                          </p>
                        </div>

                        {/* Quantity and actions */}
                        <div className="flex flex-col items-end justify-between min-w-[80px]">
                          <button
                            onClick={() => updateCartQuantity(index, -item.quantity)}
                            className="p-1 text-neutral-500 hover:text-red-400 transition-colors"
                            title="Supprimer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>

                          <div className="flex items-center bg-neutral-900 border border-neutral-800 rounded-lg p-0.5 font-mono text-xs">
                            <button
                              onClick={() => updateCartQuantity(index, -1)}
                              className="p-1 hover:bg-neutral-800 rounded text-neutral-400 hover:text-white transition-all"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 font-bold">{item.quantity}</span>
                            <button
                              onClick={() => updateCartQuantity(index, 1)}
                              className="p-1 hover:bg-neutral-800 rounded text-neutral-400 hover:text-white transition-all"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Cart Footer / Checkout Form */}
              {cart.length > 0 && (
                <div className="border-t border-neutral-900 pt-6 mt-6 space-y-6">
                  {/* Totals info */}
                  <div className="flex justify-between items-center text-sm font-mono border-b border-neutral-900 pb-4">
                    <span className="text-neutral-400 uppercase">Total de la commande</span>
                    <span className="text-xl font-black text-white">{cartTotal.toFixed(2)}€</span>
                  </div>

                  {/* Checkout inputs */}
                  <form onSubmit={handleCheckout} className="space-y-4 font-mono">
                    <div className="space-y-1">
                      <label className="text-[10px] text-neutral-400 uppercase font-bold flex items-center gap-1">
                        <span>Votre Pseudo Discord</span>
                        <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="EX: Lucas#1234 ou @lucas"
                        value={discordUsername}
                        onChange={(e) => setDiscordUsername(e.target.value)}
                        className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-3 text-sm focus:outline-none focus:border-white transition-all text-white placeholder-neutral-600 font-bold"
                      />
                      <p className="text-[9px] text-neutral-500">
                        Nécessaire pour l'administrateur pour associer cette commande à ton ticket Discord.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-neutral-400 uppercase font-bold">Notes / Informations complémentaires</label>
                      <textarea
                        placeholder="Une consigne spéciale ? (Optionnel)"
                        rows={2}
                        value={orderNotes}
                        onChange={(e) => setOrderNotes(e.target.value)}
                        className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-3 text-sm focus:outline-none focus:border-white transition-all text-white placeholder-neutral-600 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={checkoutLoading}
                      className="w-full bg-white text-black hover:bg-neutral-200 py-3.5 rounded-lg text-sm font-black tracking-wider uppercase transition-all shadow-lg flex items-center justify-center"
                    >
                      {checkoutLoading ? "Création de commande..." : "Valider et Générer mon code"}
                    </button>
                  </form>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* --- SUCCESS ORDER CREATED SCREEN (MODAL) --- */}
      <AnimatePresence>
        {createdOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black"
              onClick={() => setCreatedOrder(null)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-md border border-neutral-800 bg-neutral-950 rounded-2xl p-6 sm:p-8 space-y-6 text-center shadow-2xl"
            >
              <div className="w-14 h-14 bg-green-950/20 text-green-400 rounded-full border border-green-900 flex items-center justify-center mx-auto mb-2 animate-bounce">
                <CheckCircle className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-black font-mono uppercase tracking-wider text-white">Commande Enregistrée !</h3>
                <p className="text-xs text-neutral-400 max-w-sm mx-auto">
                  Votre commande a été préparée avec succès. Copiez le numéro ci-dessous et insérez-le dans votre ticket Discord.
                </p>
              </div>

              {/* Major Display Code Box */}
              <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 space-y-2">
                <span className="text-[10px] text-neutral-500 font-mono uppercase tracking-wider block">Numéro de Commande</span>
                
                <div className="flex items-center justify-center gap-3 font-mono">
                  <span className="text-3xl font-black text-white tracking-widest">{createdOrder.id}</span>
                  <button
                    onClick={() => copyToClipboard(createdOrder.id)}
                    className="p-1.5 rounded-lg bg-black hover:bg-neutral-950 border border-neutral-800 text-neutral-400 hover:text-white transition-all flex items-center gap-1"
                    title="Copier le code"
                  >
                    {copiedId === createdOrder.id ? (
                      <span className="text-[10px] text-green-400 flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" /> Copié !
                      </span>
                    ) : (
                      <span className="text-[10px] flex items-center gap-1">
                        <Copy className="w-3.5 h-3.5" /> Copier
                      </span>
                    )}
                  </button>
                </div>
              </div>

              <div className="text-xs text-neutral-400 space-y-4">
                <p className="leading-relaxed">
                  L'administrateur pourra voir le détail de tes articles ({createdOrder.items.length} x) et les options choisies en entrant ce code dans son bot ou son outil de suivi.
                </p>

                <div className="pt-2 flex flex-col gap-2 font-mono">
                  <a
                    href="https://discord.gg/txshop"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-white text-black hover:bg-neutral-200 py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all shadow-md"
                  >
                    Coller dans mon ticket Discord
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <button
                    onClick={() => setCreatedOrder(null)}
                    className="w-full bg-transparent hover:bg-neutral-900 py-2 rounded-lg text-xs font-semibold text-neutral-500 hover:text-white transition-all"
                  >
                    Fermer la fenêtre
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- PRODUCT CONFIGURATION DIALOG / MODAL --- */}
      <AnimatePresence>
        {activeModalProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black cursor-pointer"
              onClick={() => setActiveModalProduct(null)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg border border-neutral-800 bg-neutral-950 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl overflow-hidden"
            >
              <button
                onClick={() => setActiveModalProduct(null)}
                className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-neutral-900 text-neutral-500 hover:text-white transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Shiny Black and White Brand Logo Stage */}
              <ProductLogoStage product={activeModalProduct} />

              <div className="space-y-2 pr-6">
                <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block">
                  {activeModalProduct.category}
                </span>
                <h3 className="text-xl font-black text-white leading-tight">
                  {activeModalProduct.name}
                </h3>
              </div>

              {/* Description */}
              <div className="space-y-1">
                <span className="text-[10px] text-neutral-500 font-mono uppercase tracking-wider block">Description</span>
                <p className="text-xs text-neutral-400 leading-relaxed bg-neutral-900/40 p-3 rounded-lg border border-neutral-900">
                  {activeModalProduct.description}
                </p>
              </div>

              {/* Options selection block */}
              {activeModalProduct.hasOptions && activeModalProduct.options && (
                <div className="space-y-2.5">
                  <span className="text-[10px] text-neutral-500 font-mono uppercase tracking-wider block">Choisissez une option</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono">
                    {activeModalProduct.options.map((opt) => (
                      <button
                        key={opt.label}
                        onClick={() => setModalOption(opt)}
                        className={`text-left p-3 rounded-lg border text-xs transition-all ${
                          modalOption?.label === opt.label
                            ? "bg-white text-black border-white font-bold"
                            : "bg-neutral-900 text-neutral-400 border-neutral-800 hover:border-neutral-700 hover:text-white"
                        }`}
                      >
                        <div className="font-extrabold">{opt.label}</div>
                        <div className="text-[10px] mt-0.5 font-bold">
                          {opt.price.toFixed(2)}€
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Selector */}
              <div className="flex items-center justify-between py-4 border-y border-neutral-900">
                <span className="text-[10px] text-neutral-500 font-mono uppercase tracking-wider font-bold">Quantité</span>
                
                <div className="flex items-center bg-neutral-900 border border-neutral-800 rounded-lg p-1 font-mono text-sm">
                  <button
                    onClick={() => setModalQuantity(q => Math.max(1, q - 1))}
                    className="p-1.5 hover:bg-neutral-800 rounded text-neutral-400 hover:text-white transition-all"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 font-black text-white text-center min-w-[32px]">{modalQuantity}</span>
                  <button
                    onClick={() => setModalQuantity(q => q + 1)}
                    className="p-1.5 hover:bg-neutral-800 rounded text-neutral-400 hover:text-white transition-all"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Summary and add button */}
              <div className="flex items-center justify-between gap-4 pt-2">
                <div className="font-mono">
                  <span className="text-[10px] text-neutral-500 block">Total</span>
                  <span className="text-xl font-black text-white">
                    {((modalOption ? modalOption.price : activeModalProduct.price) * modalQuantity).toFixed(2)}€
                  </span>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="bg-white text-black hover:bg-neutral-200 px-6 py-3.5 rounded-lg text-xs font-black tracking-wider uppercase transition-all flex items-center gap-2 shadow-lg"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Ajouter au panier</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- FOOTER --- */}
      <footer className="border-t border-neutral-950 bg-black mt-16 py-12 text-center text-xs text-neutral-600 font-mono space-y-4">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <p>© 2026 TX shop. Tous droits réservés.</p>
          
          <div className="flex items-center gap-4">
            <a href="https://discord.gg/txshop" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              Discord
            </a>
            <span className="text-neutral-800">•</span>
            <button onClick={() => setActiveTab("suivi")} className="hover:text-white transition-colors">
              Suivi de commande
            </button>
            <span className="text-neutral-800">•</span>
            <button onClick={() => setActiveTab("admin")} className="hover:text-white transition-colors">
              Portail Admin
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
