import { useEffect, useMemo, useRef, useState } from "react";

type HeroSectionProps = {
  onIntroComplete?: () => void;
};

export default function HeroSection({ onIntroComplete }: HeroSectionProps) {
  const fullLineOne = useMemo(() => "Product Thinking Meets", []);
  const fullLineTwo = useMemo(() => "Engineering Depth.", []);
  const [lineOneVisible, setLineOneVisible] = useState(false);
  const [lineTwoVisible, setLineTwoVisible] = useState(false);
  const [subVisible, setSubVisible] = useState(false);
  const hasNotifiedRef = useRef(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setLineOneVisible(true);
      setLineTwoVisible(true);
      // Show subheading after heading is shown
      const tSub = window.setTimeout(() => {
        setSubVisible(true);
      }, 0);
      // Fire callback shortly after to preserve order
      const tReducedDone = window.setTimeout(() => {
        if (!hasNotifiedRef.current) {
          hasNotifiedRef.current = true;
          onIntroComplete?.();
        }
      }, 300);
      return () => {
        window.clearTimeout(tSub);
        window.clearTimeout(tReducedDone);
      };
    }

    // Staggered reveal: line 1 -> line 2 -> subheading
    const t1 = window.setTimeout(() => setLineOneVisible(true), 100);
    const t2 = window.setTimeout(() => setLineTwoVisible(true), 600); // +800ms anim => ~1400ms complete
    const t3 = window.setTimeout(() => {
      setSubVisible(true);
    }, 1500); // start sub after heading finished

    // After subheading shown, fire callback similar to previous timing
    const tDone = window.setTimeout(() => {
      if (!hasNotifiedRef.current) {
        hasNotifiedRef.current = true;
        onIntroComplete?.();
      }
    }, 2400); // subheading anim (800ms) completes after starting at 1500ms

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(tDone);
    };
  }, [onIntroComplete]);

  return (
    <section 
      id="hero-section"
      className="w-full min-h-screen flex items-center justify-center px-6 py-16 md:py-0 relative overflow-hidden hero-gradient-bg snap-start snap-always"
      style={{ 
        background: 'linear-gradient(135deg, #004278 0%, #0184f1 30%, #339cf3 70%, #99cdf9 100%)',
        position: 'relative',
        scrollSnapAlign: 'start',
        scrollSnapStop: 'always'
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
            className={`block will-change-transform transition-all duration-800 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${
              lineOneVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
            }`}
            style={{ transitionDelay: lineOneVisible ? "0ms" : "0ms" }}
          >
            {fullLineOne}
          </span>
          <span
            className={`block will-change-transform transition-all duration-800 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${
              lineTwoVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
            }`}
            style={{ transitionDelay: lineTwoVisible ? "200ms" : "0ms" }}
          >
            {fullLineTwo}
          </span>
        </h1>
        <div className="text-lg md:text-xl opacity-80 max-w-2xl" style={{ color: '#ffffeb', minHeight: '1.5em' }}>
          <p
            className={`transition-all duration-800 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${
              subVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            A developer studio built for ambitious founders
          </p>
        </div>
      </div>
    </section>
  );
}


