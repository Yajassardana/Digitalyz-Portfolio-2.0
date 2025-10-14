import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";

type ProjectCard = {
  id: string;
  client: string;
  tagline: string;
  imageSrc: string;
  ctaHref?: string;
};

// Sticky, IntersectionObserver-driven cards that change as you scroll
export default function OurProjects() {
  const projects: ProjectCard[] = useMemo(
    () => [
      { id: "p1", client: "Gazelle", tagline: "Fleet analytics dashboard redesign", imageSrc: "/globe.svg", ctaHref: "#" },
      { id: "p2", client: "BMW", tagline: "Parts distribution center UI", imageSrc: "/window.svg", ctaHref: "#" },
      { id: "p3", client: "Google Play", tagline: "Partner console workflows", imageSrc: "/next.svg", ctaHref: "#" },
      { id: "p4", client: "Vercel", tagline: "Deploy pipelines & insights", imageSrc: "/vercel.svg", ctaHref: "#" },
    ],
    []
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const stepsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const stepsRoot = stepsRef.current;
    if (!stepsRoot) return;
    const steps = Array.from(stepsRoot.querySelectorAll<HTMLElement>("[data-step]"));
    if (steps.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        let maxRatio = -1;
        let nextIndex = activeIndex;
        for (const e of entries) {
          const idxStr = e.target.getAttribute("data-step");
          const idx = idxStr ? parseInt(idxStr, 10) : 0;
          if (e.isIntersecting && e.intersectionRatio > maxRatio) {
            maxRatio = e.intersectionRatio;
            nextIndex = idx;
          }
        }
        if (maxRatio >= 0 && nextIndex !== activeIndex) setActiveIndex(nextIndex);
      },
      {
        // Focus detection around the center of the viewport to avoid early triggers
        root: null,
        rootMargin: "-40% 0px -40% 0px",
        threshold: [0.5],
      }
    );

    steps.forEach((s) => io.observe(s));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projects.length]);

  return (
    <section id="our-work" ref={sectionRef} className="w-full">
      <div className="relative">
        {/* Sticky viewport: content remains pinned while steps advance */}
        <div className="sticky top-0 min-h-screen grid place-items-center px-6">
          <div className="max-w-6xl w-full mx-auto">
            <header className="mb-6 md:mb-10 text-center">
              <p className="uppercase tracking-wide text-sm opacity-70">Our work</p>
            </header>

            <div className="relative aspect-[16/9] w-full overflow-hidden ring-1 ring-[#2a2927] bg-[color-mix(in_oklab,var(--foreground)_6%,var(--background))]">
              {projects.map((proj, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={proj.id}
                    className={
                      "absolute inset-0 grid grid-rows-[1fr_auto] items-center justify-items-center transition-opacity duration-500 ease-out " +
                      (isActive ? "opacity-100" : "opacity-0")
                    }
                    aria-hidden={!isActive}
                  >
                    <div className="w-full h-full grid place-items-center p-6">
                      <div className="grid gap-4 text-center">
                        <h3 className="text-4xl md:text-6xl font-semibold leading-[0.95]">{proj.client}</h3>
                        <p className="opacity-80 text-base md:text-lg">{proj.tagline}</p>
                      </div>
                    </div>
                    <div className="relative w-[72%] max-w-[800px] aspect-[16/9]">
                      <Image
                        src={proj.imageSrc}
                        alt={proj.client}
                        fill
                        sizes="(min-width: 768px) 60vw, 80vw"
                        className="object-contain"
                        priority={idx === 0}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-center gap-2">
              {projects.map((_, idx) => (
                <span
                  key={idx}
                  className={
                    "h-1.5 w-8 rounded-full transition-colors " +
                    (idx === activeIndex ? "bg-[#ffffeb]" : "bg-[#2a2927]")
                  }
                />
              ))}
            </div>

            <div className="mt-6 flex items-center justify-center gap-4">
              <a href="#contact" className="inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-semibold bg-[#ffffeb] text-[#1d1c1b] hover:opacity-90">View project</a>
              <a href="#our-work" className="text-sm underline underline-offset-4">View all projects</a>
            </div>
          </div>
        </div>

        {/* Scroll steps placed AFTER sticky so distance is consumed while pinned */}
        <div ref={stepsRef} aria-hidden className="pointer-events-none">
          {projects.map((p, idx) => (
            <div key={p.id} data-step={idx} className="h-[100vh]" />
          ))}
        </div>
      </div>
    </section>
  );
}

