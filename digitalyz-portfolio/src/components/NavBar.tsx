import { useEffect, useState } from "react";
import Image from "next/image";

type NavBarProps = {
  introShown?: boolean;
};

export default function NavBar({ introShown = true }: NavBarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={
        "w-full px-6 py-3 md:sticky md:top-0 md:z-50 text-[#1d1c1b] transition-colors " +
        (isScrolled ? "bg-[#ffffeb] md:bg-transparent" : "bg-transparent") +
        " " +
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
        {/* Dynamic-Island floating pill container (desktop). Always rendered for smooth transitions */}
        <div className={"hidden md:block transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] " + (isScrolled ? "py-2" : "py-0") }>
          <div
            className={
              "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] " +
              (isScrolled
                ? "mx-auto max-w-3xl rounded-full backdrop-blur supports-[backdrop-filter]:bg-[#ffffeb]/70 bg-[#ffffeb] shadow-[0_4px_24px_rgba(0,0,0,0.1)] ring-1 ring-[#e5e5d7]"
                : "mx-auto max-w-6xl rounded-none bg-transparent ring-0 shadow-none")
            }
          >
            <div
              className={
                (isScrolled
                  ? "grid grid-cols-[auto_1fr_auto] items-center gap-4 px-4 py-2"
                  : "grid grid-cols-[auto_1fr_auto] items-center gap-8 px-2 py-3") +
                " transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              }
            >
          {/* Left: Logo */}
          <a
            href="/"
            className={
              "flex items-center gap-2 transition-all " +
              (isScrolled ? "md:scale-95" : "")
            }
          >
            <Image
              src="/assets/Digitalyz Logo.svg"
              alt="Digitalyz"
              width={120}
              height={28}
              priority
            />
          </a>

          {/* Middle: Nav Links (desktop) */}
          <ul
            className={
              "hidden md:flex items-center text-sm font-medium transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] " +
              (isScrolled ? "gap-4 justify-self-center" : "gap-8 justify-self-center")
            }
          >
            <li>
              <a href="#who-we-are" className="hover:opacity-90 transition-opacity">
                Who We Are
              </a>
            </li>
            <li>
              <a href="#our-work" className="hover:opacity-90 transition-opacity">
                Our Work
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:opacity-90 transition-opacity">
                FAQ
              </a>
            </li>
          </ul>

          {/* Right: CTA (desktop) */}
          <div className={"hidden md:block transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] " + (isScrolled ? "justify-self-end" : "justify-self-end") }>
            <a
              href="#contact"
              className={
                "inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-semibold transition-all duration-500 " +
                "bg-[#1d1c1b] text-[#ffffeb] hover:opacity-90 " +
                (isScrolled ? "md:px-3 md:py-1.5" : "")
              }
            >
              Work With Us
            </a>
          </div>

          {/* Mobile: Hamburger */}
          <button
            type="button"
            aria-label="Toggle menu"
            className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-[#1d1c1b] hover:bg-[#e5e5d7]"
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

        {/* Non-pill layout (desktop before scroll) and shared mobile layout wrapper */}
        <div className={"flex items-center md:hidden justify-between"}>
          {/* Left: Logo */}
          <a
            href="/"
            className={
              "flex items-center gap-2 transition-all " +
              (isScrolled ? "md:scale-95" : "")
            }
          >
            <Image
              src="/assets/Digitalyz Logo.svg"
              alt="Digitalyz"
              width={120}
              height={28}
              priority
            />
          </a>

          {/* keep center links hidden on mobile */}
          <div className="hidden" />

          {/* Right: CTA (desktop hidden here) replaced by hamburger on mobile */}
          <button
            type="button"
            aria-label="Toggle menu"
            className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-[#1d1c1b] hover:bg-[#e5e5d7]"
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

        {/* Removed extra decorative block to avoid abrupt switch */}

        {/* Mobile: Collapsible menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-3 rounded-md p-3 bg-[#1d1c1b] text-[#ffffeb] shadow-sm ring-1 ring-[#2a2927]">
            <ul className="flex flex-col gap-3 text-sm font-medium">
              <li>
                <a href="#who-we-are" className="block px-1 py-1 hover:opacity-90">
                  Who We Are
                </a>
              </li>
              <li>
                <a href="#our-work" className="block px-1 py-1 hover:opacity-90">
                  Our Work
                </a>
              </li>
              <li>
                <a href="#faq" className="block px-1 py-1 hover:opacity-90">
                  FAQ
                </a>
              </li>
            </ul>
            <div className="mt-3">
              <a
                href="#contact"
                className="inline-flex w-full items-center justify-center rounded-md px-4 py-2 text-sm font-semibold transition-colors bg-[#ffffeb] text-[#1d1c1b] hover:opacity-90"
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


