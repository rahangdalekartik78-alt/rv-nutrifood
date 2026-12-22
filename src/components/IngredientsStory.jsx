import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { INGREDIENTS } from '../data/products';
import AshwagandhaArt from './AshwagandhaArt';
import tulsiImg from '../assets/tulsi.jpg';
import gingerImg from '../assets/ginger.jpg';
import neemImg from '../assets/neem.jpg';

gsap.registerPlugin(ScrollTrigger);

const IMAGE_MAP = {
  tulsi: tulsiImg,
  ginger: gingerImg,
  neem: neemImg,
};

export default function IngredientsStory() {
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop / Tablet: True pinned scroll-driven botanical film
      mm.add('(min-width: 768px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: '+=320%',
            scrub: 0.75,
            pin: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              const idx = Math.min(3, Math.floor(self.progress * 3.99));
              setActiveIndex(idx);
            },
          },
        });

        triggerRef.current = tl.scrollTrigger;

        // Initial visibility: Ingredient 0 shown, 1..3 hidden below
        gsap.set('.ing-slide-0', { opacity: 1, y: 0, scale: 1 });
        gsap.set('.ing-slide-1, .ing-slide-2, .ing-slide-3', {
          opacity: 0,
          y: 40,
          scale: 1.06,
        });
        gsap.set('.ing-copy-0', { opacity: 1, y: 0 });
        gsap.set('.ing-copy-1, .ing-copy-2, .ing-copy-3', { opacity: 0, y: 28 });

        // Transition 0 -> 1 (Tulsi -> Ginger)
        tl.to(containerRef.current, { backgroundColor: INGREDIENTS[1].bgColor, duration: 1 }, 0.65)
          .to('.ing-slide-0', { opacity: 0, scale: 0.94, y: -32, duration: 0.7 }, 0.65)
          .to('.ing-copy-0', { opacity: 0, y: -24, duration: 0.5 }, 0.65)
          .to('.ing-slide-1', { opacity: 1, scale: 1, y: 0, duration: 0.75 }, 0.9)
          .to('.ing-copy-1', { opacity: 1, y: 0, duration: 0.6 }, 0.95);

        // Transition 1 -> 2 (Ginger -> Neem)
        tl.to(containerRef.current, { backgroundColor: INGREDIENTS[2].bgColor, duration: 1 }, 1.95)
          .to('.ing-slide-1', { opacity: 0, scale: 0.94, y: -32, duration: 0.7 }, 1.95)
          .to('.ing-copy-1', { opacity: 0, y: -24, duration: 0.5 }, 1.95)
          .to('.ing-slide-2', { opacity: 1, scale: 1, y: 0, duration: 0.75 }, 2.2)
          .to('.ing-copy-2', { opacity: 1, y: 0, duration: 0.6 }, 2.25);

        // Transition 2 -> 3 (Neem -> Ashwagandha)
        tl.to(containerRef.current, { backgroundColor: INGREDIENTS[3].bgColor, duration: 1 }, 3.25)
          .to('.ing-slide-2', { opacity: 0, scale: 0.94, y: -32, duration: 0.7 }, 3.25)
          .to('.ing-copy-2', { opacity: 0, y: -24, duration: 0.5 }, 3.25)
          .to('.ing-slide-3', { opacity: 1, scale: 1, y: 0, duration: 0.75 }, 3.5)
          .to('.ing-copy-3', { opacity: 1, y: 0, duration: 0.6 }, 3.55)
          // Brief hold at end before unpinning into Fusion
          .to({}, { duration: 0.65 });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const jumpToIngredient = (idx) => {
    const st = triggerRef.current;
    if (!st) return;
    const progressTargets = [0.02, 0.34, 0.64, 0.92];
    const targetY = st.start + (st.end - st.start) * progressTargets[idx];
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section id="ingredients" className="relative w-full">
      {/* Desktop Pinned Experience */}
      <div
        ref={containerRef}
        className="hidden md:flex relative min-h-[100svh] w-full flex-col justify-center overflow-hidden transition-colors duration-700"
        style={{ backgroundColor: INGREDIENTS[0].bgColor }}
      >
        {/* Top subtle chapter eyebrow */}
        <div className="absolute top-24 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#224227]/70">
          <span className="w-8 h-[1px] bg-[#224227]/30" />
          <span>The Four Botanicals</span>
          <span className="w-8 h-[1px] bg-[#224227]/30" />
        </div>

        <div className="max-w-[1280px] w-full mx-auto px-5 sm:px-8 md:px-10 lg:px-14 grid grid-cols-12 items-center gap-8 lg:gap-12">
          {/* Left Visual Frame Stack */}
          <div className="col-span-6 lg:col-span-6 flex items-center justify-center">
            <div className="relative w-full max-w-[500px] aspect-[4/4.35] rounded-[2rem] overflow-hidden shadow-[0_32px_75px_rgba(34,66,39,0.14)] ring-1 ring-[#224227]/8">
              {INGREDIENTS.map((ing, i) => (
                <div
                  key={ing.id}
                  className={`ing-slide-${i} absolute inset-0 w-full h-full will-change-transform`}
                >
                  {ing.id === 'ashwagandha' ? (
                    <AshwagandhaArt />
                  ) : (
                    <img
                      src={IMAGE_MAP[ing.id]}
                      alt={`${ing.name} (${ing.botanicalName}) macro photograph`}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between px-4 py-2 rounded-full bg-[#F7F5EF]/80 backdrop-blur-md text-[10px] uppercase tracking-[0.14em] text-[#224227]">
                    <span className="font-mono-tech">{ing.index} / 04</span>
                    <span className="italic font-display text-[13px] tracking-normal normal-case">
                      {ing.botanicalName}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Storytelling Copy Stack */}
          <div className="col-span-6 lg:col-span-5 relative min-h-[340px] flex items-center">
            {INGREDIENTS.map((ing, i) => (
              <div
                key={ing.id}
                className={`ing-copy-${i} absolute inset-x-0 will-change-transform ${
                  activeIndex === i ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
              >
                <div className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.18em] text-[#5F8743] font-medium mb-4">
                  <span className="font-mono-tech px-2 py-0.5 rounded bg-[#224227]/8 text-[#224227]">
                    {ing.index}
                  </span>
                  <span>{ing.originTag}</span>
                </div>

                <h2 className="font-display text-[clamp(3.2rem,5.4vw,4.9rem)] leading-[0.95] text-[#224227] font-light tracking-[-0.02em]">
                  {ing.name}
                </h2>

                <p className="font-display italic text-2xl lg:text-3xl text-[#292D28]/78 mt-3">
                  &ldquo;{ing.headline}&rdquo;
                </p>

                <p className="mt-6 text-base text-[#292D28]/75 leading-relaxed max-w-[430px]">
                  {ing.shortDesc}
                </p>

                <div className="mt-8 pt-6 border-t border-[#224227]/12 flex items-center gap-3 text-xs text-[#292D28]/60">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: ing.accentColor }} />
                  <span>{ing.note}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Rightmost Vertical Interactive Step Rail */}
          <div className="hidden lg:flex col-span-1 flex-col items-center gap-4">
            {INGREDIENTS.map((ing, i) => (
              <button
                key={ing.id}
                type="button"
                onClick={() => jumpToIngredient(i)}
                aria-label={`Jump to ${ing.name}`}
                className="group flex flex-col items-center gap-1.5 cursor-pointer py-1"
              >
                <span
                  className={`font-mono-tech text-[10px] transition-colors ${
                    activeIndex === i ? 'text-[#224227] font-semibold' : 'text-[#292D28]/35 group-hover:text-[#224227]/70'
                  }`}
                >
                  {ing.index}
                </span>
                <span
                  className={`w-[2px] rounded-full transition-all duration-500 ${
                    activeIndex === i ? 'h-10 bg-[#224227]' : 'h-4 bg-[#224227]/20 group-hover:bg-[#224227]/50'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Clean Editorial Cards */}
      <div className="md:hidden py-20 px-5 space-y-12 bg-[#F0EFE6]">
        <div className="text-center mb-4">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#5F8743] mb-2">
            The Four Botanicals
          </p>
          <h2 className="font-display text-4xl text-[#224227] font-light">
            Rooted in Whole Ingredients
          </h2>
        </div>

        {INGREDIENTS.map((ing) => (
          <article
            key={ing.id}
            className="rounded-3xl overflow-hidden shadow-[0_18px_45px_rgba(34,66,39,0.08)] border border-[#224227]/8"
            style={{ backgroundColor: ing.bgColor }}
          >
            <div className="aspect-[4/3.6] w-full overflow-hidden">
              {ing.id === 'ashwagandha' ? (
                <AshwagandhaArt />
              ) : (
                <img
                  src={IMAGE_MAP[ing.id]}
                  alt={ing.name}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-[#5F8743] mb-2">
                <span className="font-mono-tech">{ing.index} / 04</span>
                <span className="italic font-display text-sm normal-case text-[#224227]/75">
                  {ing.botanicalName}
                </span>
              </div>
              <h3 className="font-display text-4xl text-[#224227] font-light">{ing.name}</h3>
              <p className="font-display italic text-xl text-[#292D28]/75 mt-1">
                &ldquo;{ing.headline}&rdquo;
              </p>
              <p className="text-sm text-[#292D28]/72 leading-relaxed mt-3">{ing.shortDesc}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
