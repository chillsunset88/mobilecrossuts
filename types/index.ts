export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category?: string;
  description?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface WishlistItem extends Product {}

export interface Transaction {
  id: string;
  date: string;
  products: CartItem[];
  total: number;
}

export interface User {
  name: string;
  nim: string;
  profileImage: string;
}
