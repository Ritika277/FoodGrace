export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  inStock: boolean;
  rating: number;
  unit: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}