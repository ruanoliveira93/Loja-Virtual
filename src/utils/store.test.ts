import { describe, expect, it } from 'vitest';
import { PRODUCTS } from '../data/products';
import {
  addToCart,
  cartTotals,
  clampQuantity,
  filterProducts,
  generateOrderCode,
  isValidCoupon,
  setCartQuantity,
  toggleFavorite,
} from './store';

const base = { query: '', category: 'Todas' as const, sort: 'relevance' as const, onlyFavorites: false, favorites: [] };

describe('busca, filtro e ordenação', () => {
  it('busca por texto ignorando acentos e caixa', () => {
    const result = filterProducts(PRODUCTS, { ...base, query: 'lampada' });
    expect(result.map((p) => p.id)).toEqual(['lampada-brisa']);
  });

  it('filtra por categoria', () => {
    const result = filterProducts(PRODUCTS, { ...base, category: 'Áudio' });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((p) => p.category === 'Áudio')).toBe(true);
  });

  it('ordena por menor e maior preço', () => {
    const asc = filterProducts(PRODUCTS, { ...base, sort: 'price-asc' });
    const desc = filterProducts(PRODUCTS, { ...base, sort: 'price-desc' });
    expect(asc[0].price).toBeLessThanOrEqual(asc[1].price);
    expect(desc[0].price).toBeGreaterThanOrEqual(desc[1].price);
    expect(asc[0].id).toBe(desc[desc.length - 1].id);
  });

  it('ordena por avaliação e retorna vazio quando nada encontra', () => {
    const byRating = filterProducts(PRODUCTS, { ...base, sort: 'rating' });
    expect(byRating[0].rating).toBeGreaterThanOrEqual(byRating[1].rating);
    expect(filterProducts(PRODUCTS, { ...base, query: 'produto-que-nao-existe' })).toEqual([]);
  });

  it('não altera a lista original ao ordenar', () => {
    const before = PRODUCTS.map((p) => p.id);
    filterProducts(PRODUCTS, { ...base, sort: 'price-desc' });
    expect(PRODUCTS.map((p) => p.id)).toEqual(before);
  });
});

describe('favoritos', () => {
  it('alterna favorito sem duplicar', () => {
    expect(toggleFavorite([], 'mouse-orbita')).toEqual(['mouse-orbita']);
    expect(toggleFavorite(['mouse-orbita'], 'mouse-orbita')).toEqual([]);
  });

  it('filtro só favoritos mostra apenas os marcados', () => {
    const result = filterProducts(PRODUCTS, { ...base, onlyFavorites: true, favorites: ['cabo-tranca'] });
    expect(result.map((p) => p.id)).toEqual(['cabo-tranca']);
  });
});

describe('carrinho e estoque', () => {
  const monitor = PRODUCTS.find((p) => p.id === 'monitor-lume')!; // estoque 7
  const webcam = PRODUCTS.find((p) => p.id === 'webcam-foco')!; // estoque 0

  it('limita a quantidade ao estoque', () => {
    expect(clampQuantity(99, monitor.stock)).toBe(monitor.stock);
    expect(clampQuantity(0, monitor.stock)).toBe(1);
    expect(clampQuantity(3, 0)).toBe(0);
  });

  it('adicionar além do estoque para no limite', () => {
    let cart = addToCart([], monitor, 5);
    cart = addToCart(cart, monitor, 5);
    expect(cart).toEqual([{ productId: 'monitor-lume', quantity: 7 }]);
  });

  it('produto esgotado não entra no carrinho', () => {
    expect(addToCart([], webcam)).toEqual([]);
  });

  it('quantidade zero remove o item', () => {
    const cart = addToCart([], monitor, 2);
    expect(setCartQuantity(cart, monitor, 0)).toEqual([]);
    expect(setCartQuantity(cart, monitor, 99)[0].quantity).toBe(7);
  });
});

describe('totais, frete e cupom', () => {
  it('cobra frete abaixo do limite e mostra quanto falta', () => {
    const totals = cartTotals([{ productId: 'cabo-tranca', quantity: 2 }], PRODUCTS);
    expect(totals.subtotal).toBe(99.8);
    expect(totals.shipping).toBe(19.9);
    expect(totals.total).toBe(119.7);
    expect(totals.freeShippingRemaining).toBe(199.2);
    expect(totals.itemCount).toBe(2);
  });

  it('frete grátis a partir de R$ 299', () => {
    const totals = cartTotals([{ productId: 'fone-aurora', quantity: 1 }], PRODUCTS);
    expect(totals.subtotal).toBe(349.9);
    expect(totals.shipping).toBe(0);
    expect(totals.freeShippingRemaining).toBe(0);
    expect(totals.total).toBe(349.9);
  });

  it('cupom BEMVINDO10 dá 10% e pode afetar o frete grátis', () => {
    const totals = cartTotals([{ productId: 'fone-aurora', quantity: 1 }], PRODUCTS, 'bemvindo10');
    expect(totals.discount).toBe(34.99);
    // 349,90 - 34,99 = 314,91, ainda acima de 299: frete continua grátis
    expect(totals.shipping).toBe(0);
    expect(totals.total).toBe(314.91);
    expect(isValidCoupon('BEMVINDO10')).toBe(true);
    expect(isValidCoupon('QUALQUER')).toBe(false);
  });

  it('cupom inválido não dá desconto e carrinho vazio zera tudo', () => {
    expect(cartTotals([{ productId: 'cabo-tranca', quantity: 1 }], PRODUCTS, 'XYZ').discount).toBe(0);
    const empty = cartTotals([], PRODUCTS, 'BEMVINDO10');
    expect(empty).toMatchObject({ subtotal: 0, discount: 0, shipping: 0, total: 0, itemCount: 0 });
  });

  it('gera código de pedido no formato TS-XXXXXX', () => {
    expect(generateOrderCode(() => 0)).toBe('TS-AAAAAA');
    expect(generateOrderCode()).toMatch(/^TS-[A-Z0-9]{6}$/);
  });
});
