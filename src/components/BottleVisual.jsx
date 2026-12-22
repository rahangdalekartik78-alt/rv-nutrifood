import React from 'react';
import bottleCap from '../assets/bottle-cap.png';
import bottleBody from '../assets/bottle-body.png';
import rvLogo from '../assets/rv-logo.png';

/**
 * RV Nutrifood 01 Bottle Component
 * ---------------------------------
 * Renders the dark amber-brown glass bottle with a separable matte black screw cap
 * (for the Bottle Filling scroll animation) and a crisp cylindrical label featuring
 * the exact user-uploaded RV NUTRIFOODS logo (src/assets/rv-logo.png).
 *
 * NOTE: Temporary stand-in bottle body/cap until the founder uploads the original
 * RV Nutrifood 01 product photograph. Swap bottle-body.png / bottle-cap.png here
 * to update every section sitewide.
 */
const BottleVisual = React.forwardRef(function BottleVisual(
  {
    size = 'lg',
    capLift = 0, // px upward translation for cap opening animation
    capTilt = 0, // deg rotation for cap opening animation
    showOpenNeck = false,
    className = '',
    compact = false,
    capRef = null,
    labelVisible = true,
  },
  ref
) {
  const sizeClass =
    size === 'xl'
      ? 'w-[250px] sm:w-[290px] lg:w-[325px]'
      : size === 'lg'
        ? 'w-[210px] sm:w-[245px] lg:w-[270px]'
        : size === 'md'
          ? 'w-[175px] sm:w-[195px]'
          : size === 'sm'
            ? 'w-[125px]'
            : 'w-[76px]';

  // Exact aspect ratios derived from bottle-full.png (457x897)
  // cap: 457x123 (~13.7% height), body: 457x782 (~87.1% height)
  return (
    <div
      ref={ref}
      className={`relative select-none ${sizeClass} aspect-[457/897] ${className}`}
    >
      {/* Subtle inner open-neck shadow visible when cap rises */}
      <div
        className="absolute left-1/2 -translate-x-1/2 z-[1] rounded-[50%] transition-opacity duration-300 pointer-events-none"
        style={{
          top: '13.2%',
          width: '54%',
          height: '4.2%',
          background:
            'radial-gradient(ellipse at center, #0e0602 0%, #2a1206 62%, #59260a 100%)',
          opacity: showOpenNeck || capLift > 4 ? 1 : 0,
        }}
      />

      {/* Bottle Body (dark amber glass) */}
      <div className="absolute inset-x-0 bottom-0 h-[87.18%] z-[3]">
        <img
          src={bottleBody}
          alt="RV Nutrifood 01 amber glass supplement bottle"
          className="w-full h-full object-contain pointer-events-none drop-shadow-[0_24px_38px_rgba(23,46,27,0.16)]"
          draggable={false}
        />

        {/* Cylindrical Wrapped Label (white upper + forest-green lower) */}
        {labelVisible && (
          <div
            className="absolute left-1/2 -translate-x-1/2 z-[4] overflow-hidden flex flex-col"
            style={{
              top: '23.5%',
              width: '89.5%',
              height: '58.5%',
              borderRadius: '3px / 10px',
              boxShadow:
                'inset 14px 0 22px -12px rgba(0,0,0,0.28), inset -14px 0 22px -12px rgba(0,0,0,0.28), 0 1px 0 rgba(255,255,255,0.25)',
            }}
          >
            {/* Upper White Label Band — Authentic RV NUTRIFOODS Logo */}
            <div className="relative h-[53%] bg-[#FAF9F5] flex flex-col items-center justify-center px-[8%]">
              {/* Subtle paper grain + cylindrical curve sheen */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(40,36,28,0.16) 0%, rgba(255,255,255,0.12) 18%, rgba(255,255,255,0.42) 32%, rgba(255,255,255,0.02) 55%, rgba(40,36,28,0.08) 82%, rgba(20,18,14,0.2) 100%)',
                }}
              />
              <img
                src={rvLogo}
                alt="RV Nutrifoods Logo"
                className="relative z-10 w-[72%] max-w-[165px] h-auto object-contain"
                draggable={false}
              />
            </div>

            {/* Delicate metallic gold hairline seam */}
            <div
              className="h-[2.5px] w-full shrink-0"
              style={{
                background:
                  'linear-gradient(90deg, #8B6926 0%, #DFBC6E 35%, #F2DB9C 52%, #B58734 78%, #77591F 100%)',
              }}
            />

            {/* Lower Forest Green Label Band */}
            <div className="relative flex-1 bg-[#224227] flex flex-col items-center justify-between py-[8%] px-[8%] text-center text-[#F7F5EF]">
              {/* Cylindrical glass reflection across dark green band */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(0,0,0,0.34) 0%, rgba(255,255,255,0.06) 20%, rgba(255,255,255,0.14) 33%, rgba(255,255,255,0) 52%, rgba(0,0,0,0.12) 80%, rgba(0,0,0,0.38) 100%)',
                }}
              />
              {!compact ? (
                <>
                  <div className="relative z-10">
                    <p
                      className="font-display text-[#F7F5EF] leading-none tracking-[0.01em]"
                      style={{ fontSize: 'clamp(13px, 1.55vw, 21px)' }}
                    >
                      RV Nutrifood <span className="text-[#DFBC6E]">01</span>
                    </p>
                    <p
                      className="uppercase text-[#DCE6D6]/90 tracking-[0.14em] mt-[6%]"
                      style={{ fontSize: 'clamp(6px, 0.58vw, 8.2px)' }}
                    >
                      Herbal Nutrition Supplement
                    </p>
                  </div>

                  <div className="relative z-10 w-full">
                    <div className="w-[46%] h-[1px] bg-[#DFBC6E]/50 mx-auto mb-[6%]" />
                    <p
                      className="uppercase text-[#E9EFE5]/90 tracking-[0.08em] leading-relaxed"
                      style={{ fontSize: 'clamp(5.8px, 0.52vw, 7.6px)' }}
                    >
                      Tulsi · Ginger · Neem · Ashwagandha
                    </p>
                  </div>
                </>
              ) : (
                <div className="relative z-10 my-auto">
                  <p className="font-display text-[8px] leading-none text-[#F7F5EF]">
                    01
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Subtle glossy amber glass highlight streak over label edge */}
        <div
          className="absolute z-[5] pointer-events-none"
          style={{
            top: '23.5%',
            left: '21%',
            width: '10%',
            height: '58.5%',
            background:
              'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,248,230,0.18) 45%, rgba(255,255,255,0) 100%)',
          }}
        />
      </div>

      {/* Separable Matte Black Ribbed Screw Cap */}
      <div
        ref={capRef}
        className="absolute inset-x-0 top-0 h-[13.7%] z-[10] will-change-transform origin-bottom"
        style={{
          transform:
            capLift || capTilt
              ? `translate3d(0, ${-capLift}px, 0) rotate(${capTilt}deg)`
              : undefined,
        }}
      >
        <img
          src={bottleCap}
          alt="Bottle screw cap"
          className="w-full h-full object-contain pointer-events-none"
          draggable={false}
        />
      </div>
    </div>
  );
});

export default BottleVisual;
