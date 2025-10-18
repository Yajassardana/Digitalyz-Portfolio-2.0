"use client";
import { useMemo } from "react";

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
          We Build It <span style={{ color: '#0184f1' }}>Like It Ours</span>.
        </h2>

        <ul
          className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 md:gap-x-12 gap-y-10 md:gap-y-14 divide-y sm:divide-y-0 sm:divide-x"
          style={{ borderColor: "color-mix(in srgb, #1d1c1b 18%, transparent)" }}
        >
          {principles.map((item) => (
            <li key={item.title} className="pt-8 pb-8 sm:pt-0 sm:px-8 md:px-10 space-y-3 md:space-y-4">
              <h3 className="text-2xl md:text-3xl font-semibold" style={{ color: '#1d1c1b' }}>{item.title}</h3>
              <p className="text-base md:text-lg opacity-90" style={{ color: '#1d1c1b' }}>{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}


