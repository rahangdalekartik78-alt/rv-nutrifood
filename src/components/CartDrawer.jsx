import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import BottleVisual from './BottleVisual';

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  unitPrice,
  onUpdateQty,
  onRemove,
  onClear,
  user,
  onOpenAuth,
}) {
  const totalCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const parsedPrice = parseFloat(String(unitPrice || '').replace(/[^0-9.]/g, ''));
  const hasNumericPrice = !Number.isNaN(parsedPrice) && parsedPrice > 0;
  const subtotal = hasNumericPrice ? (parsedPrice * totalCount).toFixed(2) : null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[70] bg-[#172E1B]/45 backdrop-blur-[3px]"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
            className="fixed top-0 right-0 bottom-0 z-[75] w-full max-w-[440px] bg-[#F7F5EF] shadow-[-20px_0_60px_rgba(23,46,27,0.16)] flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#224227]/12 flex items-center justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#5F8743] font-medium">
                  Your Bag
                </p>
                <h2 className="font-display text-2xl text-[#224227] leading-tight">
                  RV Nutrifood Selection ({totalCount})
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close cart"
                className="p-2 rounded-full hover:bg-[#224227]/8 text-[#292D28] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-24 h-28 mb-5 opacity-80">
                    <BottleVisual size="sm" compact />
                  </div>
                  <p className="font-display text-2xl text-[#224227] mb-2">
                    Your bag is currently quiet
                  </p>
                  <p className="text-sm text-[#292D28]/65 max-w-[260px] mb-6 leading-relaxed">
                    Add RV Nutrifood 01 to preview the interactive checkout experience.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-6 py-2.5 rounded-full border border-[#224227]/30 text-xs uppercase tracking-[0.12em] text-[#224227] hover:bg-[#224227] hover:text-[#F7F5EF] transition-all cursor-pointer"
                  >
                    Continue Exploring
                  </button>
                </div>
              ) : (
                <ul className="space-y-5">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex gap-4 pb-5 border-b border-[#224227]/10"
                    >
                      <div className="w-20 h-24 rounded-xl bg-[#F0EFE6] flex items-center justify-center shrink-0 p-2">
                        <BottleVisual size="xs" compact />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-display text-xl text-[#224227] leading-snug">
                              {item.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => onRemove(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className="p-1 text-[#292D28]/45 hover:text-[#224227] transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-xs text-[#292D28]/60 mt-0.5">
                            {item.subtitle || 'Herbal Nutrition Supplement'}
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center gap-3 rounded-full border border-[#224227]/20 bg-[#F0EFE6]/60 px-2.5 py-1">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                              aria-label="Decrease quantity"
                              className="p-0.5 text-[#224227] hover:opacity-70 cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-xs font-medium w-4 text-center">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                              aria-label="Increase quantity"
                              className="p-0.5 text-[#224227] hover:opacity-70 cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="text-xs font-mono-tech text-[#292D28]/75">
                            {hasNumericPrice
                              ? `₹${(parsedPrice * item.quantity).toFixed(2)}`
                              : unitPrice || 'Price TBD'}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 bg-[#F0EFE6]/90 border-t border-[#224227]/12 space-y-4">
                <div className="flex items-baseline justify-between text-sm">
                  <span className="text-[#292D28]/70 uppercase tracking-[0.1em] text-[11px]">
                    Estimated Subtotal
                  </span>
                  <span className="font-mono-tech text-[#224227] font-medium">
                    {subtotal ? `₹${subtotal}` : 'Editable Price Placeholder'}
                  </span>
                </div>
                <p className="text-[11px] text-[#292D28]/55 leading-relaxed">
                  Prototype mode: pricing is editable in the Product Detail section. No live payment is processed.
                </p>
                {!user && (
                  <p className="text-[11px] text-[#224227]/80">
                    Have an account?{' '}
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenAuth('login');
                      }}
                      className="underline underline-offset-2 font-medium hover:text-[#5F8743] cursor-pointer"
                    >
                      Sign In
                    </button>{' '}
                    or{' '}
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenAuth('signup');
                      }}
                      className="underline underline-offset-2 font-medium hover:text-[#5F8743] cursor-pointer"
                    >
                      Sign Up
                    </button>
                  </p>
                )}
                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onClear();
                      onClose();
                    }}
                    className="w-full py-3.5 rounded-full bg-[#224227] text-[#F7F5EF] text-xs uppercase tracking-[0.12em] font-medium hover:bg-[#172E1B] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Demo Checkout Complete
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
