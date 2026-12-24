import type { Category, Product } from '../types';

// Catálogo 100% fictício, sem marcas reais. Ícone + gradiente substituem fotos.
export const CATEGORIES: ('Todas' | Category)[] = [
  'Todas',
  'Áudio',
  'Periféricos',
  'Casa Inteligente',
  'Acessórios',
];

export const PRODUCTS: Product[] = [
  { id: 'fone-aurora', name: 'Fone Bluetooth Aurora Pro', category: 'Áudio', price: 349.9, oldPrice: 499.9, rating: 4.8, reviews: 1240, stock: 18, description: 'Cancelamento de ruído ativo, 40h de bateria e estojo com carregamento rápido.', icon: '🎧', hue: 265 },
  { id: 'caixa-onda', name: 'Caixa de Som Onda 360', category: 'Áudio', price: 279.9, rating: 4.6, reviews: 860, stock: 25, description: 'Som em 360°, resistente a respingos e 20h de reprodução contínua.', icon: '🔊', hue: 200 },
  { id: 'fone-pulso', name: 'Fone de Ouvido Pulso Fit', category: 'Áudio', price: 159.9, oldPrice: 219.9, rating: 4.4, reviews: 2105, stock: 42, description: 'Leve, com encaixe firme para treino e microfone para chamadas.', icon: '🎵', hue: 320 },
  { id: 'teclado-vetor', name: 'Teclado Mecânico Vetor RGB', category: 'Periféricos', price: 429.9, rating: 4.9, reviews: 640, stock: 12, description: 'Switches silenciosos, estrutura de alumínio e iluminação configurável.', icon: '⌨️', hue: 150 },
  { id: 'mouse-orbita', name: 'Mouse Sem Fio Órbita', category: 'Periféricos', price: 189.9, oldPrice: 249.9, rating: 4.7, reviews: 980, stock: 30, description: 'Sensor preciso, cliques silenciosos e bateria para até 6 meses.', icon: '🖱️', hue: 210 },
  { id: 'monitor-lume', name: 'Monitor Lume 27" QHD', category: 'Periféricos', price: 1599.9, oldPrice: 1899.9, rating: 4.8, reviews: 415, stock: 7, description: 'Tela QHD de 165Hz, cores calibradas e ajuste de altura.', icon: '🖥️', hue: 180 },
  { id: 'webcam-foco', name: 'Webcam Foco Full HD', category: 'Periféricos', price: 299.9, rating: 4.5, reviews: 530, stock: 0, description: 'Imagem Full HD, foco automático e tampa de privacidade.', icon: '📷', hue: 20 },
  { id: 'lampada-brisa', name: 'Lâmpada Inteligente Brisa', category: 'Casa Inteligente', price: 89.9, oldPrice: 129.9, rating: 4.6, reviews: 1730, stock: 60, description: 'Controle pelo celular, 16 milhões de cores e agendamento de horários.', icon: '💡', hue: 45 },
  { id: 'tomada-nexo', name: 'Tomada Inteligente Nexo', category: 'Casa Inteligente', price: 119.9, rating: 4.7, reviews: 920, stock: 38, description: 'Liga e desliga aparelhos à distância e mede o consumo de energia.', icon: '🔌', hue: 120 },
  { id: 'sensor-clima', name: 'Sensor de Clima Casa Viva', category: 'Casa Inteligente', price: 149.9, rating: 4.3, reviews: 310, stock: 22, description: 'Temperatura e umidade em tempo real, com histórico no aplicativo.', icon: '🌡️', hue: 190 },
  { id: 'mochila-trilha', name: 'Mochila Tech Trilha 20L', category: 'Acessórios', price: 259.9, oldPrice: 329.9, rating: 4.8, reviews: 745, stock: 15, description: 'Compartimento acolchoado para notebook de 15,6" e tecido repelente a água.', icon: '🎒', hue: 95 },
  { id: 'carregador-volt', name: 'Carregador Rápido Volt 65W', category: 'Acessórios', price: 139.9, rating: 4.7, reviews: 1980, stock: 54, description: 'Carrega celular e notebook ao mesmo tempo, com proteção contra surtos.', icon: '⚡', hue: 55 },
  { id: 'suporte-eixo', name: 'Suporte Articulado Eixo', category: 'Acessórios', price: 199.9, rating: 4.5, reviews: 460, stock: 20, description: 'Braço articulado para monitor, libera espaço e melhora a postura.', icon: '🦾', hue: 230 },
  { id: 'cabo-tranca', name: 'Cabo Trançado Reforçado 2m', category: 'Acessórios', price: 49.9, oldPrice: 79.9, rating: 4.4, reviews: 3210, stock: 120, description: 'Nylon trançado, conectores reforçados e carga rápida de 100W.', icon: '🔗', hue: 280 },
];
