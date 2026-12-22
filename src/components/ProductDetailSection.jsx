import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Minus, Check, Pencil } from 'lucide-react';
import BottleVisual from './BottleVisual';
import CapsuleGraphic from './CapsuleGraphic';
import { PRODUCTS } from '../data/products';

const flagship = PRODUCTS[0];

export default function ProductDetailSection({ unitPrice, onChangeUnitPrice, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);
  const [editingPrice, setEditingPrice] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
    setTilt({ x, y });
  };

  const handleAdd = () => {
    onAddToCart(flagship, quantity);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1600);
  };

  return (
    <section
      id="product-detail"
      className="relative py-20 sm:py-28 lg:py-32 px-5 sm:px-8 md:px-10 lg:px-14 bg-[#F0EFE6] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-14">
        {/* Left: Large Interactive Product Showcase */}
        <div className="lg:col-span-6">
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            className="relative aspect-[4/4.6] rounded-[2.25rem] flex items-center justify-center p-10 overflow-hidden shadow-[0_32px_80px_rgba(34,66,39,0.1)] border border-[#224227]/8"
            style={{
              background:
                'radial-gradient(circle at 48% 42%, #FAF9F4 0%, #EFF4F2 56%, #E5E3D8 100%)',
              perspective: 1100,
            }}
          >
            {/* Subtle corner index */}
            <span className="absolute top-6 left-7 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#224227]/55">
              RV-01 · Studio View
            </span>

            <span className="absolute bottom-6 left-7 text-[10px] uppercase tracking-[0.14em] text-[#292D28]/45">
              Move cursor to tilt
            </span>

            {/* Floating depth capsules */}
            <CapsuleGraphic
              size="sm"
              fillColor="olive"
              rotation={-22}
              className="hidden sm:block absolute left-10 top-[34%] opacity-85"
              style={{
                transform: `translate(${tilt.x * -1.4}px, ${tilt.y * -1.1}px) rotate(-22deg)`,
                transition: 'transform 0.25s ease-out',
              }}
            />
            <CapsuleGraphic
              size="xs"
              fillColor="golden"
              rotation={28}
              className="hidden sm:block absolute right-12 bottom-[28%] opacity-85"
              style={{
                transform: `translate(${tilt.x * 1.6}px, ${tilt.y * 1.3}px) rotate(28deg)`,
                transition: 'transform 0.25s ease-out',
              }}
            />

            <div
              className="flex flex-col items-center will-change-transform"
              style={{
                transform: `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
                transition: 'transform 0.25s ease-out',
              }}
            >
              <BottleVisual size="lg" className="!w-[185px] sm:!w-[225px] lg:!w-[260px]" />
              <div className="bottle-ground-shadow w-[68%] h-7 -mt-3 rounded-full" />
            </div>
          </div>
        </div>

        {/* Right: Clean Two-Column Product Information */}
        <motion.div
          initial={{ opacity: 0.15, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#5F8743] font-medium">
            Herbal Nutrition Supplement
          </p>

          <h2 className="font-display text-[clamp(2.8rem,5vw,4.4rem)] leading-[0.98] text-[#224227] font-light mt-2">
            RV Nutrifood <span className="italic text-[#172E1B]">01</span>
          </h2>

          <p className="mt-5 text-base text-[#292D28]/78 leading-relaxed max-w-[520px]">
            {flagship.description}
          </p>

          {/* Four Ingredients Pill Row */}
          <div className="mt-7">
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#292D28]/55 mb-3">
              Four Featured Botanicals
            </p>
            <div className="flex flex-wrap gap-2">
              {flagship.ingredients.map((herb, i) => (
                <span
                  key={herb}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F7F5EF] border border-[#224227]/12 text-xs text-[#224227] font-medium"
                >
                  <span className="font-mono-tech text-[10px] text-[#5F8743]">0{i + 1}</span>
                  {herb}
                </span>
              ))}
            </div>
          </div>

          {/* Product Spec Grid */}
          <div className="mt-8 border-t border-b border-[#224227]/12 divide-y divide-[#224227]/8">
            {flagship.details.map((row) => (
              <div
                key={row.label}
                className="py-3.5 flex items-center justify-between gap-4 text-sm"
              >
                <span className="text-[#292D28]/60">{row.label}</span>
                <span className="text-[#224227] font-medium text-right">{row.value}</span>
              </div>
            ))}
          </div>

          {/* Editable Price Placeholder */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#292D28]/55 mb-1">
                Unit Price (Editable Placeholder)
              </p>
              {editingPrice ? (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={unitPrice}
                    onChange={(e) => onChangeUnitPrice(e.target.value)}
                    onBlur={() => setEditingPrice(false)}
                    onKeyDown={(e) => e.key === 'Enter' && setEditingPrice(false)}
                    placeholder="e.g. ₹899"
                    autoFocus
                    className="w-40 px-3 py-1.5 rounded-lg bg-[#F7F5EF] border border-[#224227]/35 font-mono-tech text-base text-[#224227] focus:outline-none focus:ring-2 focus:ring-[#5F8743]/40"
                  />
                  <button
                    type="button"
                    onClick={() => setEditingPrice(false)}
                    className="text-xs text-[#224227] underline cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setEditingPrice(true)}
                  className="inline-flex items-center gap-2.5 group cursor-pointer"
                  title="Click to edit price placeholder"
                >
                  <span className="font-mono-tech text-2xl text-[#224227]">
                    {unitPrice || '₹ —'}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.12em] text-[#5F8743] opacity-75 group-hover:opacity-100">
                    <Pencil className="w-3 h-3" />
                    Edit
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Quantity + Add to Cart Controls */}
          <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <div className="inline-flex items-center justify-between sm:justify-center gap-5 px-5 py-3.5 rounded-full bg-[#F7F5EF] border border-[#224227]/20">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="p-1 text-[#224227] hover:opacity-65 cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-mono-tech text-sm font-medium w-6 text-center text-[#224227]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                aria-label="Increase quantity"
                className="p-1 text-[#224227] hover:opacity-65 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className={`flex-1 py-4 px-8 rounded-full text-[12px] uppercase tracking-[0.14em] font-medium inline-flex items-center justify-center gap-2.5 transition-all duration-300 shadow-[0_14px_34px_rgba(34,66,39,0.2)] cursor-pointer ${
                addedFeedback
                  ? 'bg-[#5F8743] text-[#F7F5EF]'
                  : 'bg-[#224227] text-[#F7F5EF] hover:bg-[#172E1B]'
              }`}
            >
              {addedFeedback ? (
                <>
                  <Check className="w-4 h-4" />
                  Added {quantity} to Bag
                </>
              ) : (
                <>
                  Add to Cart — RV Nutrifood 01
                </>
              )}
            </button>
          </div>

          <p className="mt-4 text-[11px] text-[#292D28]/52 leading-relaxed">
            Bottle imagery currently uses a temporary dark-amber vessel with your exact RV Nutrifoods logo—ready for instant swap once the original high-resolution bottle photograph is uploaded.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
