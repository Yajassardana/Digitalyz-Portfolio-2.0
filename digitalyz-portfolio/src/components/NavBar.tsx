import { useState } from "react";
import Image from "next/image";

type NavBarProps = {
  introShown?: boolean;
};

export default function NavBar({ introShown = true }: NavBarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const href = e.currentTarget.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        // Custom smooth scroll with reduced speed
        const startPosition = window.pageYOffset;
        const targetPosition = targetElement.offsetTop;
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
      }
      // Close mobile menu after clicking a link
      setIsMenuOpen(false);
    }
  };

  return (
    <nav
      className={
        "fixed top-0 left-0 right-0 px-6 py-3 z-50 text-[#1d1c1b] bg-transparent " +
        // Fade reveal without transforming the sticky element itself
        (introShown
          ? "opacity-100"
          : "opacity-0 pointer-events-none") +
        " transition-opacity duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
      }
    >
      <div
        className={
          "max-w-6xl mx-auto transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] " +
          (introShown ? "translate-y-0" : "-translate-y-3")
        }
      >
        {/* Dynamic-Island floating pill container (desktop). Always rendered as pill */}
        <div className="hidden md:block py-2">
          <div className="mx-auto max-w-3xl rounded-full backdrop-blur supports-[backdrop-filter]:bg-[#ffffeb]/50 bg-[#ffffeb]/50 shadow-[0_4px_24px_rgba(0,0,0,0.1)] ring-1 ring-[#e5e5d7]/60">
            <div className="grid grid-cols-[auto_1fr_auto] items-center gap-4 px-4 py-2">
          {/* Left: Logo */}
          <a href="/" className="flex items-center gap-2">
            <Image
              src="/assets/Digitalyz Logo.svg"
              alt="Digitalyz"
              width={120}
              height={28}
              priority
            />
          </a>

          {/* Middle: Nav Links (desktop) */}
          <ul className="hidden md:flex items-center text-sm font-medium gap-4 justify-self-center">
            <li>
              <a href="#who-we-are" onClick={handleLinkClick} className="hover:opacity-90 transition-opacity">
                Who We Are
              </a>
            </li>
            <li>
              <a href="#our-work" onClick={handleLinkClick} className="hover:opacity-90 transition-opacity">
                Our Work
              </a>
            </li>
            <li>
              <a href="#faq" onClick={handleLinkClick} className="hover:opacity-90 transition-opacity">
                FAQ
              </a>
            </li>
          </ul>

          {/* Right: CTA (desktop) */}
          <div className="hidden md:block justify-self-end">
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="inline-flex items-center justify-center rounded-full px-3 py-1.5 text-sm font-semibold bg-[#0184f1] text-[#ffffeb] hover:opacity-90"
            >
              Work With Us
            </a>
          </div>

            </div>
          </div>
        </div>

        {/* Mobile layout wrapper with pill styling */}
        <div className="md:hidden py-2">
          <div className="mx-auto max-w-3xl rounded-full backdrop-blur supports-[backdrop-filter]:bg-[#ffffeb]/50 bg-[#ffffeb]/50 shadow-[0_4px_24px_rgba(0,0,0,0.1)] ring-1 ring-[#e5e5d7]/60">
            <div className="flex items-center justify-between px-4 py-2">
              {/* Left: Logo */}
              <a href="/" className="flex items-center gap-2">
                <Image
                  src="/assets/Digitalyz Logo.svg"
                  alt="Digitalyz"
                  width={120}
                  height={28}
                  priority
                />
              </a>

              {/* Right: Hamburger menu */}
              <button
                type="button"
                aria-label="Toggle menu"
                className="inline-flex items-center justify-center rounded-md p-2 text-[#1d1c1b] hover:bg-[#e5e5d7]"
                onClick={() => setIsMenuOpen((v) => !v)}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-6 w-6"
                >
                  {isMenuOpen ? (
                    <path d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path d="M3 6h18M3 12h18M3 18h18" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Removed extra decorative block to avoid abrupt switch */}

        {/* Mobile: Collapsible menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-3 rounded-md p-3 bg-[#1d1c1b] text-[#ffffeb] shadow-sm ring-1 ring-[#2a2927]">
            <ul className="flex flex-col gap-3 text-sm font-medium">
              <li>
                <a href="#who-we-are" onClick={handleLinkClick} className="block px-1 py-1 hover:opacity-90">
                  Who We Are
                </a>
              </li>
              <li>
                <a href="#our-work" onClick={handleLinkClick} className="block px-1 py-1 hover:opacity-90">
                  Our Work
                </a>
              </li>
              <li>
                <a href="#faq" onClick={handleLinkClick} className="block px-1 py-1 hover:opacity-90">
                  FAQ
                </a>
              </li>
            </ul>
            <div className="mt-3">
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="inline-flex w-full items-center justify-center rounded-full px-4 py-2 text-sm font-semibold transition-colors bg-[#0184f1] text-[#ffffeb] hover:opacity-90"
              >
                Work With Us
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}


