import React from 'react';
import { products } from '../data';
import ProductCard from './ProductCard';

export default function ProductGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 lg:gap-4 pb-12">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
      {/* Optional: Add some blank skeleton loaders if data was fetching */}
    </div>
  );
}
