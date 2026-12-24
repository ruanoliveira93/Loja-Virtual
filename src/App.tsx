import { useEffect, useMemo, useState } from 'react';
import CartDrawer from './components/CartDrawer';
import Checkout, { OrderSuccess } from './components/Checkout';
import Header from './components/Header';
import ProductGrid from './components/ProductGrid';
import ProductModal from './components/ProductModal';
import { CATEGORIES, PRODUCTS } from './data/products';
import type { CartItem, Category, Order, Product, SortOption } from './types';
import { addToCart, cartTotals, filterProducts, setCartQuantity, toggleFavorite } from './utils/store';

const CART_KEY = 'techstore-cart';
const FAVORITES_KEY = 'techstore-favorites';

// Lê do localStorage com segurança: dado corrompido volta para o padrão.
function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

type View = 'store' | 'checkout' | 'success';

export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'Todas' | Category>('Todas');
  const [sort, setSort] = useState<SortOption>('relevance');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [favorites, setFavorites] = useState<string[]>(() => load(FAVORITES_KEY, []));
  const [cart, setCart] = useState<CartItem[]>(() => load(CART_KEY, []));
  const [coupon, setCoupon] = useState('');
  const [selected, setSelected] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [view, setView] = useState<View>('store');
  const [order, setOrder] = useState<Order | null>(null);
  const [toast, setToast] = useState('');

  // Persistência: carrinho e favoritos sobrevivem ao recarregar a página.
  useEffect(() => localStorage.setItem(CART_KEY, JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites)), [favorites]);

  const visible = useMemo(
    () => filterProducts(PRODUCTS, { query, category, sort, onlyFavorites, favorites }),
    [query, category, sort, onlyFavorites, favorites],
  );
  const totals = useMemo(() => cartTotals(cart, PRODUCTS, coupon), [cart, coupon]);

  function handleAdd(product: Product, quantity = 1) {
    setCart((current) => addToCart(current, product, quantity));
    setToast(`${product.name} adicionado ao carrinho ✓`);
    window.setTimeout(() => setToast(''), 2500);
  }

  function clearFilters() {
    setQuery('');
    setCategory('Todas');
    setSort('relevance');
    setOnlyFavorites(false);
  }

  function confirmOrder(newOrder: Order) {
    setOrder(newOrder);
    setCart([]); // pedido feito: carrinho esvazia
    setCoupon('');
    setView('success');
    window.scrollTo({ top: 0 });
  }

  const itemNames = cart.flatMap((item) => {
    const product = PRODUCTS.find((p) => p.id === item.productId);
    return product ? [{ name: product.name, quantity: item.quantity, price: product.price }] : [];
  });

  return (
    <div className="app">
      <Header
        query={query}
        onQueryChange={setQuery}
        favoritesCount={favorites.length}
        onlyFavorites={onlyFavorites}
        onToggleFavorites={() => setOnlyFavorites((v) => !v)}
        cartCount={totals.itemCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="container">
        {view === 'store' && (
          <>
            <section className="hero">
              <h1>Tecnologia para o seu dia a dia</h1>
              <p>Áudio, periféricos e casa inteligente com frete grátis a partir de R$ 299. Use <strong>BEMVINDO10</strong> e ganhe 10% na primeira compra simulada.</p>
            </section>

            <div className="toolbar">
              <div className="categories" role="tablist" aria-label="Categorias">
                {CATEGORIES.map((item) => (
                  <button key={item} type="button" role="tab" aria-selected={category === item}
                    className={`chip ${category === item ? 'active' : ''}`} onClick={() => setCategory(item)}>
                    {item}
                  </button>
                ))}
              </div>
              <label className="sort">
                Ordenar
                <select value={sort} onChange={(e) => setSort(e.target.value as SortOption)}>
                  <option value="relevance">Relevância</option>
                  <option value="price-asc">Menor preço</option>
                  <option value="price-desc">Maior preço</option>
                  <option value="rating">Melhor avaliação</option>
                </select>
              </label>
            </div>

            <p className="result-count" aria-live="polite">
              {visible.length} {visible.length === 1 ? 'produto encontrado' : 'produtos encontrados'}
              {onlyFavorites && ' nos favoritos'}
            </p>

            <ProductGrid
              products={visible}
              favorites={favorites}
              onToggleFavorite={(id) => setFavorites((current) => toggleFavorite(current, id))}
              onOpen={setSelected}
              onAdd={(product) => handleAdd(product)}
              onClearFilters={clearFilters}
            />
          </>
        )}

        {view === 'checkout' && (
          <Checkout totals={totals} itemNames={itemNames} onBack={() => setView('store')} onConfirm={confirmOrder} />
        )}

        {view === 'success' && order && (
          <OrderSuccess order={order} onContinue={() => { setView('store'); setOrder(null); }} />
        )}
      </main>

      <footer className="footer">
        <p>TechStore — loja fictícia criada como projeto de portfólio em React e TypeScript. Nenhuma venda real.</p>
        <p>Feito por <a href="https://github.com/ruanoliveira93" target="_blank" rel="noreferrer">Ruan Oliveira</a></p>
      </footer>

      {selected && (
        <ProductModal
          product={selected}
          isFavorite={favorites.includes(selected.id)}
          onToggleFavorite={(id) => setFavorites((current) => toggleFavorite(current, id))}
          onAdd={handleAdd}
          onClose={() => setSelected(null)}
        />
      )}

      {cartOpen && (
        <CartDrawer
          cart={cart}
          products={PRODUCTS}
          totals={totals}
          coupon={coupon}
          onApplyCoupon={setCoupon}
          onSetQuantity={(product, quantity) => setCart((current) => setCartQuantity(current, product, quantity))}
          onRemove={(product) => setCart((current) => setCartQuantity(current, product, 0))}
          onClose={() => setCartOpen(false)}
          onCheckout={() => { setCartOpen(false); setView('checkout'); window.scrollTo({ top: 0 }); }}
        />
      )}

      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}
