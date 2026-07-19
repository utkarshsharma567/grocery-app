import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  // Initialize cart from localStorage
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem('grocery_cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error("Error reading cart from localStorage", error);
      return [];
    }
  });

  // Toast notifications state
  const [toast, setToast] = useState({
    show: false,
    message: '',
    type: 'success', // 'success' | 'info' | 'warning'
  });

  // Sync cart with localStorage
  useEffect(() => {
    localStorage.setItem('grocery_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Trigger toast helper
  const triggerToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    // Auto hide after 3 seconds
    const timer = setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 3000);
    return () => clearTimeout(timer);
  };

  // Add to cart
  const addToCart = (product, quantity = 1) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);

      if (existingItem) {
        // Calculate new quantity without exceeding stock
        const newQty = existingItem.quantity + quantity;
        if (newQty > product.stock) {
          triggerToast(`Cannot add more. Only ${product.stock} items left in stock.`, 'warning');
          return prevItems.map((item) =>
            item.id === product.id ? { ...item, quantity: product.stock } : item
          );
        }
        triggerToast(`Updated ${product.name} quantity in cart!`, 'success');
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, quantity: newQty } : item
        );
      }

      // If new item, add to cart
      if (quantity > product.stock) {
        triggerToast(`Only ${product.stock} items left in stock. Added max available.`, 'warning');
        return [...prevItems, { ...product, quantity: product.stock }];
      }

      triggerToast(`${product.name} added to cart!`, 'success');
      return [...prevItems, { ...product, quantity }];
    });
  };

  // Remove from cart
  const removeFromCart = (productId) => {
    const itemToRemove = cartItems.find((item) => item.id === productId);
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
    if (itemToRemove) {
      triggerToast(`${itemToRemove.name} removed from cart.`, 'info');
    }
  };

  // Update quantity
  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) => {
        if (item.id === productId) {
          if (quantity > item.stock) {
            triggerToast(`Only ${item.stock} items left in stock.`, 'warning');
            return { ...item, quantity: item.stock };
          }
          return { ...item, quantity };
        }
        return item;
      })
    );
  };

  // Clear cart
  const clearCart = () => {
    setCartItems([]);
    triggerToast("Cart cleared.", "info");
  };

  // Calculations
  const getSubtotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const getCartCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        toast,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getSubtotal,
        getCartCount,
        triggerToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
