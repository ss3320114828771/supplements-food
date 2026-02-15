'use client';

import { Product } from '@/lib/data';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  // Calculate discount percentage safely
  const discountPercentage = product.originalPrice > 0 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="group relative bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20 hover:-translate-y-2">
      
      {/* Badge (e.g., Best Seller, New) */}
      {product.badge && (
        <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold shadow-lg">
          {product.badge}
        </div>
      )}

      {/* Image Section */}
      <div className="relative aspect-square overflow-hidden">
        {/* Using standard img tag for compatibility */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

        {/* Quick Add Button - Appears on Hover */}
        <button 
          onClick={() => alert(`Added ${product.name} to cart!`)}
          className="absolute bottom-4 left-4 right-4 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/30 active:scale-95"
        >
          Add to Cart
        </button>
      </div>

      {/* Content Section */}
      <div className="p-6">
        <span className="text-xs text-purple-400 font-semibold uppercase tracking-wider">
          {product.category}
        </span>
        
        <h3 className="text-lg font-bold text-white mt-1 mb-2 truncate group-hover:text-purple-300 transition-colors">
          {product.name}
        </h3>
        
        <p className="text-gray-400 text-sm mb-4 line-clamp-2 h-10">
          {product.description}
        </p>

        {/* Price and Discount Section */}
        <div className="flex items-end justify-between mt-auto">
          <div className="flex flex-col">
            <span className="text-2xl font-black text-white">
              Rs. {product.price.toLocaleString()}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-sm text-gray-500 line-through">
                Rs. {product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
          
          {discountPercentage > 0 && (
            <span className="px-3 py-1 rounded-lg bg-green-500/20 text-green-400 text-xs font-bold border border-green-500/30">
              {discountPercentage}% OFF
            </span>
          )}
        </div>
      </div>
    </div>
  );
}