import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import { Star, Plus, Minus, ShoppingCart, ShieldCheck, Truck, RefreshCw, ChevronRight, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  // Find the product
  useEffect(() => {
    setLoading(true);
    // Parse integer ID
    const foundProduct = products.find((p) => p.id === parseInt(id));
    
    // Simulate loading for visual excellence
    const timer = setTimeout(() => {
      setProduct(foundProduct);
      setQuantity(1); // Reset quantity selector
      setLoading(false);
    }, 450);

    return () => clearTimeout(timer);
  }, [id]);

  // Find related products (same category, excluding current product)
  const relatedProducts = product
    ? products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)
    : [];

  const handleIncrement = () => {
    if (product && quantity < product.stock) {
      setQuantity((prev) => prev + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 animate-pulse space-y-12">
        {/* Breadcrumb skeleton */}
        <div className="w-1/3 h-5 bg-gray-200 rounded-md"></div>
        {/* Detail grid skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="h-96 bg-gray-200 rounded-3xl"></div>
          <div className="space-y-6">
            <div className="w-1/4 h-6 bg-gray-200 rounded-md"></div>
            <div className="w-3/4 h-10 bg-gray-200 rounded-md"></div>
            <div className="w-1/3 h-6 bg-gray-200 rounded-md"></div>
            <div className="w-full h-24 bg-gray-200 rounded-md"></div>
            <div className="w-1/2 h-12 bg-gray-200 rounded-md"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-6">
        <h2 className="font-display font-extrabold text-3xl text-gray-800">Product Not Found</h2>
        <p className="text-sm text-gray-400 max-w-sm mx-auto">
          The product you are looking for does not exist or has been removed from our catalog.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-bold shadow-md transition-all duration-200"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Store
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
      
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-400 font-medium">
        <Link to="/" className="hover:text-emerald-600 transition-colors">Home</Link>
        <ChevronRight className="w-4 h-4" />
        <Link to="/products" className="hover:text-emerald-600 transition-colors">Products</Link>
        <ChevronRight className="w-4 h-4" />
        <Link to={`/products?category=${encodeURIComponent(product.category)}`} className="hover:text-emerald-600 transition-colors">{product.category}</Link>
        <ChevronRight className="w-4 h-4 text-emerald-600/30" />
        <span className="text-gray-600 font-semibold truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        
        {/* Left: Product Image Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="bg-white border border-emerald-50 rounded-3xl p-6 shadow-sm overflow-hidden flex items-center justify-center max-h-[500px]"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-auto max-h-[440px] object-contain rounded-2xl hover:scale-102 transition-transform duration-300"
          />
        </motion.div>

        {/* Right: Product Details Info */}
        <div className="space-y-6">
          <div className="space-y-3">
            {/* Category */}
            <span className="px-3 py-1 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-full">
              {product.category}
            </span>

            {/* Title */}
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-gray-800 leading-tight my-0">
              {product.name}
            </h1>

            {/* Rating / Review Info */}
            <div className="flex items-center gap-2">
              <div className="flex items-center text-amber-400">
                <Star className="w-4 h-4 fill-current" />
              </div>
              <span className="text-sm font-extrabold text-gray-700">{product.rating}</span>
              <span className="text-sm text-gray-400">({product.reviews} verified customer reviews)</span>
            </div>
          </div>

          {/* Pricing & Unit */}
          <div className="bg-emerald-50/20 border border-emerald-50 rounded-2xl p-4 flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-gray-900">${product.price.toFixed(2)}</span>
            <span className="text-sm font-semibold text-gray-400">/ {product.unit}</span>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h4 className="font-bold text-gray-800 text-sm">Product Description</h4>
            <p className="text-sm text-gray-500 leading-relaxed">{product.description}</p>
          </div>

          {/* Quantity and Actions */}
          <div className="space-y-4 pt-4 border-t border-gray-100">
            {/* Stock status indicator */}
            <div className="flex items-center gap-2 text-sm">
              <span className="font-bold text-gray-700">Availability:</span>
              {product.stock > 0 ? (
                <span className="text-emerald-600 font-bold bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100 text-xs">
                  In Stock ({product.stock} items left)
                </span>
              ) : (
                <span className="text-rose-600 font-bold bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-100 text-xs">
                  Out of Stock
                </span>
              )}
            </div>

            {product.stock > 0 && (
              <div className="flex flex-col sm:flex-row gap-4 items-center">
                {/* Quantity selector */}
                <div className="flex items-center border border-gray-200 rounded-full p-1 w-full sm:w-auto justify-between bg-white shadow-inner">
                  <button
                    onClick={handleDecrement}
                    className="w-10 h-10 rounded-full flex items-center justify-center text-gray-500 hover:bg-emerald-50 hover:text-emerald-700 active:scale-95 transition-all"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center font-bold text-gray-800">{quantity}</span>
                  <button
                    onClick={handleIncrement}
                    disabled={quantity >= product.stock}
                    className="w-10 h-10 rounded-full flex items-center justify-center text-gray-500 hover:bg-emerald-50 hover:text-emerald-700 active:scale-95 transition-all disabled:opacity-50"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Add to Cart button */}
                <button
                  onClick={() => addToCart(product, quantity)}
                  className="flex items-center justify-center gap-2.5 w-full sm:flex-1 py-3.5 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white font-bold rounded-full shadow-lg shadow-emerald-600/10 hover:shadow-emerald-600/25 transition-all duration-300"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add To Basket
                </button>
              </div>
            )}
          </div>

          {/* Bullet highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-gray-100">
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <Truck className="w-4 h-4 text-emerald-600" />
              <span>Free Next-Day Delivery</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>100% Organic Sourcing</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <RefreshCw className="w-4 h-4 text-emerald-600" />
              <span>Freshness Guarantee</span>
            </div>
          </div>

        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="space-y-8 pt-8 border-t border-gray-100">
          <div>
            <h2 className="font-display font-extrabold text-2xl text-gray-800">Related Organic Groceries</h2>
            <p className="text-sm text-gray-400">Customers also viewed these items in {product.category}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relatedProd) => (
              <ProductCard key={relatedProd.id} product={relatedProd} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
