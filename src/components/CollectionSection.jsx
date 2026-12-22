import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Check, ArrowUpRight } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import BottleVisual from './BottleVisual';

export default function CollectionSection({ unitPrice, onAddToCart, onViewDetail }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [justAddedId, setJustAddedId] = useState(null);

  const filtered = PRODUCTS.filter((p) => p.categories.includes(activeCategory));

  const handleAdd = (product) => {
    if (product.isDemo) return;
    onAddToCart(product, 1);
    setJustAddedId(product.id);
    setTimeout(() => setJustAddedId(null), 1500);
  };

  return (
    <section id="collection" className="relative py-20 sm:py-28 lg:py-32 px-5 sm:px-8 md:px-10 lg:px-14 bg-[#F7F5EF]">
      <div className="max-w-[1280px] mx-auto">
        {/* Header Row — Form Nutrition inspired clean alignment */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#224227]/12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#5F8743] font-medium mb-3">
              Product Collection
            </p>
            <h2 className="font-display text-[clamp(2.5rem,4.8vw,4.1rem)] leading-[0.98] text-[#224227] font-light">
              Explore Our Collection
            </h2>
            <p className="mt-3 text-base text-[#292D28]/72 font-light">
              Discover the RV Nutrifood range.
            </p>
          </div>

          {/* Interactive Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.12em] font-medium transition-all duration-300 cursor-pointer ${
                    active
                      ? 'bg-[#224227] text-[#F7F5EF] shadow-[0_8px_22px_rgba(34,66,39,0.2)]'
                      : 'bg-[#F0EFE6] text-[#292D28]/75 hover:bg-[#EFF4F2] hover:text-[#224227]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          <AnimatePresence>
            {filtered.map((product) => {
              const added = justAddedId === product.id;
              return (
                <motion.article
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex flex-col w-full rounded-[2rem] bg-[#F0EFE6] overflow-hidden border border-[#224227]/8 hover:border-[#224227]/22 transition-all duration-500 hover:shadow-[0_24px_60px_rgba(34,66,39,0.09)]"
                >
                  {/* Visual Card Stage */}
                  <div className="relative aspect-[4/4.2] flex items-center justify-center p-8 overflow-hidden bg-gradient-to-b from-[#EFF4F2]/60 to-[#EDE8DD]/70">
                    {/* Status badge */}
                    <span
                      className={`absolute top-5 left-5 px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.14em] font-medium ${
                        product.isDemo
                          ? 'bg-[#D8CBB6]/80 text-[#4A3B2B]'
                          : 'bg-[#224227] text-[#F7F5EF]'
                      }`}
                    >
                      {product.badge}
                    </span>

                    {product.isDemo ? (
                      /* Minimalist honest placeholder silhouette for layout demonstration */
                      <div className="flex flex-col items-center justify-center text-center opacity-50 group-hover:opacity-65 transition-opacity">
                        <div className="w-28 h-36 rounded-2xl border border-dashed border-[#224227]/45 bg-[#F7F5EF]/50 flex flex-col items-center justify-center p-4">
                          <span className="font-mono-tech text-[9px] uppercase tracking-[0.16em] text-[#224227]">
                            Preview
                          </span>
                          <span className="font-display text-lg text-[#224227] mt-1 leading-tight">
                            {product.bottleVariant === 'refill' ? 'Refill Slot' : 'Bundle Slot'}
                          </span>
                        </div>
                        <p className="mt-4 text-[10px] uppercase tracking-[0.14em] text-[#292D28]/60">
                          Demo Placeholder Card
                        </p>
                      </div>
                    ) : (
                      <div className="transition-transform duration-700 ease-out group-hover:-translate-y-2 group-hover:scale-[1.04] flex flex-col items-center">
                        <BottleVisual size="md" />
                        <div className="bottle-ground-shadow w-[72%] h-5 -mt-2 rounded-full" />
                      </div>
                    )}

                    {/* Quick Detail button on flagship */}
                    {!product.isDemo && (
                      <button
                        type="button"
                        onClick={() => onViewDetail(product)}
                        className="absolute bottom-5 right-5 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F7F5EF]/90 backdrop-blur-md text-[10px] uppercase tracking-[0.12em] text-[#224227] font-medium opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 cursor-pointer hover:bg-[#224227] hover:text-[#F7F5EF]"
                      >
                        Details
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Card Copy & Actions */}
                  <div className="flex-1 flex flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-2xl sm:text-[1.7rem] text-[#224227] leading-tight">
                          {product.name}
                        </h3>
                        <span className="text-[11px] font-mono-tech text-[#5F8743] shrink-0">
                          {product.isDemo ? 'Demo' : unitPrice || 'Price TBD'}
                        </span>
                      </div>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#292D28]/55 mt-1">
                        {product.subtitle}
                      </p>
                      <p className="mt-3 text-sm text-[#292D28]/72 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-5 border-t border-[#224227]/10 flex items-center gap-3">
                      {product.isDemo ? (
                        <button
                          type="button"
                          disabled
                          className="w-full py-3 rounded-full border border-[#224227]/18 text-[11px] uppercase tracking-[0.12em] text-[#292D28]/45 cursor-not-allowed"
                        >
                          Demo Layout Preview Only
                        </button>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => handleAdd(product)}
                            className={`flex-1 py-3 px-5 rounded-full text-[11px] uppercase tracking-[0.12em] font-medium inline-flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer ${
                              added
                                ? 'bg-[#5F8743] text-[#F7F5EF]'
                                : 'bg-[#224227] text-[#F7F5EF] hover:bg-[#172E1B]'
                            }`}
                          >
                            {added ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                Added to Bag
                              </>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5" />
                                Add to Cart
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => onViewDetail(product)}
                            className="py-3 px-4 rounded-full border border-[#224227]/25 text-[11px] uppercase tracking-[0.12em] text-[#224227] hover:bg-[#224227]/6 transition-colors cursor-pointer"
                          >
                            View
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Honest Transparency Note */}
        <p className="mt-10 text-center text-[11px] text-[#292D28]/55 tracking-wide">
          RV Nutrifood 01 is our featured flagship product. Additional cards are marked as demo placeholders solely to illustrate the collection layout.
        </p>
      </div>
    </section>
  );
}
