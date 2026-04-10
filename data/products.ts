import { Product } from '@/types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Product 1',
    price: 19000,
    image: 'https://via.placeholder.com/200/2d2d2d/ffffff?text=Product1',
    category: 'Electronics',
    description: 'High quality product 1',
  },
  {
    id: '2',
    name: 'Product 2',
    price: 19000,
    image: 'https://via.placeholder.com/200/2d2d2d/ffffff?text=Product2',
    category: 'Electronics',
    description: 'Premium product 2',
  },
  {
    id: '3',
    name: 'Product 3',
    price: 15000,
    image: 'https://via.placeholder.com/200/2d2d2d/ffffff?text=Product3',
    category: 'Accessories',
    description: 'Quality product 3',
  },
  {
    id: '4',
    name: 'Product 4',
    price: 25000,
    image: 'https://via.placeholder.com/200/2d2d2d/ffffff?text=Product4',
    category: 'Electronics',
    description: 'Advanced product 4',
  },
  {
    id: '5',
    name: 'Product 5',
    price: 22000,
    image: 'https://via.placeholder.com/200/2d2d2d/ffffff?text=Product5',
    category: 'Accessories',
    description: 'Stylish product 5',
  },
  {
    id: '6',
    name: 'Product 6',
    price: 30000,
    image: 'https://via.placeholder.com/200/2d2d2d/ffffff?text=Product6',
    category: 'Premium',
    description: 'Exclusive product 6',
  },
];

// Additional featured products for carousel
export const FEATURED_PRODUCTS: Product[] = PRODUCTS;
