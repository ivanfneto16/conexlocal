export type Review = {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  merchant: string;
  imageId: string;
  stock: number;
  reviews: Review[];
};

export type CartItem = {
  id: string;
  name:string;
  price: number;
  quantity: number;
  image: string;
};

export type Order = {
  id: string;
  customerName: string;
  items: CartItem[];
  total: number;
  status: 'Pendente' | 'Processando' | 'Enviado' | 'Entregue' | 'Cancelado';
  date: string;
  shippingAddress: string;
};
