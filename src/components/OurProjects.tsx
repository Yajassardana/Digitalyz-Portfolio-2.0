import Image from "next/image";
import { useEffect, useMemo, useRef, useState, useCallback } from "react";

// Single full-screen project hero matching the reference
export default function OurProjects() {
  const ctaHref = "#";
  const backgrounds = useMemo(() => ["#7bb3f0", "#339cf3", "#0184f1", "#005a9c"], []);
  const projects = useMemo(() => [
    {
      title: "ScheduleX",
      image: "/assets/ScheduleX.png",
      href: "https://schedulex.ai",
      description: "ScheduleX is an AI-powered scheduling platform built for private K–12 schools in the US - where legacy SIS systems fell short. Built entirely by us, it replaces months of manual work with conflict-free, optimized schedules in seconds.",
    },
    {
      title: "Green Portfolio",
      image: "/assets/GreenPortfolio.png",
      href: "https://greenportfolio.co/",
      description: "A robust investment tech platform built to simplify wealth creation for retail and HNI investors. Users can seamlessly invest in PMS, AIFs, and Smallcases, track performance, explore strategies, and access expert-curated insights—all from a single interface.",
    },
    {
      title: "Suraag Capital",
      image: "/assets/Suraag2.png",
      href: "https://www.suraagcapital.com/",
      description: "We serve as the tech backbone for Suraag Capital, architecting scalable data pipelines and AI-powered research engines for public-market investing",
    },
    {
      title: "RealEase",
      image: "/assets/RealEase-2.webp",
      href: "https://www.example.com/",
      description: "We built a unified platform for RealEase to help real estate owners manage property data and legal documentation with ease. From smart uploads to centralized dashboards and secure sharing, the platform reduces legal friction and boosts operational clarity.",
    },
  ], []);

  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastScrollYRef = useRef<number>(0);

  // Optimized scroll handler with RAF throttling
  const handleScroll = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }
    
    rafRef.current = requestAnimationFrame(() => {
      const section = sectionRef.current;
      if (!section) return;
      
      const stepCount = projects.length;
      const rect = section.getBoundingClientRect();
      const viewportH = window.innerHeight || 1;
      const sectionTop = window.scrollY + rect.top;
      const centerY = window.scrollY + viewportH * 0.5;
      const raw = (centerY - sectionTop) / viewportH;
      const clamped = Math.max(0, Math.min(stepCount - 1, raw));
      
      setActiveIndex((prev) => {
        // hysteresis: require 0.5 of a step before switching for smoother transitions
        if (clamped > prev + 0.5 && prev < stepCount - 1) return prev + 1;
        if (clamped < prev - 0.5 && prev > 0) return prev - 1;
        return prev;
      });
    });
  }, [projects.length]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    
    // Initial calculation
    handleScroll();
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [handleScroll]);

  return (
    <section id="our-work" ref={sectionRef} className="w-full text-white">
      <div className="relative">
        {/* Sticky viewport holding the active card */}
        <div className="sticky top-0 min-h-screen grid place-items-center px-6" style={{ backgroundColor: backgrounds[activeIndex] }}>
          <div className="max-w-6xl w-full mx-auto py-16 md:py-24">
            <header className="w-full flex justify-center">
              <h2 className="mt-4 md:mt-6 mb-20 md:mb-28 text-center text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight font-medium">OUR WORK</h2>
            </header>

            {/* Layered cards that transition in-place */}
            <div className="relative min-h-[520px]">
              {projects.map((project, idx) => {
                const isActive = idx === activeIndex;
                const translate = isActive ? "translate-y-0" : "translate-y-6";
                const scale = isActive ? "scale-100" : "scale-95";
                const opacity = isActive ? "opacity-100" : "opacity-0";

                return (
                  <div key={project.title} className={`absolute inset-0 transition-all duration-500 ease-out will-change-transform ${translate} ${scale} ${opacity} ${isActive ? 'pointer-events-auto' : 'pointer-events-none'}`}>
                    {/* Main content container */}
                    <div className="flex flex-col lg:items-center justify-center min-h-full px-6">
                      {/* Project title - positioned differently for mobile vs desktop */}
                      <h2 
                        className="pointer-events-none select-none mb-8 lg:mb-0 lg:absolute lg:-top-12 lg:left-1 text-[12vw] md:text-[140px] font-semibold leading-none"
                        style={{ 
                          color: idx <= 1 ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.2)'
                        }}
                      >
                        {project.title}
                      </h2>
                      
                      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-8 lg:gap-16 w-full max-w-7xl items-center">
                        {/* Left side - Image */}
                        <div className="relative z-10 w-full rounded-2xl overflow-hidden shadow-2xl">
                          <div className="absolute inset-0 pointer-events-none" style={{ boxShadow: "0 40px 120px rgba(0,0,0,0.35)" }} />
                          <div className="relative bg-black/90">
                            <div className="relative w-full aspect-[16/9]">
                              <Image src={project.image} alt={project.title} fill sizes="(min-width: 1024px) 50vw, (min-width: 640px) 60vw, 85vw" className="object-cover" />
                            </div>
                          </div>
                        </div>

                        {/* Right side - Content */}
                        <div className="flex flex-col justify-center space-y-6 lg:space-y-8">
                          <p className="text-lg md:text-xl text-white/90 leading-relaxed">
                            {project.description}
                          </p>
                          <div className="pt-2">
                            <a 
                              href={project.href} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer" 
                              style={{ backgroundColor: '#ffffeb', color: backgrounds[activeIndex] }}
                            >
                              View project
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Vertical progress indicators - fixed to right side */}
            <div className="fixed right-6 md:right-8 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-20">
              {projects.map((_, idx) => (
                <div
                  key={idx}
                  className={`w-2 rounded-full transition-all duration-300 ${
                    idx === activeIndex 
                      ? 'h-12 bg-white' 
                      : 'h-2 bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Scroll steps placed after sticky so distance is consumed while pinned */}
        {/* Extra hold time for first project, then standard transitions */}
        <div aria-hidden className="pointer-events-none">
          {/* First project gets extra hold time */}
          <div className="h-[100vh]" />
          {projects.slice(0, -1).map((_, idx) => (
            <div key={idx} data-step={idx} className="h-[150vh]" />
          ))}
        </div>
      </div>
    </section>
  );
}

