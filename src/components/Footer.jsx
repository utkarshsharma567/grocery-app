import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Globe, Share2, MessageSquare, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-emerald-50/80 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Footer Top */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white">
                <Leaf className="w-5 h-5" />
              </div>
              <span className="font-display font-extrabold text-xl tracking-tight text-gray-800">
                Fresh<span className="text-emerald-600">Cart</span>
              </span>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed">
              Your one-stop destination for fresh, organic, and handpicked groceries delivered straight to your doorstep.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-9 h-9 rounded-full bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white flex items-center justify-center transition-all duration-300" aria-label="Website">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white flex items-center justify-center transition-all duration-300" aria-label="Share">
                <Share2 className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white flex items-center justify-center transition-all duration-300" aria-label="Messages">
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-gray-800 text-base mb-5">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-sm text-gray-500 hover:text-emerald-600 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/products" className="text-sm text-gray-500 hover:text-emerald-600 transition-colors">Shop Groceries</Link>
              </li>
              <li>
                <Link to="/cart" className="text-sm text-gray-500 hover:text-emerald-600 transition-colors">Shopping Cart</Link>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-500 hover:text-emerald-600 transition-colors">About Us</a>
              </li>
            </ul>
          </div>

          {/* Categories Quick Navigation */}
          <div>
            <h4 className="font-bold text-gray-800 text-base mb-5">Categories</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/products?category=Fruits" className="text-sm text-gray-500 hover:text-emerald-600 transition-colors">Fresh Fruits</Link>
              </li>
              <li>
                <Link to="/products?category=Vegetables" className="text-sm text-gray-500 hover:text-emerald-600 transition-colors">Fresh Vegetables</Link>
              </li>
              <li>
                <Link to="/products?category=Dairy%20%26%20Eggs" className="text-sm text-gray-500 hover:text-emerald-600 transition-colors">Dairy & Eggs</Link>
              </li>
              <li>
                <Link to="/products?category=Beverages" className="text-sm text-gray-500 hover:text-emerald-600 transition-colors">Beverages</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-bold text-gray-800 text-base mb-5">Contact Details</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-500 leading-relaxed">
                  123 Organic Lane, Farmville, FV 56789
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <span className="text-sm text-gray-500">+1 (234) 567-890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <span className="text-sm text-gray-500">support@freshcart.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-100 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-400">
            &copy; {new Date().getFullYear()} FreshCart. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-gray-400">
            <a href="#" className="hover:text-emerald-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-emerald-600 transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
