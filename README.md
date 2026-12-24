# TechStore — Loja Virtual (demonstração)

**[▶ Ver demo ao vivo](https://loja-virtual-techstore.vercel.app)** · [Portfólio](https://portfolio-ruan-oliveira.vercel.app)


Mini e-commerce front-end de uma loja fictícia de tecnologia e acessórios, feito em **React + TypeScript + Vite** como projeto de portfólio.

> **Aviso:** é uma demonstração. Os produtos, preços e a loja são fictícios, nenhum pagamento real é feito e nenhuma entrega acontece. O checkout é simulado e pede apenas dados fictícios.

## Funcionalidades

- Catálogo com 14 produtos fictícios (nome, categoria, preço, preço antigo, avaliação, estoque e descrição), sem imagens externas — cada produto usa ícone e gradiente em CSS
- Busca por texto que ignora acentos e maiúsculas (buscar "lampada" encontra "Lâmpada")
- Filtro por categoria (Áudio, Periféricos, Casa Inteligente, Acessórios)
- Ordenação por relevância, menor preço, maior preço e melhor avaliação
- Estado vazio amigável quando nenhum produto é encontrado, com botão para limpar filtros
- Detalhe do produto em modal, com seletor de quantidade limitado ao estoque
- Carrinho lateral: adicionar, remover e alterar quantidade respeitando o estoque (produto esgotado não entra)
- Subtotal, frete (grátis a partir de R$ 299 após o desconto, senão R$ 19,90) com aviso de quanto falta para frete grátis
- Cupom de demonstração **`BEMVINDO10`** = 10% de desconto
- Favoritos com coração e filtro "só favoritos"
- Carrinho e favoritos salvos no navegador (`localStorage`), sobrevivem ao recarregar a página
- Finalização de compra simulada com validação de nome/endereço/cidade, tela de sucesso com código do pedido (ex.: `TS-8K2P4Q`), resumo dos itens e carrinho limpo ao concluir
- Interface em português, tema escuro com fundo preto e layout responsivo

## Tecnologias

- React 18
- TypeScript
- Vite
- Vitest (testes da lógica da loja)
- CSS puro, sem biblioteca de componentes e sem imagens externas

## Como rodar

Pré-requisito: Node.js instalado.

```bash
npm install
npm run dev     # abre em http://localhost:5173
npm test        # roda os testes da lógica
npm run build   # gera a versão de produção em dist/
npm run preview # pré-visualiza o build
```

Para testar o fluxo completo: adicione produtos, abra o carrinho, aplique o cupom `BEMVINDO10`, finalize a compra simulada com dados fictícios e veja a tela de sucesso com o código do pedido.

## Estrutura

```
src/
  App.tsx                  # estado geral: busca, filtros, carrinho, favoritos, telas
  types.ts                 # tipos (Product, CartItem, CartTotals, Order...)
  data/products.ts         # catálogo fictício e categorias
  utils/store.ts           # lógica pura: busca/filtro/ordenação, carrinho, totais, frete, cupom
  utils/store.test.ts      # testes automatizados da lógica
  components/
    Header.tsx             # busca, favoritos e botão do carrinho
    ProductGrid.tsx        # grade e card de produto
    ProductModal.tsx       # detalhe do produto com quantidade
    CartDrawer.tsx         # carrinho lateral com cupom e totais
    Checkout.tsx           # formulário simulado e tela de sucesso
  styles.css               # tema escuro responsivo
```

## Conceitos aplicados

- **Componentes e props tipadas** — cada parte da tela é um componente com contrato claro em TypeScript
- **`useState`** — busca, categoria, ordenação, carrinho, favoritos, modal e telas
- **`useMemo`** — lista filtrada/ordenada e totais recalculados só quando as entradas mudam
- **`useEffect` + `localStorage`** — persistência de carrinho e favoritos, com leitura protegida contra dado corrompido
- **Lógica pura separada da interface** — regras de busca, estoque, frete e cupom ficam em `utils/store.ts`, sem depender do React, o que permite testar cada regra isolada
- **Testes com Vitest** — busca com acentos, filtro, ordenação, favoritos, limite de estoque, subtotal, frete grátis, cupom e código do pedido
- **Acessibilidade básica** — rótulos `aria-label`, foco visível nos controles, modal que fecha com `Esc` e avisos com `aria-live`

## Regras da loja fictícia

| Regra | Valor |
| --- | --- |
| Frete | R$ 19,90, grátis a partir de R$ 299 (valor após o desconto) |
| Cupom de demonstração | `BEMVINDO10` = 10% de desconto no subtotal |
| Estoque | quantidade no carrinho nunca passa do estoque; esgotado não adiciona |
| Pedido | código fictício `TS-XXXXXX`, sem cobrança nem entrega |

## Próximos passos possíveis

- Conectar a um back-end real (produtos, pedidos e pagamento) trocando `data/products.ts` por chamadas de API
- Login de cliente e histórico de pedidos
- Página de produto com rota própria (React Router) e avaliações de clientes
- Cálculo de frete por CEP e opções de entrega
- Testes de componente (Testing Library) além dos testes de lógica

---

Projeto de [Ruan Oliveira](https://github.com/ruanoliveira93) para portfólio e estudo.
