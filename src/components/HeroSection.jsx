import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight } from 'lucide-react';
import BottleVisual from './BottleVisual';
import CapsuleGraphic from './CapsuleGraphic';
import heroLeaves from '../assets/hero-leaves.jpg';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({ onDiscover, onExploreIngredients }) {
  const sectionRef = useRef(null);
  const bottleWrapRef = useRef(null);
  const leavesRef = useRef(null);
  const copyRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Gentle cinematic entrance on load
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 1.05,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.from(bottleWrapRef.current, {
        y: 44,
        scale: 0.94,
        opacity: 0,
        duration: 1.25,
        ease: 'power3.out',
        delay: 0.18,
      });

      // Scroll-linked hero transition into the ingredient story
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.85,
        },
      });

      tl.to(
        bottleWrapRef.current,
        {
          y: -90,
          scale: 0.9,
          rotate: -3.5,
          ease: 'none',
        },
        0
      )
        .to(
          leavesRef.current,
          {
            scale: 1.08,
            y: 48,
            ease: 'none',
          },
          0
        )
        .to(
          copyRef.current,
          {
            y: -55,
            opacity: 0.25,
            ease: 'none',
          },
          0
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full flex flex-col justify-center overflow-hidden bg-[#F7F5EF] pt-28 sm:pt-32 lg:pt-36 pb-16 lg:pb-20"
    >
      {/* Ambient botanical radial studio lighting */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 68% 46%, rgba(216, 203, 182, 0.32) 0%, rgba(239, 244, 242, 0.45) 38%, rgba(247, 245, 239, 1) 74%)',
        }}
      />

      {/* Real Studio Leaves Framing Corners (seamlessly multiplied over warm ivory!) */}
      <div ref={leavesRef} className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src={heroLeaves}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover mix-blend-multiply opacity-75 scale-105"
        />
      </div>

      {/* Subtle sculptural botanical ring behind product */}
      <div
        className="hidden lg:block absolute right-[10%] top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-[#224227]/10 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="hidden lg:block absolute right-[14%] top-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full border border-[#C29642]/20 pointer-events-none"
        aria-hidden="true"
      />

      {/* Main Content Grid */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 sm:px-8 md:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
        {/* Left Editorial Typography */}
        <div ref={copyRef} className="lg:col-span-6 xl:col-span-7 text-center lg:text-left order-2 lg:order-1">
          <div className="hero-stagger inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#EFF4F2]/90 border border-[#224227]/12 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5F8743]" />
            <span className="text-[11px] uppercase tracking-[0.18em] text-[#224227] font-medium">
              RV Nutrifood 01 · Herbal Nutrition
            </span>
          </div>

          <h1 className="hero-stagger font-display text-[clamp(2.85rem,6.2vw,5.4rem)] leading-[0.98] tracking-[-0.02em] text-[#224227] font-light">
            Nature&apos;s Goodness.
            <br />
            <span className="italic font-normal text-[#172E1B]">
              Perfectly Encapsulated.
            </span>
          </h1>

          <p className="hero-stagger mt-6 sm:mt-7 text-base sm:text-lg text-[#292D28]/78 max-w-[490px] mx-auto lg:mx-0 leading-relaxed font-light">
            Four botanical ingredients. One thoughtful daily ritual.
          </p>

          <div className="hero-stagger mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <button
              type="button"
              onClick={onDiscover}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#224227] text-[#F7F5EF] text-[12px] uppercase tracking-[0.12em] font-medium hover:bg-[#172E1B] transition-all duration-300 shadow-[0_14px_34px_rgba(34,66,39,0.22)] hover:shadow-[0_18px_42px_rgba(34,66,39,0.3)] cursor-pointer"
            >
              Discover RV Nutrifood
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={onExploreIngredients}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border border-[#224227]/28 text-[#224227] text-[12px] uppercase tracking-[0.12em] font-medium hover:bg-[#224227]/6 transition-all duration-300 cursor-pointer"
            >
              Explore Our Ingredients
            </button>
          </div>

          {/* Quiet Four-Herb Taxonomic Bar (Seed-inspired metadata) */}
          <div className="hero-stagger mt-11 pt-7 border-t border-[#224227]/12 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.16em] text-[#292D28]/65">
            {['Tulsi', 'Ginger', 'Neem', 'Ashwagandha'].map((herb, i) => (
              <span key={herb} className="inline-flex items-center gap-2">
                <span className="font-mono-tech text-[#5F8743] text-[10px]">
                  0{i + 1}
                </span>
                <span>{herb}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Right Hero Product Stage */}
        <div className="lg:col-span-6 xl:col-span-5 flex flex-col items-center justify-center order-1 lg:order-2 relative py-4 lg:py-0">
          <div
            ref={bottleWrapRef}
            className="relative flex flex-col items-center will-change-transform"
          >
            {/* Subtle floating accent capsules orbiting depth */}
            <CapsuleGraphic
              size="sm"
              rotation={-28}
              fillColor="olive"
              className="hidden sm:block absolute -left-14 top-[30%] opacity-90 animate-soft-float"
              style={{ animationDelay: '0.6s' }}
            />
            <CapsuleGraphic
              size="xs"
              rotation={34}
              fillColor="golden"
              className="hidden sm:block absolute -right-10 top-[56%] opacity-85 animate-soft-float"
              style={{ animationDelay: '1.8s' }}
            />

            {/* Floating Amber Bottle */}
            <div className="animate-soft-float">
              <BottleVisual size="lg" className="!w-[195px] sm:!w-[235px] lg:!w-[275px]" />
            </div>

            {/* Realistic ground studio contact shadow */}
            <div className="bottle-ground-shadow w-[68%] h-7 -mt-3 rounded-full" />
          </div>
        </div>
      </div>

      {/* Bottom Scroll Prompt */}
      <a
        href="#ingredients"
        className="hidden sm:flex items-center gap-2.5 absolute bottom-7 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.2em] text-[#224227]/65 hover:text-[#224227] transition-colors"
      >
        <span>Scroll to begin the film</span>
        <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
      </a>
    </section>
  );
}
