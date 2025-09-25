
export type Category = 'Tortas Doces' | 'Salgados' | 'Frituras' | 'Bebidas';

export interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  category: Category;
  imageUrl: string;
  size?: 'P' | 'M' | 'G';
  unit?: 'kg' | '100 un' | 'un';
}

export interface CartItem {
  productId: number;
  quantity: number;
}
