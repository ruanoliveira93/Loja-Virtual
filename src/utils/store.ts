import type { CartItem, CartTotals, Category, Product, SortOption } from '../types';

// Regras comerciais da loja fictícia, num lugar só para facilitar testar e explicar.
export const FREE_SHIPPING_THRESHOLD = 299; // frete grátis a partir deste valor (após desconto)
export const SHIPPING_FEE = 19.9;
export const COUPONS: Record<string, number> = {
  BEMVINDO10: 0.1, // 10% de desconto — cupom de demonstração
};

export function formatPrice(value: number): string {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// Remove acentos e caixa para a busca encontrar "lampada" e "Lâmpada".
function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export interface FilterOptions {
  query: string;
  category: 'Todas' | Category;
  sort: SortOption;
  onlyFavorites: boolean;
  favorites: string[];
}

// Busca + categoria + favoritos + ordenação. Função pura: não altera a lista original.
export function filterProducts(products: Product[], options: FilterOptions): Product[] {
  const query = normalize(options.query);
  const result = products.filter((product) => {
    const matchesQuery =
      !query ||
      normalize(product.name).includes(query) ||
      normalize(product.category).includes(query) ||
      normalize(product.description).includes(query);
    const matchesCategory = options.category === 'Todas' || product.category === options.category;
    const matchesFavorite = !options.onlyFavorites || options.favorites.includes(product.id);
    return matchesQuery && matchesCategory && matchesFavorite;
  });

  switch (options.sort) {
    case 'price-asc':
      return [...result].sort((a, b) => a.price - b.price);
    case 'price-desc':
      return [...result].sort((a, b) => b.price - a.price);
    case 'rating':
      return [...result].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    default: // relevância: melhor avaliação ponderada por nº de avaliações
      return [...result].sort((a, b) => b.rating * Math.log10(b.reviews + 10) - a.rating * Math.log10(a.reviews + 10));
  }
}

// Quantidade sempre entre 1 e o estoque disponível.
export function clampQuantity(quantity: number, stock: number): number {
  if (stock <= 0) return 0;
  return Math.min(Math.max(1, Math.floor(quantity) || 1), stock);
}

// Adiciona respeitando o estoque; produto esgotado não entra no carrinho.
export function addToCart(cart: CartItem[], product: Product, quantity = 1): CartItem[] {
  if (product.stock <= 0) return cart;
  const existing = cart.find((item) => item.productId === product.id);
  if (!existing) {
    return [...cart, { productId: product.id, quantity: clampQuantity(quantity, product.stock) }];
  }
  return cart.map((item) =>
    item.productId === product.id
      ? { ...item, quantity: clampQuantity(item.quantity + quantity, product.stock) }
      : item,
  );
}

export function setCartQuantity(cart: CartItem[], product: Product, quantity: number): CartItem[] {
  if (quantity <= 0) return cart.filter((item) => item.productId !== product.id);
  return cart.map((item) =>
    item.productId === product.id ? { ...item, quantity: clampQuantity(quantity, product.stock) } : item,
  );
}

// Alterna favorito sem duplicar ids.
export function toggleFavorite(favorites: string[], productId: string): string[] {
  return favorites.includes(productId)
    ? favorites.filter((id) => id !== productId)
    : [...favorites, productId];
}

// Totais do pedido: subtotal, desconto do cupom, frete e total final.
export function cartTotals(cart: CartItem[], products: Product[], couponCode = ''): CartTotals {
  const byId = new Map(products.map((p) => [p.id, p]));
  let subtotal = 0;
  let itemCount = 0;
  for (const item of cart) {
    const product = byId.get(item.productId);
    if (!product) continue; // item antigo de produto removido do catálogo é ignorado
    subtotal += product.price * item.quantity;
    itemCount += item.quantity;
  }
  subtotal = round2(subtotal);

  const couponRate = COUPONS[couponCode.trim().toUpperCase()] ?? 0;
  const discount = round2(subtotal * couponRate);
  const afterDiscount = round2(subtotal - discount);

  const shipping = itemCount === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const freeShippingRemaining = itemCount === 0 ? FREE_SHIPPING_THRESHOLD : Math.max(0, round2(FREE_SHIPPING_THRESHOLD - afterDiscount));

  return {
    subtotal,
    discount,
    shipping,
    total: round2(afterDiscount + shipping),
    itemCount,
    freeShippingRemaining,
  };
}

export function isValidCoupon(code: string): boolean {
  return code.trim().toUpperCase() in COUPONS;
}

// Código fictício do pedido, ex.: TS-8K2P4Q
export function generateOrderCode(random: () => number = Math.random): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i++) suffix += chars[Math.floor(random() * chars.length)];
  return `TS-${suffix}`;
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}
