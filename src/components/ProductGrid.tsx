import type { Product } from '../types';
import { formatPrice } from '../utils/store';

interface CardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onOpen: (product: Product) => void;
  onAdd: (product: Product) => void;
}

// Card do produto: gradiente + ícone no lugar de foto, sem imagens externas.
export function ProductCard({ product, isFavorite, onToggleFavorite, onOpen, onAdd }: CardProps) {
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;
  const soldOut = product.stock <= 0;
  return (
    <article className="card">
      <button type="button" className="card-media" onClick={() => onOpen(product)} aria-label={`Ver detalhes de ${product.name}`}
        style={{ background: `linear-gradient(135deg, hsl(${product.hue} 70% 22%), hsl(${(product.hue + 60) % 360} 80% 12%))` }}>
        <span className="card-icon" aria-hidden="true">{product.icon}</span>
        {discount > 0 && <span className="discount-tag">-{discount}%</span>}
        {soldOut && <span className="soldout-tag">Esgotado</span>}
      </button>
      <button
        type="button"
        className={`favorite-button ${isFavorite ? 'active' : ''}`}
        onClick={() => onToggleFavorite(product.id)}
        aria-pressed={isFavorite}
        aria-label={isFavorite ? `Remover ${product.name} dos favoritos` : `Favoritar ${product.name}`}
      >
        {isFavorite ? '♥' : '♡'}
      </button>
      <div className="card-body">
        <span className="card-category">{product.category}</span>
        <button type="button" className="card-name" onClick={() => onOpen(product)}>{product.name}</button>
        <span className="rating" aria-label={`Avaliação ${product.rating} de 5`}>
          ★ {product.rating.toFixed(1).replace('.', ',')} <small>({product.reviews.toLocaleString('pt-BR')})</small>
        </span>
        <div className="price-row">
          {product.oldPrice && <s>{formatPrice(product.oldPrice)}</s>}
          <strong>{formatPrice(product.price)}</strong>
        </div>
        <span className={`stock ${product.stock <= 10 && !soldOut ? 'low' : ''}`}>
          {soldOut ? 'Sem estoque no momento' : product.stock <= 10 ? `Últimas ${product.stock} unidades` : 'Em estoque'}
        </span>
        <button type="button" className="primary-button" disabled={soldOut} onClick={() => onAdd(product)}>
          {soldOut ? 'Esgotado' : 'Adicionar ao carrinho'}
        </button>
      </div>
    </article>
  );
}

interface GridProps extends Omit<CardProps, 'product' | 'isFavorite'> {
  products: Product[];
  favorites: string[];
  onClearFilters: () => void;
}

export default function ProductGrid({ products, favorites, onClearFilters, ...cardProps }: GridProps) {
  if (products.length === 0) {
    return (
      <div className="empty-state">
        <span aria-hidden="true">🛍️</span>
        <h2>Nenhum produto encontrado</h2>
        <p>Tente outra busca ou limpe os filtros para ver o catálogo completo.</p>
        <button type="button" className="primary-button" onClick={onClearFilters}>Limpar filtros</button>
      </div>
    );
  }
  return (
    <section className="grid" aria-label="Produtos">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} isFavorite={favorites.includes(product.id)} {...cardProps} />
      ))}
    </section>
  );
}
