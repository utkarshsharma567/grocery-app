import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingBag, Search, ShoppingCart, User, Menu, X, Leaf } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const { getCartCount } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsOpen(false);
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop Products', path: '/products' },
    { name: 'My Cart', path: '/cart' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-emerald-50/50 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group flex-shrink-0">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/20 group-hover:bg-emerald-700 transition-all duration-300">
              <Leaf className="w-6 h-6" />
            </div>
            <span className="font-display font-extrabold text-2xl tracking-tight text-gray-800 group-hover:text-emerald-600 transition-colors duration-200">
              Fresh<span className="text-emerald-600">Cart</span>
            </span>
          </Link>

          {/* Search bar (Desktop) */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center flex-1 max-w-md relative">
            <input
              type="text"
              placeholder="Search fresh groceries, fruits, organic..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-emerald-50/40 border border-emerald-100 rounded-full py-2.5 pl-5 pr-12 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent focus:bg-white transition-all duration-200"
            />
            <button
              type="submit"
              className="absolute right-1 top-1 bottom-1 px-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full flex items-center justify-center transition-all duration-200"
              aria-label="Search button"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>

          {/* Nav Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `font-medium text-sm transition-colors duration-200 ${
                    isActive 
                      ? 'text-emerald-600 font-semibold' 
                      : 'text-gray-600 hover:text-emerald-600'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Icons & Actions */}
          <div className="flex items-center gap-4">
            {/* Search toggler for small screens */}
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-600 hover:text-emerald-600 rounded-full hover:bg-emerald-50/50 md:hidden transition-colors duration-200"
              aria-label="Toggle search menu"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* User Profile */}
            <button className="hidden sm:flex items-center justify-center p-2 text-gray-600 hover:text-emerald-600 rounded-full hover:bg-emerald-50/50 transition-colors duration-200" aria-label="Profile">
              <User className="w-5.5 h-5.5" />
            </button>

            {/* Cart Icon */}
            <Link 
              to="/cart" 
              className="relative p-2.5 text-gray-700 hover:text-emerald-600 rounded-full hover:bg-emerald-50/50 transition-all duration-300"
              aria-label="Shopping Cart"
            >
              <ShoppingCart className="w-6 h-6" />
              {getCartCount() > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 bg-emerald-600 text-white text-xxs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-sm"
                >
                  {getCartCount()}
                </motion.span>
              )}
            </Link>

            {/* Hamburger menu toggler */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 text-gray-700 hover:text-emerald-600 rounded-full hover:bg-emerald-50/50 transition-colors duration-200"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu & Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-emerald-50 overflow-hidden shadow-inner"
          >
            <div className="px-4 pt-4 pb-6 space-y-4">
              {/* Search Bar (Mobile Only) */}
              <form onSubmit={handleSearch} className="flex md:hidden items-center relative">
                <input
                  type="text"
                  placeholder="Search groceries..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-emerald-50/40 border border-emerald-100 rounded-full py-2.5 pl-5 pr-12 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 px-4 bg-emerald-600 text-white rounded-full flex items-center justify-center"
                >
                  <Search className="w-4 h-4" />
                </button>
              </form>

              {/* Navigation Links */}
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `px-4 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 ${
                        isActive
                          ? 'bg-emerald-50 text-emerald-700 font-bold'
                          : 'text-gray-600 hover:bg-emerald-50/50 hover:text-emerald-600'
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                ))}
                
                {/* Mobile Profile Link */}
                <button className="flex items-center gap-3 px-4 py-2.5 rounded-xl font-medium text-sm text-gray-600 hover:bg-emerald-50/50 hover:text-emerald-600 transition-all duration-200 text-left">
                  <User className="w-5 h-5 text-gray-500" />
                  My Account
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
