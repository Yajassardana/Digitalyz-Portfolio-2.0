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
    <section className="w-full min-h-[calc(100vh-80px)] md:min-h-screen flex items-center justify-center px-6 py-16 md:py-0 relative overflow-hidden">
      {/* Animated background circles */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
        {/* Circle 1 */}
        <div
          className="hero-animate-breathe absolute rounded-full blur-3xl"
          style={{
            width: "28rem",
            height: "28rem",
            backgroundColor: "#0184f1",
            filter: "blur(80px)",
            animationDelay: "0s",
          }}
        />
        {/* Circle 2 */}
        <div
          className="hero-animate-breathe absolute rounded-full blur-3xl"
          style={{
            width: "36rem",
            height: "36rem",
            backgroundColor: "#0076d8",
            filter: "blur(100px)",
            animationDelay: "1.2s",
          }}
        />
        {/* Circle 3 */}
        <div
          className="hero-animate-breathe absolute rounded-full blur-3xl"
          style={{
            width: "44rem",
            height: "44rem",
            backgroundColor: "#004278",
            filter: "blur(120px)",
            animationDelay: "2.4s",
          }}
        />
      </div>

      {/* Foreground content */}
      <div className="relative z-10 max-w-6xl mx-auto text-left">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[96px] leading-none font-medium mb-4 md:mb-6">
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
          >
            A developer studio built for ambitious founders
          </p>
        )}
      </div>
    </section>
  );
}


