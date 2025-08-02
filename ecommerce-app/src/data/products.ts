export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Classic T-Shirt',
    description: 'A comfortable and stylish classic t-shirt.',
    price: 20,
    image: 'https://via.placeholder.com/150',
  },
  {
    id: 2,
    name: 'Black Jeans',
    description: 'A pair of durable and fashionable black jeans.',
    price: 50,
    image: 'https://via.placeholder.com/150',
  },
  {
    id: 3,
    name: 'Running Shoes',
    description: 'High-performance running shoes for your daily workout.',
    price: 80,
    image: 'https://via.placeholder.com/150',
  },
  {
    id: 4,
    name: 'Leather Jacket',
    description: 'A stylish leather jacket to complete your look.',
    price: 150,
    image: 'https://via.placeholder.com/150',
  },
];
