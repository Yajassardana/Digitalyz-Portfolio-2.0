import { useEffect, useMemo, useRef, useState } from "react";

type HeroSectionProps = {
  onIntroComplete?: () => void;
};

export default function HeroSection({ onIntroComplete }: HeroSectionProps) {
  const fullLineOne = useMemo(() => "Product Thinking Meets", []);
  const fullLineTwo = useMemo(() => "Engineering Depth.", []);
  const [lineOneVisible, setLineOneVisible] = useState(false);
  const [lineTwoVisible, setLineTwoVisible] = useState(false);
  const [subMounted, setSubMounted] = useState(false);
  const [subVisible, setSubVisible] = useState(false);
  const hasNotifiedRef = useRef(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setLineOneVisible(true);
      setLineTwoVisible(true);
      // Mount subheading after heading is shown
      const tMount = window.setTimeout(() => {
        setSubMounted(true);
        // Next frame: trigger animation to visible state (minimal in reduced)
        requestAnimationFrame(() => setSubVisible(true));
      }, 0);
      // Fire callback shortly after mount to preserve order
      const tReducedDone = window.setTimeout(() => {
        if (!hasNotifiedRef.current) {
          hasNotifiedRef.current = true;
          onIntroComplete?.();
        }
      }, 300);
      return () => {
        window.clearTimeout(tMount);
        window.clearTimeout(tReducedDone);
      };
    }

    // Staggered reveal: line 1 -> line 2 -> subheading
    const t1 = window.setTimeout(() => setLineOneVisible(true), 50);
    const t2 = window.setTimeout(() => setLineTwoVisible(true), 350); // +600ms anim => ~950ms complete
    const t3 = window.setTimeout(() => {
      setSubMounted(true);
      // ensure mount first, then animate to visible in next frame
      requestAnimationFrame(() => setSubVisible(true));
    }, 1000); // start sub after heading finished

    // After subheading shown, fire callback similar to previous timing
    const tDone = window.setTimeout(() => {
      if (!hasNotifiedRef.current) {
        hasNotifiedRef.current = true;
        onIntroComplete?.();
      }
    }, 1750); // subheading anim (700ms) completes after starting at 1000ms

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(tDone);
    };
  }, [onIntroComplete]);

  return (
    <section 
      className="w-full min-h-[calc(100vh-80px)] md:min-h-screen flex items-center justify-center px-6 py-16 md:py-0 relative overflow-hidden hero-gradient-bg"
      style={{ 
        background: 'linear-gradient(135deg, #004278 0%, #0184f1 30%, #339cf3 70%, #99cdf9 100%)',
        position: 'relative'
      }}
    >
      {/* Background noise texture overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><filter id="noiseFilter"><feTurbulence baseFrequency="0.9" numOctaves="4" stitchTiles="stitch"/></filter></defs><rect width="100%" height="100%" filter="url(%23noiseFilter)" opacity="0.1"/></svg>')`,
          zIndex: 1
        }}
      />

      {/* Foreground content */}
      <div className="relative z-10 max-w-6xl mx-auto text-left">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[96px] leading-none font-medium mb-4 md:mb-6" style={{ color: '#ffffeb' }}>
          <span
            className={`block will-change-transform transition-transform transition-opacity duration-600 ease-out ${
              lineOneVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
            style={{ transitionDelay: lineOneVisible ? "0ms" : "0ms" }}
          >
            {fullLineOne}
          </span>
          <span
            className={`block will-change-transform transition-transform transition-opacity duration-600 ease-out ${
              lineTwoVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
            style={{ transitionDelay: lineTwoVisible ? "150ms" : "0ms" }}
          >
            {fullLineTwo}
          </span>
        </h1>
        {subMounted && (
          <p
            className={`text-lg md:text-xl opacity-80 max-w-2xl transition-all duration-700 ease-out ${
              subVisible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            }`}
            style={{ color: '#ffffeb' }}
          >
            A developer studio built for ambitious founders
          </p>
        )}
      </div>
    </section>
  );
}


