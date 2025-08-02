import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="border rounded-lg p-4 shadow-md">
      <Link href={`/products/${product.id}`}>
        <div>
          <Image
            src={product.image}
            alt={product.name}
            width={150}
            height={150}
            className="mx-auto"
          />
          <h2 className="text-xl font-bold mt-4">{product.name}</h2>
          <p className="text-gray-600 mt-2">${product.price}</p>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
