import React from 'react';
import rvLogoLight from '../assets/rv-logo-light.png';

export default function Footer() {
  return (
    <footer className="bg-[#172E1B] text-[#F7F5EF] pt-16 sm:pt-20 pb-10 px-5 sm:px-8 md:px-10 lg:px-14">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#F7F5EF]/12">
          {/* Brand Column with Exact Light Transparent Logo (gold ribbon preserved!) */}
          <div className="md:col-span-5">
            <img
              src={rvLogoLight}
              alt="RV Nutrifoods"
              className="h-14 w-auto object-contain mb-6"
            />
            <p className="text-sm text-[#DCE6D6]/75 max-w-[340px] leading-relaxed font-light">
              Four botanical ingredients—Tulsi, Ginger, Neem, and Ashwagandha—thoughtfully brought together for everyday living.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#DFBC6E] mb-4 font-medium">
              Explore
            </p>
            <ul className="space-y-3 text-sm text-[#DCE6D6]/80">
              <li><a href="#hero" className="hover:text-[#F7F5EF] transition-colors">Home</a></li>
              <li><a href="#ingredients" className="hover:text-[#F7F5EF] transition-colors">Our Ingredients</a></li>
              <li><a href="#collection" className="hover:text-[#F7F5EF] transition-colors">Collection</a></li>
              <li><a href="#product-detail" className="hover:text-[#F7F5EF] transition-colors">RV Nutrifood 01</a></li>
              <li><a href="#story" className="hover:text-[#F7F5EF] transition-colors">Our Story</a></li>
            </ul>
          </div>

          {/* Four Botanicals */}
          <div className="md:col-span-2">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#DFBC6E] mb-4 font-medium">
              Botanicals
            </p>
            <ul className="space-y-3 text-sm text-[#DCE6D6]/80">
              <li>Tulsi</li>
              <li>Ginger</li>
              <li>Neem</li>
              <li>Ashwagandha</li>
            </ul>
          </div>

          {/* Contact / Notes */}
          <div className="md:col-span-3">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#DFBC6E] mb-4 font-medium">
              Prototype Note
            </p>
            <p className="text-xs text-[#DCE6D6]/68 leading-relaxed">
              Interactive frontend launch prototype for RV Nutrifood. No live orders, fabricated claims, or unverified pricing are published.
            </p>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#DCE6D6]/55">
          <p>&copy; {new Date().getFullYear()} RV Nutrifood. All rights reserved.</p>
          <p className="uppercase tracking-[0.16em]">Herbal Nutrition Supplement</p>
        </div>
      </div>
    </footer>
  );
}
