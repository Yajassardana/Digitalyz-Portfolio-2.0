"use client";
import { useEffect, useMemo, useRef, useState } from "react";

type Principle = {
  title: string;
  description: string;
};

export default function BuildItLikeOurs() {
  const principles: Principle[] = useMemo(
    () => [
      {
        title: "Embedded, Not Outsourced",
        description:
          "We work as part of your team, same rituals, shared context, and direct ownership — so execution is faster and outcomes are aligned.",
      },
      {
        title: "Fast, But Never Fragile",
        description:
          "Speed with engineering discipline. We ship in small, safe increments with strong foundations so velocity improves over time.",
      },
      {
        title: "Product-Led Engineering",
        description:
          "Every technical decision ties back to user value and roadmap impact. We prioritize what moves the product forward.",
      },
      {
        title: "Transparency by Default",
        description:
        "You own everything — code, infra, and documentation. We work in shared repos, clear updates, no black boxes."
      },
    ],
    []
  );

  return (
    <section className="w-full px-6 py-24 sm:py-32 md:py-36" style={{ backgroundColor: '#ffffeb' }}>
      <div className="max-w-7xl mx-auto">
        <h2 className="uppercase leading-[0.9] font-medium text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[120px] tracking-tight mb-14 md:mb-20" style={{ color: '#1d1c1b' }}>
          We Build It <span style={{ color: '#0184f1' }}>Like Its Ours</span>.
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
          {principles.map((item, index) => (
            <RevealOnView key={item.title} index={index}>
              <div 
                className="p-6 md:p-8 space-y-3 md:space-y-4 rounded-lg"
                style={{ 
                  backgroundColor: '#ffffeb',
                  boxShadow: '0 8px 32px rgba(29, 28, 27, 0.15), 0 4px 16px rgba(29, 28, 27, 0.1)',
                  border: '1px solid rgba(29, 28, 27, 0.1)'
                }}
              >
                <h3 className="text-2xl md:text-3xl font-semibold" style={{ color: '#1d1c1b' }}>{item.title}</h3>
                <p className="text-base md:text-lg opacity-90" style={{ color: '#1d1c1b' }}>{item.description}</p>
              </div>
            </RevealOnView>
          ))}
        </div>
      </div>
    </section>
  );
}

function RevealOnView({ children, index }: { children: React.ReactNode; index: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.disconnect();
            break;
          }
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`will-change-transform transition-[opacity,filter,transform] duration-700 ease-out ${
        visible ? "opacity-100 blur-0 translate-y-0" : "opacity-40 blur-[2px] translate-y-6"
      }`}
      style={{ transitionDelay: visible ? `${index * 60}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}

