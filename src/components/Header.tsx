interface Props {
  query: string;
  onQueryChange: (value: string) => void;
  favoritesCount: number;
  onlyFavorites: boolean;
  onToggleFavorites: () => void;
  cartCount: number;
  onOpenCart: () => void;
}

// Cabeçalho fixo com busca, favoritos e botão do carrinho.
export default function Header({ query, onQueryChange, favoritesCount, onlyFavorites, onToggleFavorites, cartCount, onOpenCart }: Props) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo" aria-label="TechStore">
          <span className="logo-mark">T</span>
          <span>Tech<strong>Store</strong></span>
        </div>
        <label className="search">
          <span aria-hidden="true">🔎</span>
          <input
            type="search"
            placeholder="Buscar fone, teclado, lâmpada..."
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            aria-label="Buscar produtos"
          />
        </label>
        <div className="header-actions">
          <button
            type="button"
            className={`icon-button ${onlyFavorites ? 'active' : ''}`}
            onClick={onToggleFavorites}
            aria-pressed={onlyFavorites}
            title="Mostrar só favoritos"
          >
            ♥ <span className="badge">{favoritesCount}</span>
          </button>
          <button type="button" className="cart-button" onClick={onOpenCart}>
            🛒 Carrinho <span className="badge">{cartCount}</span>
          </button>
        </div>
      </div>
      <p className="demo-bar">Loja fictícia de demonstração — nenhum produto é vendido de verdade. Cupom de teste: <strong>BEMVINDO10</strong> (10% off)</p>
    </header>
  );
}
