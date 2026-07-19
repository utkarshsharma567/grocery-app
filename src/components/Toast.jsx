import React, { useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { CheckCircle, AlertTriangle, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Toast() {
  const { toast, triggerToast } = useCart();

  const getToastStyles = () => {
    switch (toast.type) {
      case 'warning':
        return {
          bg: 'bg-amber-50 border-amber-200',
          text: 'text-amber-800',
          icon: <AlertTriangle className="w-5 h-5 text-amber-500" />,
        };
      case 'info':
        return {
          bg: 'bg-blue-50 border-blue-200',
          text: 'text-blue-800',
          icon: <Info className="w-5 h-5 text-blue-500" />,
        };
      case 'success':
      default:
        return {
          bg: 'bg-emerald-50 border-emerald-200',
          text: 'text-emerald-800',
          icon: <CheckCircle className="w-5 h-5 text-emerald-500" />,
        };
    }
  };

  const styles = getToastStyles();

  return (
    <AnimatePresence>
      {toast.show && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl border shadow-lg max-w-sm w-auto ${styles.bg} ${styles.text}`}
        >
          <div className="flex-shrink-0">{styles.icon}</div>
          <p className="text-sm font-medium pr-4">{toast.message}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
