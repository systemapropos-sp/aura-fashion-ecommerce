import { useEffect, useRef } from 'react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function CartPanel() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, subtotal } = useCart();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[99] bg-void/60 transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeCart}
      />

      {/* Panel */}
      <div
        ref={panelRef}
        className={`fixed top-0 right-0 h-full w-full sm:w-[420px] z-[100] transition-transform duration-500 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ background: 'rgba(244,241,234,0.92)', backdropFilter: 'blur(12px)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 md:p-8 border-b border-obsidian/10">
          <div>
            <h2 className="font-display text-2xl text-obsidian">Your Cart</h2>
            <p className="font-body text-sm text-ash-rose mt-1">
              {items.length} {items.length === 1 ? 'item' : 'items'}
            </p>
          </div>
          <button
            onClick={closeCart}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-obsidian/5 transition-colors group"
          >
            <X size={24} className="text-obsidian group-hover:rotate-90 transition-transform duration-300" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6 md:px-8" style={{ maxHeight: 'calc(100vh - 280px)' }}>
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-20">
              <ShoppingBag size={48} className="text-ash-rose mb-4" />
              <p className="font-display text-xl text-obsidian">Your cart is empty</p>
              <p className="font-body text-sm text-ash-rose mt-2">Explore our collection</p>
              <button
                onClick={closeCart}
                className="mt-6 px-8 py-3 bg-obsidian text-white font-body text-sm font-medium tracking-wider uppercase rounded-lg hover:bg-void transition-colors"
              >
                Shop Now
              </button>
            </div>
          ) : (
            <div className="space-y-0">
              {items.map((item, i) => (
                <div
                  key={`${item.product.id}-${item.color}-${item.size}`}
                  className="flex gap-4 py-5 border-b border-obsidian/10"
                  style={{
                    animation: isOpen ? `slideIn 0.4s ease ${i * 0.08}s both` : 'none',
                  }}
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-[100px] object-cover rounded-lg flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-body text-sm font-medium text-obsidian truncate">
                      {item.product.name}
                    </p>
                    {(item.color || item.size) && (
                      <p className="font-body text-xs text-ash-rose mt-1">
                        {item.color && `Color: ${item.color}`}
                        {item.color && item.size && ' / '}
                        {item.size && `Size: ${item.size}`}
                      </p>
                    )}
                    <p className="font-body text-sm font-medium text-gold mt-1 font-tabular">
                      ${item.product.price.toLocaleString()}
                    </p>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center rounded-full border border-ash-rose hover:bg-blush transition-colors"
                        >
                          <Minus size={14} className="text-obsidian" />
                        </button>
                        <span className="font-body text-sm font-medium w-4 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center rounded-full border border-ash-rose hover:bg-blush transition-colors"
                        >
                          <Plus size={14} className="text-obsidian" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="font-body text-xs text-ash-rose underline hover:text-coral transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 border-t border-obsidian/10 bg-warm-ivory/95">
            <div className="flex items-center justify-between mb-2">
              <span className="font-body text-sm text-ash-rose">Subtotal</span>
              <span className="font-body text-xl font-medium text-obsidian font-tabular">
                ${subtotal.toLocaleString()}
              </span>
            </div>
            <p className="font-body text-xs text-ash-rose">
              Shipping calculated at checkout
            </p>
            <button className="w-full mt-6 py-4 bg-obsidian text-white font-body text-sm font-medium tracking-wider uppercase rounded-lg hover:bg-void transition-colors">
              Checkout
            </button>
            <button
              onClick={closeCart}
              className="w-full mt-4 py-3 font-body text-sm text-ash-rose hover:text-obsidian transition-colors text-center"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </>
  );
}
