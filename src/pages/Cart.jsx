import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag, CreditCard, Ticket, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Cart() {
  const { cartItems, updateQuantity, removeFromCart, getSubtotal, clearCart, triggerToast } = useCart();
  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0); // decimal rate e.g., 0.20
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);

  const subtotal = getSubtotal();
  
  // Dynamic shipping: Free shipping over $35, otherwise $4.99
  const shippingFee = subtotal > 35 || subtotal === 0 ? 0 : 4.99;
  
  // Tax (estimated 8%)
  const tax = subtotal * 0.08;
  
  // Coupon Discount
  const discountAmount = subtotal * appliedDiscount;
  
  // Grand Total
  const grandTotal = subtotal - discountAmount + shippingFee + tax;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    setCouponError('');
    setCouponSuccess('');
    
    if (couponCode.toUpperCase() === 'FRESH20') {
      setAppliedDiscount(0.2);
      setCouponSuccess('Coupon "FRESH20" applied! 20% discount added.');
      triggerToast('Coupon "FRESH20" applied successfully!', 'success');
    } else if (couponCode.trim() === '') {
      setCouponError('Please enter a coupon code.');
    } else {
      setCouponError('Invalid coupon code. Try "FRESH20".');
    }
  };

  const handleCheckoutSubmit = () => {
    setShowCheckoutModal(true);
  };

  const handleConfirmOrder = () => {
    setShowCheckoutModal(false);
    clearCart();
    setAppliedDiscount(0);
    setCouponCode('');
    setCouponSuccess('');
    triggerToast('Thank you! Your order was placed successfully.', 'success');
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 mx-auto shadow-inner">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h2 className="font-display font-extrabold text-3xl text-gray-800">Your Basket is Empty</h2>
        <p className="text-sm text-gray-400 max-w-xs mx-auto">
          Looks like you haven't added any fresh groceries to your cart yet. Head over to our shop to start filling it up!
        </p>
        <Link
          to="/products"
          className="inline-flex items-center justify-center px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-full shadow-lg shadow-emerald-600/10 transition-all duration-200"
        >
          Go Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Title */}
      <div>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-gray-800 tracking-tight my-0">
          Shopping Basket
        </h1>
        <p className="text-sm text-gray-400 mt-1">Review your selections and process your delivery options.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Left: Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-3xl border border-emerald-50/80 shadow-sm overflow-hidden">
            <div className="divide-y divide-gray-100">
              {cartItems.map((item) => (
                <div key={item.id} className="p-6 flex flex-col sm:flex-row gap-6 items-center justify-between">
                  {/* Product Details info */}
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-2xl bg-gray-50 border border-gray-100 flex-shrink-0"
                    />
                    <div>
                      <span className="text-xxs font-bold uppercase tracking-wider text-emerald-600">{item.category}</span>
                      <h3 className="font-bold text-gray-800 text-base leading-tight mt-0.5">
                        <Link to={`/product/${item.id}`} className="hover:text-emerald-600 transition-colors">
                          {item.name}
                        </Link>
                      </h3>
                      <p className="text-xs text-gray-400 mt-1 font-medium">{item.unit}</p>
                    </div>
                  </div>

                  {/* Quantity and pricing actions */}
                  <div className="flex items-center justify-between sm:justify-end gap-8 w-full sm:w-auto border-t sm:border-t-0 pt-4 sm:pt-0">
                    {/* Quantity selectors */}
                    <div className="flex items-center border border-gray-200 rounded-full p-0.5 bg-gray-50">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 rounded-full flex items-center justify-center text-gray-500 hover:bg-white hover:text-emerald-700 active:scale-95 transition-all"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center font-bold text-sm text-gray-700">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        disabled={item.quantity >= item.stock}
                        className="w-8 h-8 rounded-full flex items-center justify-center text-gray-500 hover:bg-white hover:text-emerald-700 active:scale-95 transition-all disabled:opacity-50"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Price calculation */}
                    <div className="text-right min-w-[70px]">
                      <span className="text-sm font-extrabold text-gray-900 block">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                      <span className="text-xxs font-semibold text-gray-400">${item.price.toFixed(2)} each</span>
                    </div>

                    {/* Trash remove trigger */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-gray-400 hover:text-rose-600 rounded-full hover:bg-rose-50/50 transition-colors duration-200"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Back button */}
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm font-bold text-emerald-600 hover:text-emerald-700 group pl-2"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Continue Shopping
          </Link>
        </div>

        {/* Right: Checkout Pricing Invoice Panel */}
        <div className="space-y-6">
          
          {/* Coupon Code Entry */}
          <div className="bg-white rounded-3xl p-6 border border-emerald-50/80 shadow-sm space-y-4">
            <h3 className="font-bold text-gray-800 text-sm flex items-center gap-1.5">
              <Ticket className="w-4 h-4 text-emerald-600" />
              Promo Code / Coupon
            </h3>
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <input
                type="text"
                placeholder="Enter FRESH20..."
                value={couponCode}
                onChange={(e) => {
                  setCouponCode(e.target.value);
                  setCouponError('');
                }}
                disabled={appliedDiscount > 0}
                className="flex-1 bg-emerald-50/20 border border-emerald-100 rounded-xl px-4 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 uppercase disabled:bg-gray-50 disabled:text-gray-400"
              />
              <button
                type="submit"
                disabled={appliedDiscount > 0}
                className="px-4 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-800/10 disabled:text-emerald-700/60 text-white font-bold rounded-xl text-sm transition-all flex items-center gap-1"
              >
                {appliedDiscount > 0 ? <Check className="w-4 h-4" /> : 'Apply'}
              </button>
            </form>
            {couponError && <p className="text-xs text-rose-600 font-medium">{couponError}</p>}
            {couponSuccess && <p className="text-xs text-emerald-600 font-semibold">{couponSuccess}</p>}
            {appliedDiscount === 0 && (
              <p className="text-xxs text-gray-400 leading-normal">
                Tip: Enter code <span className="font-bold text-emerald-600 bg-emerald-50 px-1 py-0.5 rounded">FRESH20</span> to save 20% on groceries!
              </p>
            )}
          </div>

          {/* Pricing Calculations Sheet */}
          <div className="bg-white rounded-3xl p-6 border border-emerald-50/80 shadow-sm space-y-6">
            <h3 className="font-bold text-gray-800 text-base pb-3 border-b border-gray-100">Order Summary</h3>
            
            <div className="space-y-3.5 text-sm">
              <div className="flex justify-between text-gray-500">
                <span>Subtotal</span>
                <span className="font-bold text-gray-800">${subtotal.toFixed(2)}</span>
              </div>
              
              {appliedDiscount > 0 && (
                <div className="flex justify-between text-emerald-600 font-medium">
                  <span>Coupon Discount (20%)</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between text-gray-500">
                <span>Delivery Charge</span>
                {shippingFee === 0 ? (
                  <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100 text-xs">
                    Free
                  </span>
                ) : (
                  <span className="font-bold text-gray-800">${shippingFee.toFixed(2)}</span>
                )}
              </div>

              {shippingFee > 0 && (
                <div className="bg-emerald-50/30 border border-emerald-50 rounded-xl p-3 text-xxs text-emerald-700/80 leading-normal">
                  Add <span className="font-bold">${(35 - subtotal).toFixed(2)}</span> more to qualify for <span className="font-bold">Free Shipping</span>!
                </div>
              )}

              <div className="flex justify-between text-gray-500">
                <span>Estimated Taxes (8%)</span>
                <span className="font-bold text-gray-800">${tax.toFixed(2)}</span>
              </div>

              <div className="border-t border-gray-100 pt-4 flex justify-between text-gray-800">
                <span className="font-bold text-base">Grand Total</span>
                <span className="font-extrabold text-xl text-gray-900">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Checkout CTA */}
            <button
              onClick={handleCheckoutSubmit}
              className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white font-bold rounded-full shadow-lg shadow-emerald-600/10 hover:shadow-emerald-600/25 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <CreditCard className="w-5 h-5" />
              Proceed To Checkout
            </button>
          </div>

        </div>

      </div>

      {/* Mock Checkout Modal Dialog */}
      <AnimatePresence>
        {showCheckoutModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black"
              onClick={() => setShowCheckoutModal(false)}
            ></motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-white rounded-3xl p-8 max-w-sm w-full text-center space-y-6 shadow-2xl"
            >
              <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mx-auto">
                <Check className="w-8 h-8 stroke-[3]" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display font-extrabold text-2xl text-gray-800">Confirm Order Placement</h3>
                <p className="text-sm text-gray-400 leading-relaxed px-2">
                  You are about to place a mock order for a grand total of <span className="font-bold text-gray-800">${grandTotal.toFixed(2)}</span>.
                </p>
              </div>

              <div className="flex gap-4 pt-2">
                <button
                  onClick={() => setShowCheckoutModal(false)}
                  className="flex-1 py-3 bg-gray-50 text-gray-500 hover:bg-gray-100 rounded-full font-bold text-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmOrder}
                  className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-bold text-sm shadow-md"
                >
                  Place Order
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
