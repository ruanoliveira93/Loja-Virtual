// Tipos centrais da loja. Centralizar aqui evita repetir formatos nos componentes.

export type Category = 'Áudio' | 'Periféricos' | 'Casa Inteligente' | 'Acessórios';

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  oldPrice?: number;
  rating: number; // 0 a 5
  reviews: number;
  stock: number;
  description: string;
  icon: string; // símbolo exibido no lugar de foto (sem imagens externas)
  hue: number; // cor do gradiente do card
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export type SortOption = 'relevance' | 'price-asc' | 'price-desc' | 'rating';

export interface CartTotals {
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  itemCount: number;
  freeShippingRemaining: number; // quanto falta para frete grátis (0 = já tem)
}

export interface Order {
  code: string;
  customerName: string;
  address: string;
  items: { name: string; quantity: number; price: number }[];
  totals: CartTotals;
}
