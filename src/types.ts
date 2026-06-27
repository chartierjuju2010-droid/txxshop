export interface ProductOption {
  label: string;
  price: number;
  description?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number; // base price or display price
  hasOptions: boolean;
  options?: ProductOption[];
  category: "VPN" | "Streaming & Abonnements" | "Discord & Nitro" | "Gaming & Comptes" | "Autre";
  badge?: string;
  image?: string;
}

export interface CartItem {
  product: Product;
  selectedOption?: ProductOption;
  quantity: number;
  totalPrice: number;
}

export interface OrderItem {
  name: string;
  selectedOption?: string;
  unitPrice: number;
  quantity: number;
  total: number;
}

export interface Order {
  id: string;
  discordUsername: string;
  items: OrderItem[];
  totalPrice: number;
  status: "En attente" | "Livré" | "Annulé";
  createdAt: string;
  notes?: string;
}
