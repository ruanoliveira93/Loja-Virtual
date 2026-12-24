import { useState } from 'react';
import type { CartTotals, Order } from '../types';
import { formatPrice, generateOrderCode } from '../utils/store';

interface Props {
  totals: CartTotals;
  itemNames: { name: string; quantity: number; price: number }[];
  onBack: () => void;
  onConfirm: (order: Order) => void;
}

// Checkout simulado: valida nome/endereço fictícios e gera o código do pedido.
export default function Checkout({ totals, itemNames, onBack, onConfirm }: Props) {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 3) next.name = 'Informe um nome com pelo menos 3 letras.';
    if (address.trim().length < 8) next.address = 'Informe rua e número (endereço fictício serve).';
    if (city.trim().length < 2) next.city = 'Informe a cidade.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    onConfirm({
      code: generateOrderCode(),
      customerName: name.trim(),
      address: `${address.trim()} — ${city.trim()}`,
      items: itemNames,
      totals,
    });
  }

  return (
    <section className="checkout">
      <button type="button" className="link-button" onClick={onBack}>← Voltar para a loja</button>
      <h2>Finalizar compra simulada</h2>
      <p className="fine-print">Projeto de demonstração: use dados fictícios. Nenhum pagamento real, nenhuma entrega de verdade.</p>
      <form onSubmit={submit} noValidate>
        <label>
          Nome completo
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex.: Maria Exemplo" autoComplete="name" />
          {errors.name && <span className="error">{errors.name}</span>}
        </label>
        <label>
          Endereço (rua e número)
          <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Ex.: Rua das Flores, 123" autoComplete="street-address" />
          {errors.address && <span className="error">{errors.address}</span>}
        </label>
        <label>
          Cidade
          <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Ex.: Rio de Janeiro" autoComplete="address-level2" />
          {errors.city && <span className="error">{errors.city}</span>}
        </label>
        <dl className="totals">
          <div><dt>Subtotal</dt><dd>{formatPrice(totals.subtotal)}</dd></div>
          {totals.discount > 0 && <div className="discount"><dt>Desconto</dt><dd>− {formatPrice(totals.discount)}</dd></div>}
          <div><dt>Frete</dt><dd>{totals.shipping === 0 ? 'Grátis' : formatPrice(totals.shipping)}</dd></div>
          <div className="grand"><dt>Total simulado</dt><dd>{formatPrice(totals.total)}</dd></div>
        </dl>
        <button type="submit" className="primary-button full">Confirmar pedido simulado</button>
      </form>
    </section>
  );
}

// Tela de sucesso com código e resumo do pedido fictício.
export function OrderSuccess({ order, onContinue }: { order: Order; onContinue: () => void }) {
  return (
    <section className="checkout success-screen">
      <span className="success-icon" aria-hidden="true">✅</span>
      <h2>Pedido simulado confirmado!</h2>
      <p>Código do pedido: <strong className="order-code">{order.code}</strong></p>
      <p>Obrigado, {order.customerName}. Entrega fictícia para: {order.address}.</p>
      <ul className="order-items">
        {order.items.map((item) => (
          <li key={item.name}><span>{item.quantity}× {item.name}</span><strong>{formatPrice(item.price * item.quantity)}</strong></li>
        ))}
      </ul>
      <dl className="totals">
        <div><dt>Subtotal</dt><dd>{formatPrice(order.totals.subtotal)}</dd></div>
        {order.totals.discount > 0 && <div className="discount"><dt>Desconto</dt><dd>− {formatPrice(order.totals.discount)}</dd></div>}
        <div><dt>Frete</dt><dd>{order.totals.shipping === 0 ? 'Grátis' : formatPrice(order.totals.shipping)}</dd></div>
        <div className="grand"><dt>Total</dt><dd>{formatPrice(order.totals.total)}</dd></div>
      </dl>
      <p className="fine-print">Isto foi uma simulação de portfólio: nada foi cobrado nem será entregue.</p>
      <button type="button" className="primary-button full" onClick={onContinue}>Continuar comprando</button>
    </section>
  );
}
