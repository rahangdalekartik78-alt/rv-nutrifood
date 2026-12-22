import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BottleVisual from './BottleVisual';
import CapsuleGraphic from './CapsuleGraphic';

gsap.registerPlugin(ScrollTrigger);

export default function BottleFilling() {
  const sectionRef = useRef(null);
  const bottleRef = useRef(null);
  const capRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=270%',
            scrub: 0.75,
            pin: true,
            anticipatePin: 1,
          },
        });

        // Initial states
        gsap.set(bottleRef.current, { y: 60, scale: 0.9, opacity: 0.7 });
        gsap.set(capRef.current, { y: 0, rotate: 0 });
        gsap.set('.fill-neck-shadow', { opacity: 0 });
        gsap.set('.fill-cap-drop', { opacity: 0, y: -230, scale: 0.85 });
        gsap.set('.fill-glow', { opacity: 0, scale: 0.8 });
        gsap.set('.fill-step-text', { opacity: 0, y: 12 });
        gsap.set('.fill-step-1', { opacity: 1, y: 0 });

        // 1. Bottle rises into center stage
        tl.to(bottleRef.current, { y: 16, scale: 1, opacity: 1, duration: 0.65, ease: 'power2.out' }, 0)
          // 2. Cap separates & floats smoothly upward (clear of caption text!)
          .to('.fill-step-1', { opacity: 0, y: -12, duration: 0.3 }, 0.65)
          .to('.fill-step-2', { opacity: 1, y: 0, duration: 0.4 }, 0.75)
          .to(capRef.current, { y: -78, rotate: -5, duration: 0.85, ease: 'power2.inOut' }, 0.7)
          .to('.fill-neck-shadow', { opacity: 1, duration: 0.45 }, 0.85)
          // 3. Capsules appear above and arc cleanly INTO the bottle neck!
          .to('.fill-step-2', { opacity: 0, y: -12, duration: 0.3 }, 1.6)
          .to('.fill-step-3', { opacity: 1, y: 0, duration: 0.4 }, 1.7)
          .to('.fill-cap-drop-1', { opacity: 1, y: -85, x: 0, rotate: 4, duration: 0.45 }, 1.65)
          .to('.fill-cap-drop-1', { y: 55, opacity: 0, scale: 0.65, duration: 0.55, ease: 'power2.in' }, 2.1)
          .to('.fill-cap-drop-2', { opacity: 1, y: -95, x: 0, rotate: -8, duration: 0.45 }, 1.9)
          .to('.fill-cap-drop-2', { y: 60, opacity: 0, scale: 0.65, duration: 0.55, ease: 'power2.in' }, 2.35)
          .to('.fill-cap-drop-3', { opacity: 1, y: -102, x: 0, rotate: 6, duration: 0.45 }, 2.15)
          .to('.fill-cap-drop-3', { y: 65, opacity: 0, scale: 0.65, duration: 0.55, ease: 'power2.in' }, 2.6)
          .to('.fill-glow', { opacity: 0.75, scale: 1.15, duration: 0.45 }, 2.6)
          .to('.fill-glow', { opacity: 0, scale: 1.4, duration: 0.5 }, 3.05)
          // 4. Cap returns smoothly & seals
          .to('.fill-step-3', { opacity: 0, y: -12, duration: 0.3 }, 3.1)
          .to('.fill-step-4', { opacity: 1, y: 0, duration: 0.4 }, 3.2)
          .to(capRef.current, { y: 0, rotate: 0, duration: 0.8, ease: 'power2.inOut' }, 3.15)
          .to('.fill-neck-shadow', { opacity: 0, duration: 0.35 }, 3.5)
          // 5. Bottle turns gently toward camera showcase
          .to(bottleRef.current, { y: 0, scale: 1.05, rotate: 1.2, duration: 0.65, ease: 'power2.out' }, 3.95)
          .to(bottleRef.current, { rotate: 0, duration: 0.45 }, 4.6)
          .to({}, { duration: 0.4 });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] w-full flex flex-col items-center justify-center overflow-hidden bg-[#F0EFE6] py-20"
    >
      {/* Warm apothecary spotlight */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 52%, rgba(255,250,238,0.85) 0%, rgba(240,239,230,0.95) 48%, rgba(216,203,182,0.42) 100%)',
        }}
      />

      {/* Header + Dynamic Step Status */}
      <div className="relative z-20 text-center px-5 sm:px-8 mb-8 md:mb-10">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#5F8743] mb-3 font-medium">
          Sealed With Care
        </p>
        <h2 className="font-display text-[clamp(2.4rem,4.6vw,4rem)] leading-none text-[#224227] font-light">
          Inside <span className="italic">RV Nutrifood 01</span>
        </h2>

        {/* Dynamic Film Caption Indicator */}
        <div className="hidden md:flex relative h-7 mt-5 items-center justify-center text-[11px] uppercase tracking-[0.18em] text-[#292D28]/65">
          <span className="fill-step-text fill-step-1 absolute">01 · Dark amber glass vessel</span>
          <span className="fill-step-text fill-step-2 absolute">02 · Cap unseals smoothly</span>
          <span className="fill-step-text fill-step-3 absolute">03 · Botanical capsules fill inside</span>
          <span className="fill-step-text fill-step-4 absolute">04 · Sealed &amp; ready for daily ritual</span>
        </div>
      </div>

      {/* Animated Bottle Filling Stage — natural height so cap never clips text */}
      <div className="relative w-full max-w-[460px] flex items-end justify-center pt-20 sm:pt-24 pb-4">
        {/* Soft amber fill aura pulse */}
        <div
          className="fill-glow hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(194,150,66,0.28) 0%, rgba(95,135,67,0.12) 50%, rgba(255,255,255,0) 74%)',
          }}
        />

        {/* Dropping Capsules — z-[2] sits BETWEEN open neck interior and bottle front body! */}
        <div className="hidden md:flex absolute top-[14%] left-1/2 -translate-x-1/2 z-[2] items-center justify-center pointer-events-none">
          <CapsuleGraphic
            size="sm"
            fillColor="olive"
            className="fill-cap-drop fill-cap-drop-1 absolute -translate-x-5"
          />
          <CapsuleGraphic
            size="sm"
            fillColor="golden"
            className="fill-cap-drop fill-cap-drop-2 absolute translate-x-6"
          />
          <CapsuleGraphic
            size="sm"
            fillColor="deep"
            className="fill-cap-drop fill-cap-drop-3 absolute"
          />
        </div>

        {/* Open bottle + cap visual wrapper */}
        <div ref={bottleRef} className="relative flex flex-col items-center will-change-transform">
          {/* Open neck overlay fades in when cap lifts */}
          <div
            className="fill-neck-shadow hidden md:block absolute left-1/2 -translate-x-1/2 top-[13.1%] w-[52%] h-[4.5%] rounded-[50%] z-[2] pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at center, #0e0602 0%, #2a1206 60%, #5e2c11 100%)',
            }}
          />

          <BottleVisual size="md" className="!w-[180px] sm:!w-[205px] lg:!w-[230px]" capRef={capRef} />
          <div className="bottle-ground-shadow w-[68%] h-6 -mt-2 rounded-full" />
        </div>
      </div>

      <p className="md:hidden text-center text-xs uppercase tracking-[0.16em] text-[#292D28]/60 px-6 mt-2">
        Dark amber glass · Matte black screw cap · Sealed botanical blend
      </p>
    </section>
  );
}
