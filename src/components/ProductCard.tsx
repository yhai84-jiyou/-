import React from 'react';
import { Product } from '../data';
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-xl transition-shadow duration-300 overflow-hidden group flex flex-col h-full border border-transparent hover:border-red-100">
      
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden bg-gray-50 flexitems-center justify-center cursor-pointer">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Overlay Add to cart button on desktop */}
        <div className="absolute inset-0 bg-black/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden lg:flex">
           <button className="bg-red-500 text-white p-3 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 hover:bg-red-600">
             <ShoppingCart size={20} />
           </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 flex flex-col flex-1">
        {/* Price Box */}
        <div className="flex items-baseline mb-2">
          <span className="text-red-500 text-sm font-bold mr-0.5">¥</span>
          <span className="text-red-500 text-xl font-extrabold tracking-tight">
            {product.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
          {product.originalPrice && (
            <span className="text-gray-400 text-xs line-through ml-2">
              ¥{product.originalPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-sm text-gray-800 line-clamp-2 leading-snug mb-3 cursor-pointer hover:text-red-500 transition-colors">
          <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded mr-1.5 font-medium align-middle">自营</span>
          {product.name}
        </h3>

        {/* Padding to push following items to bottom */}
        <div className="flex-1"></div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {product.tags.filter(t => t !== '自营').map((tag, i) => (
            <span key={i} className="text-[10px] border border-red-500 text-red-500 px-1 rounded-sm tracking-wide">
              {tag}
            </span>
          ))}
        </div>

        {/* Footer (Sales + Shop) */}
        <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-50 text-[11px] text-gray-400">
          <div className="flex items-center">
             <a href="#" className="hover:text-red-500 flex items-center gap-1 line-clamp-1 max-w-[100px]">
                {product.shop}
             </a>
             <span className="ml-1 text-blue-500 bg-blue-50 px-1 rounded text-[9px]">旗舰店</span>
          </div>
          <span className="shrink-0">{product.sales > 10000 ? `${(product.sales / 10000).toFixed(1)}万+` : product.sales}评价</span>
        </div>
        
        {/* Add to cart mobile button */}
        <button className="w-full mt-3 py-2 border border-red-500 text-red-500 text-sm font-medium rounded-lg lg:hidden flex items-center justify-center gap-2 hover:bg-red-50 transition-colors">
          <ShoppingCart size={16} /> 加入购物车
        </button>
      </div>
    </div>
  );
}
