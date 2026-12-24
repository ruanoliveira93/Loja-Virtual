import { useEffect, useState } from 'react';
import type { Product } from '../types';
import { clampQuantity, formatPrice } from '../utils/store';

interface Props {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onAdd: (product: Product, quantity: number) => void;
  onClose: () => void;
}

// Detalhe do produto em modal, com seletor de quantidade limitado ao estoque.
export default function ProductModal({ product, isFavorite, onToggleFavorite, onAdd, onClose }: Props) {
  const [quantity, setQuantity] = useState(1);
  const soldOut = product.stock <= 0;

  // Fecha com Esc e trava a rolagem do fundo enquanto o modal está aberto.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="overlay" role="presentation" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={product.name} onClick={(e) => e.stopPropagation()}>
        <button type="button" className="close-button" onClick={onClose} aria-label="Fechar">✕</button>
        <div className="modal-media" style={{ background: `linear-gradient(135deg, hsl(${product.hue} 70% 22%), hsl(${(product.hue + 60) % 360} 80% 12%))` }}>
          <span aria-hidden="true">{product.icon}</span>
        </div>
        <div className="modal-body">
          <span className="card-category">{product.category}</span>
          <h2>{product.name}</h2>
          <span className="rating">★ {product.rating.toFixed(1).replace('.', ',')} <small>({product.reviews.toLocaleString('pt-BR')} avaliações)</small></span>
          <p>{product.description}</p>
          <div className="price-row large">
            {product.oldPrice && <s>{formatPrice(product.oldPrice)}</s>}
            <strong>{formatPrice(product.price)}</strong>
          </div>
          <p className="stock">{soldOut ? 'Sem estoque no momento' : `${product.stock} unidades em estoque`}</p>
          <div className="modal-actions">
            <div className="quantity" aria-label="Quantidade">
              <button type="button" onClick={() => setQuantity((q) => clampQuantity(q - 1, product.stock))} disabled={soldOut || quantity <= 1}>−</button>
              <span>{soldOut ? 0 : quantity}</span>
              <button type="button" onClick={() => setQuantity((q) => clampQuantity(q + 1, product.stock))} disabled={soldOut || quantity >= product.stock}>+</button>
            </div>
            <button type="button" className="primary-button grow" disabled={soldOut}
              onClick={() => { onAdd(product, quantity); onClose(); }}>
              {soldOut ? 'Esgotado' : `Adicionar • ${formatPrice(product.price * quantity)}`}
            </button>
            <button type="button" className={`favorite-button inline ${isFavorite ? 'active' : ''}`}
              onClick={() => onToggleFavorite(product.id)} aria-pressed={isFavorite}
              aria-label={isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}>
              {isFavorite ? '♥' : '♡'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
