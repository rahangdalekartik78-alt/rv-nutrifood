import React from 'react';
import { motion } from 'framer-motion';
import tulsiImg from '../assets/tulsi.jpg';
import gingerImg from '../assets/ginger.jpg';
import neemImg from '../assets/neem.jpg';

const PILLARS = [
  {
    num: '01',
    title: 'Whole Botanical Focus',
    text: 'Centered around four familiar herbs—Tulsi, Ginger, Neem, and Ashwagandha—with calm restraint and transparent presentation.',
  },
  {
    num: '02',
    title: 'Minimal Daily Form',
    text: 'Designed as a quiet daily ritual housed in protective dark amber glass, keeping ingredients uncomplicated and clearly named.',
  },
  {
    num: '03',
    title: 'Honest Craft',
    text: 'No loud jargon or exaggerated promises—just thoughtful botanical storytelling and clean product presentation.',
  },
];

export default function BrandStorySection() {
  return (
    <section
      id="story"
      className="relative py-20 sm:py-28 lg:py-32 px-5 sm:px-8 md:px-10 lg:px-14 bg-[#F7F5EF] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Text */}
          <motion.div
            initial={{ opacity: 0.15, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#5F8743] font-medium mb-4">
              Our Philosophy
            </p>
            <h2 className="font-display text-[clamp(2.5rem,4.6vw,4.1rem)] leading-[1.0] text-[#224227] font-light">
              Rooted in Nature.
              <br />
              <span className="italic">Made for Everyday Life.</span>
            </h2>
            <p className="mt-6 text-base text-[#292D28]/76 leading-relaxed">
              RV Nutrifood was shaped around a simple belief: modern wellness feels best when it stays grounded in familiar botanicals, calm design, and honest presentation.
            </p>

            <div className="mt-10 space-y-7 border-t border-[#224227]/12 pt-8">
              {PILLARS.map((item) => (
                <div key={item.num} className="flex gap-5">
                  <span className="font-mono-tech text-[11px] text-[#5F8743] pt-1 shrink-0">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl text-[#224227] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#292D28]/72 leading-relaxed mt-1">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Asymmetric Editorial Botanical Gallery */}
          <div className="lg:col-span-7 grid grid-cols-12 gap-4 sm:gap-5 items-end">
            <motion.div
              initial={{ opacity: 0.2, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.6 }}
              className="col-span-7 aspect-[4/4.9] rounded-[2rem] overflow-hidden shadow-[0_24px_60px_rgba(34,66,39,0.12)]"
            >
              <img
                src={tulsiImg}
                alt="Fresh Tulsi leaves study"
                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
              />
            </motion.div>

            <div className="col-span-5 flex flex-col gap-4 sm:gap-5">
              <motion.div
                initial={{ opacity: 0.2, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.6, delay: 0.08 }}
                className="aspect-[4/3.6] rounded-[1.75rem] overflow-hidden shadow-[0_20px_50px_rgba(34,66,39,0.1)]"
              >
                <img
                  src={gingerImg}
                  alt="Organic ginger rhizome macro"
                  className="w-full h-full object-cover hover:scale-[1.04] transition-transform duration-700"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0.2, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.6, delay: 0.14 }}
                className="aspect-[4/4.1] rounded-[1.75rem] overflow-hidden shadow-[0_20px_50px_rgba(34,66,39,0.1)]"
              >
                <img
                  src={neemImg}
                  alt="Fresh Neem leaves macro"
                  className="w-full h-full object-cover hover:scale-[1.04] transition-transform duration-700"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
