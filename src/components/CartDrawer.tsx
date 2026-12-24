import { useState } from 'react';
import type { CartItem, CartTotals, Product } from '../types';
import { formatPrice, isValidCoupon } from '../utils/store';

interface Props {
  cart: CartItem[];
  products: Product[];
  totals: CartTotals;
  coupon: string;
  onApplyCoupon: (code: string) => void;
  onSetQuantity: (product: Product, quantity: number) => void;
  onRemove: (product: Product) => void;
  onClose: () => void;
  onCheckout: () => void;
}

// Carrinho lateral com quantidades, cupom, frete e totais.
export default function CartDrawer({ cart, products, totals, coupon, onApplyCoupon, onSetQuantity, onRemove, onClose, onCheckout }: Props) {
  const [couponInput, setCouponInput] = useState(coupon);
  const [couponError, setCouponError] = useState('');
  const byId = new Map(products.map((p) => [p.id, p]));
  const lines = cart.flatMap((item) => {
    const product = byId.get(item.productId);
    return product ? [{ product, quantity: item.quantity }] : [];
  });

  function applyCoupon() {
    if (!couponInput.trim()) {
      onApplyCoupon('');
      setCouponError('');
      return;
    }
    if (!isValidCoupon(couponInput)) {
      setCouponError('Cupom inválido. Dica de demonstração: BEMVINDO10');
      return;
    }
    setCouponError('');
    onApplyCoupon(couponInput.trim().toUpperCase());
  }

  return (
    <div className="overlay" role="presentation" onClick={onClose}>
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Carrinho" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h2>Seu carrinho {totals.itemCount > 0 && <small>({totals.itemCount} {totals.itemCount === 1 ? 'item' : 'itens'})</small>}</h2>
          <button type="button" className="close-button static" onClick={onClose} aria-label="Fechar carrinho">✕</button>
        </div>

        {lines.length === 0 ? (
          <div className="empty-state small">
            <span aria-hidden="true">🛒</span>
            <h3>Carrinho vazio</h3>
            <p>Adicione produtos do catálogo para ver o resumo aqui.</p>
            <button type="button" className="primary-button" onClick={onClose}>Ver produtos</button>
          </div>
        ) : (
          <>
            <ul className="cart-lines">
              {lines.map(({ product, quantity }) => (
                <li key={product.id} className="cart-line">
                  <span className="cart-thumb" style={{ background: `linear-gradient(135deg, hsl(${product.hue} 70% 22%), hsl(${(product.hue + 60) % 360} 80% 12%))` }} aria-hidden="true">{product.icon}</span>
                  <div className="cart-line-info">
                    <strong>{product.name}</strong>
                    <small>{formatPrice(product.price)} cada</small>
                    <div className="quantity small">
                      <button type="button" onClick={() => onSetQuantity(product, quantity - 1)} aria-label="Diminuir quantidade">−</button>
                      <span>{quantity}</span>
                      <button type="button" onClick={() => onSetQuantity(product, quantity + 1)} disabled={quantity >= product.stock} aria-label="Aumentar quantidade">+</button>
                    </div>
                    {quantity >= product.stock && <small className="stock low">Limite do estoque atingido</small>}
                  </div>
                  <div className="cart-line-end">
                    <strong>{formatPrice(product.price * quantity)}</strong>
                    <button type="button" className="link-button" onClick={() => onRemove(product)}>Remover</button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="coupon">
              <label htmlFor="coupon">Cupom de desconto</label>
              <div className="coupon-row">
                <input id="coupon" value={couponInput} onChange={(e) => setCouponInput(e.target.value)} placeholder="BEMVINDO10" />
                <button type="button" className="secondary-button" onClick={applyCoupon}>Aplicar</button>
              </div>
              {couponError && <p className="error">{couponError}</p>}
              {coupon && !couponError && <p className="success">Cupom {coupon} aplicado ✓</p>}
            </div>

            <dl className="totals">
              <div><dt>Subtotal</dt><dd>{formatPrice(totals.subtotal)}</dd></div>
              {totals.discount > 0 && <div className="discount"><dt>Desconto</dt><dd>− {formatPrice(totals.discount)}</dd></div>}
              <div><dt>Frete</dt><dd>{totals.shipping === 0 ? 'Grátis' : formatPrice(totals.shipping)}</dd></div>
              <div className="grand"><dt>Total</dt><dd>{formatPrice(totals.total)}</dd></div>
            </dl>
            {totals.freeShippingRemaining > 0
              ? <p className="shipping-hint">Faltam {formatPrice(totals.freeShippingRemaining)} para frete grátis (a partir de R$ 299).</p>
              : <p className="shipping-hint success">Você ganhou frete grátis 🎉</p>}

            <button type="button" className="primary-button full" onClick={onCheckout}>Finalizar compra (simulada)</button>
            <p className="fine-print">Demonstração: nenhum pagamento real será feito.</p>
          </>
        )}
      </aside>
    </div>
  );
}
