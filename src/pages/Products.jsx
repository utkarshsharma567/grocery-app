import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import SkeletonLoader from '../components/SkeletonLoader';
import { Search, SlidersHorizontal, ArrowUpDown, X, HelpCircle, Inbox } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || 'All';
  const searchParam = searchParams.get('search') || '';

  // Local state for UI controls
  const [searchTerm, setSearchTerm] = useState(searchParam);
  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [sortBy, setSortBy] = useState('default');
  const [priceRange, setPriceRange] = useState(15); // Max price is $15 in mock data
  const [isLoading, setIsLoading] = useState(true);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Sync state if URL changes
  useEffect(() => {
    setSelectedCategory(categoryParam);
  }, [categoryParam]);

  useEffect(() => {
    setSearchTerm(searchParam);
  }, [searchParam]);

  // Simulate skeleton loading on filter changes
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [selectedCategory, searchTerm, sortBy, priceRange]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by Search Query
    if (searchTerm) {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by Category
    if (selectedCategory && selectedCategory !== 'All') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Filter by Price Range
    result = result.filter((p) => p.price <= priceRange);

    // Sorting logic
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [selectedCategory, searchTerm, sortBy, priceRange]);

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setSortBy('default');
    setPriceRange(15);
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Title Header */}
      <div className="mb-8">
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-gray-800 tracking-tight my-0">
          Our Groceries Store
        </h1>
        <p className="text-sm text-gray-400 mt-1">Shop premium organic vegetables, dairy, snacks & fresh beverages.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar Filter Panel (Desktop) */}
        <aside className="hidden lg:block w-64 flex-shrink-0 space-y-8">
          
          {/* Category Filter */}
          <div className="bg-white rounded-2xl p-6 border border-emerald-50 shadow-sm space-y-4">
            <h3 className="font-bold text-gray-800 text-base">Categories</h3>
            <div className="flex flex-col gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => {
                    setSelectedCategory(cat.name);
                    setSearchParams(cat.name === 'All' ? {} : { category: cat.name });
                  }}
                  className={`w-full text-left px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                    selectedCategory === cat.name
                      ? 'bg-emerald-600 text-white font-semibold'
                      : 'text-gray-600 hover:bg-emerald-50/50 hover:text-emerald-700'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="bg-white rounded-2xl p-6 border border-emerald-50 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-gray-800 text-base">Max Price</h3>
              <span className="text-sm font-bold text-emerald-600">${priceRange.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="1.5"
              max="15"
              step="0.5"
              value={priceRange}
              onChange={(e) => setPriceRange(parseFloat(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer h-1.5 bg-emerald-100 rounded-lg"
            />
            <div className="flex justify-between text-xs text-gray-400">
              <span>$1.50</span>
              <span>$15.00</span>
            </div>
          </div>

          {/* Reset Action */}
          <button
            onClick={handleResetFilters}
            className="w-full py-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold rounded-xl text-sm transition-all"
          >
            Clear All Filters
          </button>
        </aside>

        {/* Products Main View */}
        <div className="flex-1 space-y-6">
          
          {/* Controls Bar (Search, Sorting, Mobile Filter Toggler) */}
          <div className="bg-white rounded-2xl p-4 border border-emerald-50 shadow-sm flex flex-col sm:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search within store..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-emerald-50/20 border border-emerald-100/80 rounded-xl text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
              />
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              {/* Mobile Filter Button */}
              <button
                onClick={() => setShowMobileFilters(true)}
                className="lg:hidden flex items-center justify-center gap-1.5 px-4 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-100 rounded-xl text-sm font-semibold transition-all"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </button>

              {/* Sorting Selection */}
              <div className="relative flex items-center gap-1 w-full sm:w-auto">
                <ArrowUpDown className="text-gray-400 w-4 h-4 absolute left-3 pointer-events-none" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="pl-9 pr-8 py-2 w-full sm:w-auto bg-emerald-50/20 border border-emerald-100/80 rounded-xl text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer appearance-none"
                >
                  <option value="default">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>
          </div>

          {/* Active filter tags */}
          {(selectedCategory !== 'All' || searchTerm || priceRange < 15) && (
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-xs text-gray-400">Active filters:</span>
              {selectedCategory !== 'All' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full">
                  {selectedCategory}
                  <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedCategory('All')} />
                </span>
              )}
              {searchTerm && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full">
                  "{searchTerm}"
                  <X className="w-3 h-3 cursor-pointer" onClick={() => setSearchTerm('')} />
                </span>
              )}
              {priceRange < 15 && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full">
                  Max ${priceRange}
                  <X className="w-3 h-3 cursor-pointer" onClick={() => setPriceRange(15)} />
                </span>
              )}
            </div>
          )}

          {/* Grid of items */}
          {isLoading ? (
            <SkeletonLoader count={6} />
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            /* Empty State */
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-3xl p-12 text-center border border-emerald-50 shadow-sm space-y-4 max-w-md mx-auto mt-12"
            >
              <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mx-auto">
                <Inbox className="w-8 h-8" />
              </div>
              <h3 className="font-display font-extrabold text-xl text-gray-800">No Groceries Found</h3>
              <p className="text-sm text-gray-400 max-w-xs mx-auto">
                We couldn't find any products matching your search criteria. Try modifying your filter values or terms.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-bold text-sm shadow-md transition-all duration-200"
              >
                Reset Store Filters
              </button>
            </motion.div>
          )}
        </div>

      </div>

      {/* Mobile Drawer (AnimatePresence slideout) */}
      <AnimatePresence>
        {showMobileFilters && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMobileFilters(false)}
              className="fixed inset-0 z-50 bg-black"
            ></motion.div>

            {/* Sidebar drawer content */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-80 bg-white shadow-2xl p-6 flex flex-col justify-between overflow-y-auto"
            >
              <div className="space-y-8">
                <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                  <h3 className="font-display font-bold text-xl text-gray-800">Filter Groceries</h3>
                  <button
                    onClick={() => setShowMobileFilters(false)}
                    className="p-1 rounded-full hover:bg-gray-100 text-gray-400"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Categories */}
                <div className="space-y-3">
                  <h4 className="font-bold text-gray-700 text-sm">Categories</h4>
                  <div className="flex flex-col gap-1.5">
                    {categories.map((cat) => (
                      <button
                        key={cat.name}
                        onClick={() => {
                          setSelectedCategory(cat.name);
                          setSearchParams(cat.name === 'All' ? {} : { category: cat.name });
                          setShowMobileFilters(false);
                        }}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                          selectedCategory === cat.name
                            ? 'bg-emerald-600 text-white'
                            : 'text-gray-600 hover:bg-emerald-50'
                        }`}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <h4 className="font-bold text-gray-700 text-sm">Max Price</h4>
                    <span className="text-sm font-bold text-emerald-600">${priceRange.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="1.5"
                    max="15"
                    step="0.5"
                    value={priceRange}
                    onChange={(e) => setPriceRange(parseFloat(e.target.value))}
                    className="w-full accent-emerald-600 cursor-pointer h-1.5 bg-emerald-100 rounded-lg"
                  />
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>$1.50</span>
                    <span>$15.00</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-6 border-t border-gray-100 space-y-3">
                <button
                  onClick={() => {
                    handleResetFilters();
                    setShowMobileFilters(false);
                  }}
                  className="w-full py-3 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-xl font-bold text-sm"
                >
                  Clear Filters
                </button>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="w-full py-3 bg-emerald-600 text-white hover:bg-emerald-700 rounded-xl font-bold text-sm"
                >
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
