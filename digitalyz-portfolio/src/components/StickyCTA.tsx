import { useCallback, useEffect, useState } from "react";

export default function StickyCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const heroSection = document.getElementById("hero-section");
    const ctaSection = document.getElementById("contact");
    if (!heroSection || !ctaSection) {
      setVisible(true);
      return;
    }

    const update = () => {
      const rectHero = heroSection.getBoundingClientRect();
      const rectCTA = ctaSection.getBoundingClientRect();
      const viewportH = window.innerHeight || document.documentElement.clientHeight;

      const heroPassed = rectHero.bottom <= 0; // hero-section fully out of view above
      const ctaEntered = rectCTA.top <= viewportH && rectCTA.bottom >= 0; // CTA section intersecting viewport

      setVisible(heroPassed && !ctaEntered);
    };

    update();
    const onScroll = () => update();
    const onResize = () => update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    const observer = new MutationObserver(update);
    observer.observe(document.body, { attributes: true, childList: false, subtree: false });
    return () => {
      window.removeEventListener("scroll", onScroll as EventListener);
      window.removeEventListener("resize", onResize as EventListener);
      observer.disconnect();
    };
  }, []);
  const handleClick = useCallback(() => {
    const el = document.getElementById("contact");
    if (el) {
      // Custom smooth scroll with reduced speed
      const startPosition = window.pageYOffset;
      const targetPosition = el.offsetTop;
      const distance = targetPosition - startPosition;
      const duration = Math.min(Math.abs(distance) * 0.8, 2000); // Reduced speed factor
      
      let startTime: number | null = null;
      
      const animateScroll = (currentTime: number) => {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);
        
        // Easing function for smoother animation
        const easeInOutCubic = (t: number) => t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
        
        window.scrollTo(0, startPosition + distance * easeInOutCubic(progress));
        
        if (progress < 1) {
          requestAnimationFrame(animateScroll);
        }
      };
      
      requestAnimationFrame(animateScroll);
    } else {
      window.location.hash = "contact";
    }
  }, []);

  return (
    <button
      type="button"
      aria-label="Contact us"
      onClick={handleClick}
      className={`fixed z-50 bottom-8 right-8 sm:bottom-10 sm:right-10 h-14 w-14 sm:h-16 sm:w-16 rounded-full backdrop-blur supports-[backdrop-filter]:bg-[#ffffeb]/50 bg-[#ffffeb]/50 text-[#0184f1] shadow-[0_4px_24px_rgba(0,0,0,0.1)] ring-1 ring-[#e5e5d7]/60 transition-all duration-300 ease-out flex items-center justify-center hover:scale-110 hover:shadow-[0_8px_32px_rgba(0,0,0,0.15)] hover:bg-[#ffffeb]/70 cursor-pointer ${visible ? "opacity-100 translate-y-0 stickycta-attention pointer-events-auto" : "opacity-0 translate-y-3 pointer-events-none"}`}
    >
      {/* Phone icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-7 w-7 sm:h-8 sm:w-8"
        aria-hidden="true"
      >
        <path d="M2.26 2.26a1 1 0 0 1 1.23-.17l4 2.4a1 1 0 0 1 .47 1.15l-1.1 3.67a1 1 0 0 0 .27 1.01l6.62 6.62a1 1 0 0 0 1.01.27l3.67-1.1a1 1 0 0 1 1.15.47l2.4 4a1 1 0 0 1-.17 1.23 6.5 6.5 0 0 1-6.08 1.67c-2.91-.64-6.06-2.86-9.46-6.26C3.12 12.02.9 8.87.26 5.96A6.5 6.5 0 0 1 1.93-.18z" />
      </svg>
    </button>
  );
}


