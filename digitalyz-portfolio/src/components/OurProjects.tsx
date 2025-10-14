import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

// Single full-screen project hero matching the reference
export default function OurProjects() {
  const imageSrc = "/globe.svg"; // placeholder; replace with real screenshots per project
  const ctaHref = "#";
  // const titles = useMemo(() => ["ScheduleX", "Vyaapti", "RealEase", "Green Portfolio"], []);
  const backgrounds = useMemo(() => ["#0184f1", "#99cdf9", "#004278", "#339cf3"], []);
  const projects = useMemo(() => [
    {
      title: "ScheduleX",
      image: "/assets/ScheduleX.png",
      href: "#",
    },
    {
      title: "Green Portfolio",
      image: "/assets/GreenPortfolio.png",
      href: "#",
    },
    {
      title: "Vyaapti",
      image: "/vyaapti.png",
      href: "#",
    },
    {
      title: "RealEase",
      image: "/realease.png",
      href: "#",
    },
  ], []);

  const [activeIndex, setActiveIndex] = useState(0);
  const stepsRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  // Derive active index from scroll position relative to the section (with hysteresis and rAF)
  useEffect(() => {
    let ticking = false;
    const compute = () => {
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
        // hysteresis: require 0.6 of a step before switching
        if (clamped > prev + 0.6 && prev < stepCount - 1) return prev + 1;
        if (clamped < prev - 0.6 && prev > 0) return prev - 1;
        return prev;
      });
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(compute);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    compute();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [projects.length]);

  return (
    <section id="our-work" ref={sectionRef} className="w-full text-white">
      <div className="relative">
        {/* Sticky viewport holding the active card */}
        <div className="sticky top-0 min-h-screen grid place-items-center px-6" style={{ backgroundColor: backgrounds[activeIndex] }}>
          <div className="max-w-6xl w-full mx-auto py-16 md:py-24">
            <header className="w-full flex justify-center">
              <h2 className="mt-4 md:mt-6 mb-20 md:mb-28 text-center text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[72px] leading-none font-medium">Our work</h2>
            </header>

            {/* Layered cards that transition in-place */}
            <div className="relative min-h-[520px]">
              {projects.map((project, idx) => {
                const isActive = idx === activeIndex;
                const translate = isActive ? "translate-y-0" : "translate-y-6";
                const scale = isActive ? "scale-100" : "scale-95";
                const opacity = isActive ? "opacity-100" : "opacity-0";

                return (
                  <div key={project.title} className={`absolute inset-0 grid place-items-center transition-all duration-500 ease-out will-change-transform ${translate} ${scale} ${opacity}`} aria-hidden={!isActive}>
                    {/* Project name behind the image, top-left */}
                    <h2 className="pointer-events-none select-none absolute -top-12 left-1 text-[14vw] md:text-[140px] font-semibold leading-none text-black/20 z-0">
                      {project.title}
                    </h2>
                    <div className="relative z-10 w-full max-w-2xl md:max-w-3xl rounded-2xl overflow-hidden shadow-2xl mt-16 md:mt-24">
                      <div className="absolute inset-0 pointer-events-none" style={{ boxShadow: "0 40px 120px rgba(0,0,0,0.35)" }} />
                      <div className="relative bg-black/90">
                        <div className="relative w-full aspect-[16/9]">
                          <Image src={project.image} alt={project.title} fill sizes="(min-width: 1024px) 35vw, (min-width: 640px) 60vw, 85vw" className="object-cover" />
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 md:mt-12 flex items-center justify-center gap-4">
                      <a href={ctaHref} className="inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-semibold bg-black text-white/95 ring-1 ring-black/20 hover:opacity-90">View project</a>
                      <a href="#projects" className="text-sm underline underline-offset-4">View all projects</a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Scroll steps placed after sticky so distance is consumed while pinned */}
        <div ref={stepsRef} aria-hidden className="pointer-events-none">
          {projects.map((_, idx) => (
            <div key={idx} data-step={idx} className="h-[100vh]" />
          ))}
        </div>
      </div>
    </section>
  );
}

