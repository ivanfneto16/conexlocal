import type { Product, Order } from './types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Caneca de Cerâmica Artesanal',
    description: 'Uma caneca de cerâmica lindamente feita à mão, perfeita para o seu café da manhã. Cada peça é única, com pequenas variações que adicionam ao seu charme. Segura para micro-ondas e lava-louças.',
    price: 45.00,
    category: 'Casa & Cozinha',
    merchant: 'Cerâmica da Serra',
    imageId: 'prod_1',
    stock: 25,
    reviews: [
      { id: 'r1', author: 'Ana P.', rating: 5, comment: 'Absolutamente linda! A qualidade é incrível.', date: '2023-10-15' },
      { id: 'r2', author: 'Carlos S.', rating: 4, comment: 'Ótima caneca, muito bem feita. Só um pouco menor do que eu esperava.', date: '2023-10-12' },
    ],
  },
  {
    id: '2',
    name: 'Camiseta de Algodão Orgânico',
    description: 'Confortável e estilosa, esta camiseta é feita com 100% de algodão orgânico certificado. Possui um corte clássico e está disponível em várias cores. Ideal para o uso diário.',
    price: 89.90,
    category: 'Vestuário',
    merchant: 'Moda Verde',
    imageId: 'prod_2',
    stock: 50,
    reviews: [
      { id: 'r3', author: 'Mariana F.', rating: 5, comment: 'Super macia e o caimento é perfeito!', date: '2023-11-01' },
    ],
  },
  {
    id: '3',
    name: 'Grãos de Café Especial',
    description: 'Café arábica de origem única, cultivado em pequenas fazendas. Notas de chocolate e frutas vermelhas, com torra média para um sabor equilibrado. Pacote de 250g.',
    price: 35.00,
    category: 'Alimentos & Bebidas',
    merchant: 'Café do Grão',
    imageId: 'prod_3',
    stock: 100,
    reviews: [
      { id: 'r4', author: 'João V.', rating: 5, comment: 'Um dos melhores cafés que já provei. Sabor complexo e delicioso.', date: '2023-11-05' },
      { id: 'r5', author: 'Lúcia M.', rating: 5, comment: 'Aroma incrível! Recomendo muito.', date: '2023-10-28' },
      { id: 'r6', author: 'Pedro L.', rating: 4, comment: 'Café muito bom, com acidez na medida certa.', date: '2023-10-25' },
    ],
  },
  {
    id: '4',
    name: 'Caderno com Capa de Couro',
    description: 'Um caderno elegante para suas anotações e desenhos. Capa de couro sintético durável com 120 páginas de papel reciclado sem pauta. Perfeito para presentear.',
    price: 75.00,
    category: 'Papelaria',
    merchant: 'Oficina do Papel',
    imageId: 'prod_4',
    stock: 30,
    reviews: [
       { id: 'r7', author: 'Beatriz R.', rating: 5, comment: 'Qualidade impecável, vale cada centavo.', date: '2023-09-20' },
    ],
  },
  {
    id: '5',
    name: 'Vela Aromática de Soja',
    description: 'Relaxe com esta vela de cera de soja com aroma de lavanda e camomila. Queima limpa e dura até 40 horas. O recipiente de vidro pode ser reutilizado.',
    price: 59.90,
    category: 'Decoração',
    merchant: 'Aconchego Velas',
    imageId: 'prod_5',
    stock: 40,
    reviews: [
      { id: 'r8', author: 'Fernanda A.', rating: 5, comment: 'O cheiro é maravilhoso e preenche a casa toda.', date: '2023-10-18' },
      { id: 'r9', author: 'Ricardo T.', rating: 4, comment: 'Boa vela, mas o aroma poderia ser um pouco mais forte.', date: '2023-10-19' },
    ],
  },
  {
    id: '6',
    name: 'Barra de Chocolate Gourmet',
    description: 'Chocolate amargo 70% cacau com pedaços de laranja cristalizada. Feito com cacau de origem amazônica e ingredientes naturais. Uma experiência de sabor intensa e sofisticada.',
    price: 22.00,
    category: 'Alimentos & Bebidas',
    merchant: 'Cacau Fino',
    imageId: 'prod_6',
    stock: 80,
    reviews: [],
  },
];

export const orders: Order[] = [
    {
      id: 'ORD-001',
      customerName: 'Carlos Silva',
      items: [
        { id: '1', name: 'Caneca de Cerâmica Artesanal', price: 45.00, quantity: 2, image: 'https://picsum.photos/seed/101/600/400' },
        { id: '3', name: 'Grãos de Café Especial', price: 35.00, quantity: 1, image: 'https://picsum.photos/seed/103/600/400' }
      ],
      total: 125.00,
      status: 'Entregue',
      date: '2023-11-10',
      shippingAddress: 'Rua das Flores, 123, São Paulo, SP'
    },
    {
      id: 'ORD-002',
      customerName: 'Mariana Ferreira',
      items: [
        { id: '2', name: 'Camiseta de Algodão Orgânico', price: 89.90, quantity: 1, image: 'https://picsum.photos/seed/102/600/400' }
      ],
      total: 89.90,
      status: 'Enviado',
      date: '2023-11-12',
      shippingAddress: 'Avenida Principal, 456, Rio de Janeiro, RJ'
    },
    {
      id: 'ORD-003',
      customerName: 'João Vicente',
      items: [
        { id: '5', name: 'Vela Aromática de Soja', price: 59.90, quantity: 3, image: 'https://picsum.photos/seed/105/600/400' }
      ],
      total: 179.70,
      status: 'Processando',
      date: '2023-11-14',
      shippingAddress: 'Praça da Liberdade, 789, Belo Horizonte, MG'
    },
    {
      id: 'ORD-004',
      customerName: 'Ana Pereira',
      items: [
        { id: '4', name: 'Caderno com Capa de Couro', price: 75.00, quantity: 1, image: 'https://picsum.photos/seed/104/600/400' },
        { id: '6', name: 'Barra de Chocolate Gourmet', price: 22.00, quantity: 5, image: 'https://picsum.photos/seed/106/600/400' }
      ],
      total: 185.00,
      status: 'Pendente',
      date: '2023-11-15',
      shippingAddress: 'Travessa dos Artistas, 321, Salvador, BA'
    }
];
