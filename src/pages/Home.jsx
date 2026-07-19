import React from 'react';
import { Link } from 'react-router-dom';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import { ArrowRight, Sparkles, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  // Get featured products
  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <div className="space-y-16 pb-20">
      
      {/* Hero Section */}
      <section className="relative rounded-3xl overflow-hidden shadow-xl mt-6">
        {/* Background Image */}
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542838132-92c53300491e?w=1600&auto=format&fit=crop&q=80')" }}>
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/90 via-emerald-900/70 to-transparent"></div>
        </div>

        {/* Content */}
        <div className="relative max-w-2xl mx-auto lg:mx-0 px-8 py-20 sm:py-24 lg:px-16 text-white space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/20 border border-emerald-400/30 rounded-full text-emerald-300 text-xs font-semibold uppercase tracking-wider"
          >
            <Sparkles className="w-3.5 h-3.5" />
            100% Organic & Fresh
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-tight text-white"
          >
            Fresh Groceries <br />
            <span className="text-emerald-400">Delivered To Your</span> Door
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-emerald-100/80 text-base sm:text-lg max-w-md"
          >
            Sourced directly from local sustainable farms. Experience rich taste and peak nutritional values daily.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="pt-4"
          >
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-bold rounded-full shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/35 transition-all duration-300"
            >
              Shop Collection
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Categories Grid Section */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col sm:flex-row items-baseline justify-between mb-8 gap-2">
          <div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-gray-800">
              Browse Categories
            </h2>
            <p className="text-sm text-gray-400">Explore fresh picks sorted just for you</p>
          </div>
          <Link to="/products" className="text-emerald-600 hover:text-emerald-700 font-bold text-sm flex items-center gap-1 group">
            View All Products
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4"
        >
          {categories.map((cat) => (
            <motion.div key={cat.name} variants={itemVariants}>
              <Link
                to={`/products?category=${encodeURIComponent(cat.name)}`}
                className="flex flex-col items-center p-5 rounded-2xl bg-white border border-emerald-50/50 shadow-sm hover:border-emerald-200 hover:shadow-md hover:shadow-emerald-500/5 group text-center transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-emerald-50 group-hover:bg-emerald-600 flex items-center justify-center text-emerald-700 group-hover:text-white transition-all duration-300 mb-3">
                  <span className="font-semibold text-sm">
                    {cat.name.slice(0, 2)}
                  </span>
                </div>
                <span className="font-bold text-gray-700 text-sm group-hover:text-emerald-600 transition-colors duration-200">
                  {cat.name}
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Promos / Highlights */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-7xl mx-auto px-4">
        {/* Promo 1 */}
        <div className="bg-emerald-900 rounded-3xl p-8 text-white relative overflow-hidden flex flex-col justify-between min-h-[220px] shadow-lg">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-800/40 rounded-full blur-2xl"></div>
          <div>
            <span className="text-emerald-300 text-xs font-extrabold uppercase tracking-wider block mb-2">Deal of the Week</span>
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl mb-2">Save 20% on Fresh Organic Berries</h3>
            <p className="text-emerald-100/70 text-sm max-w-xs">Upgrade your morning breakfast bowl with antioxidant-packed fresh strawberries.</p>
          </div>
          <div className="mt-6">
            <Link to="/products?category=Fruits" className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-300 hover:text-emerald-200 group">
              Shop Berries
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Promo 2 */}
        <div className="bg-amber-900 rounded-3xl p-8 text-white relative overflow-hidden flex flex-col justify-between min-h-[220px] shadow-lg">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-800/40 rounded-full blur-2xl"></div>
          <div>
            <span className="text-amber-300 text-xs font-extrabold uppercase tracking-wider block mb-2">Artisanal Bakery</span>
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl mb-2">Fresh Sourdough Bread Daily</h3>
            <p className="text-amber-100/70 text-sm max-w-xs">Stone-baked artisanal crusts with 100% natural yeast cultures.</p>
          </div>
          <div className="mt-6">
            <Link to="/products?category=Bakery" className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-300 hover:text-amber-200 group">
              Explore Bakery
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-lg mx-auto mb-10 space-y-2">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-gray-800">
            Featured Organic Products
          </h2>
          <p className="text-sm text-gray-400">
            Handpicked premium selections with 5-star customer ratings
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Value Propositions */}
      <section className="max-w-7xl mx-auto px-4 py-8 bg-emerald-50/20 border border-emerald-50/50 rounded-3xl">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center p-4 space-y-2">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-emerald-600 shadow-sm border border-emerald-50">
              <Truck className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-gray-800">Free Home Delivery</h4>
            <p className="text-xs text-gray-400 max-w-xs">On all grocery orders above $35 delivered safely to your door.</p>
          </div>

          <div className="flex flex-col items-center p-4 space-y-2">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-emerald-600 shadow-sm border border-emerald-50">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-gray-800">100% Secure Checkout</h4>
            <p className="text-xs text-gray-400 max-w-xs">Payments are processed using bank-grade 256-bit SSL encryptions.</p>
          </div>

          <div className="flex flex-col items-center p-4 space-y-2">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-emerald-600 shadow-sm border border-emerald-50">
              <RotateCcw className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-gray-800">Easy Returns Policy</h4>
            <p className="text-xs text-gray-400 max-w-xs">Not satisfied with freshness? Request instant credit refunds.</p>
          </div>
        </div>
      </section>

    </div>
  );
}
