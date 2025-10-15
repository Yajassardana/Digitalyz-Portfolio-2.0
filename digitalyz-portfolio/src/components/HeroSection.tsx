import { useEffect, useMemo, useRef, useState } from "react";

type HeroSectionProps = {
  onIntroComplete?: () => void;
};

export default function HeroSection({ onIntroComplete }: HeroSectionProps) {
  const fullLineOne = useMemo(() => "Product Thinking Meets", []);
  const fullLineTwo = useMemo(() => "Engineering Depth.", []);
  const [typedCharCount, setTypedCharCount] = useState(0);
  const [typingDone, setTypingDone] = useState(false);
  const hasNotifiedRef = useRef(false);

  const totalChars = fullLineOne.length + 1 + fullLineTwo.length; // +1 to account for line break pacing

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setTypedCharCount(totalChars);
      setTypingDone(true);
      return;
    }

    const typingSpeedMs = 40;
    const intervalId = window.setInterval(() => {
      setTypedCharCount((prev) => {
        const next = prev + 1;
        if (next >= totalChars) {
          window.clearInterval(intervalId);
          setTypingDone(true);
        }
        return Math.min(next, totalChars);
      });
    }, typingSpeedMs);

    return () => window.clearInterval(intervalId);
  }, [totalChars]);

  const typedLineOneLength = Math.min(typedCharCount, fullLineOne.length);
  const typedLineOne = fullLineOne.slice(0, typedLineOneLength);
  const remainingForLineTwo = Math.max(typedCharCount - (fullLineOne.length + 1), 0);
  const typedLineTwo = fullLineTwo.slice(0, Math.min(remainingForLineTwo, fullLineTwo.length));

  // Notify parent after subheading animation completes
  useEffect(() => {
    if (!typingDone || hasNotifiedRef.current) return;
    hasNotifiedRef.current = true;
    const timer = window.setTimeout(() => {
      onIntroComplete?.();
    }, 750); // matches subheading transition duration
    return () => window.clearTimeout(timer);
  }, [typingDone, onIntroComplete]);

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
          <span className="block">
            {typedLineOne}
            <span
              className={`inline-block w-[0.5ch] ml-[1px] align-baseline border-l-2 border-foreground ${
                typingDone ? "opacity-0" : "animate-pulse"
              }`}
              aria-hidden="true"
            />
          </span>
          <span className="block">{typedLineTwo}</span>
        </h1>
        <p
          className={`text-lg md:text-xl opacity-80 max-w-2xl ${
            typingDone ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
          } transition-all duration-700 ease-out`}
        >
          A developer studio built for ambitious founders
        </p>
      </div>
    </section>
  );
}


