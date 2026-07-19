import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Star, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <motion.div
      whileHover={{ y: -6, boxShadow: '0 12px 24px -10px rgba(16, 185, 129, 0.15)' }}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white border border-emerald-50 rounded-2xl p-4 flex flex-col justify-between relative overflow-hidden transition-all duration-300 shadow-sm"
    >
      {/* Category Badge */}
      <span className="absolute top-4 left-4 z-10 px-2.5 py-1 text-xs font-semibold text-emerald-700 bg-emerald-50 rounded-full border border-emerald-100">
        {product.category}
      </span>

      {/* Image Link */}
      <Link to={`/product/${product.id}`} className="block mb-4 overflow-hidden rounded-xl bg-gray-50">
        <motion.img
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.3 }}
          src={product.image}
          alt={product.name}
          className="w-full h-44 object-cover"
          loading="lazy"
        />
      </Link>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          {/* Rating */}
          <div className="flex items-center gap-1 mb-2">
            <div className="flex items-center text-amber-400">
              <Star className="w-3.5 h-3.5 fill-current" />
            </div>
            <span className="text-xs font-bold text-gray-700">{product.rating}</span>
            <span className="text-xs text-gray-400">({product.reviews})</span>
          </div>

          {/* Title */}
          <Link to={`/product/${product.id}`} className="block group">
            <h3 className="font-bold text-gray-800 text-base leading-tight line-clamp-2 group-hover:text-emerald-600 transition-colors duration-200 min-h-[2.5rem]">
              {product.name}
            </h3>
          </Link>

          {/* Unit / Weight */}
          <p className="text-xs font-medium text-gray-400 mt-1 mb-4">{product.unit}</p>
        </div>

        {/* Footer (Price & Add Button) */}
        <div className="flex items-center justify-between mt-auto">
          <div>
            <span className="text-xs font-semibold text-gray-400 block uppercase tracking-wider">Price</span>
            <span className="text-lg font-extrabold text-gray-900">${product.price.toFixed(2)}</span>
          </div>

          <button
            onClick={() => addToCart(product, 1)}
            disabled={product.stock === 0}
            className={`flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 ${
              product.stock === 0
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/10 hover:shadow-emerald-600/25 active:scale-95'
            }`}
            aria-label="Add to cart"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
