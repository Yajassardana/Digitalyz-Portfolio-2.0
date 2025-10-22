"use client";
import { useState, useRef, useEffect } from "react";

type FaqItem = {
  question: string;
  answer: string;
};

const FAQS: FaqItem[] = [
  {
    question: "What separates Digitalyz from other agencies?",
    answer:
      "At Digitalyz, you don't get layers of middlemen, you get builders. Our founder and core team stay involved end to end, working directly with you to plan, architect, and ship your product with care and speed. \n\n We combine product thinking, engineering excellence, and design clarity to help founders build something they’re proud of. Every project gets the attention of senior engineers and product minds who understand the zero-to-one chaos and know how to make it scale. \n\nWe’re not an MVP agency. We’re your embedded tech team—equal parts engineering partner, product studio, and strategic consultant—built for founders who care about quality as much as velocity.",
  },
  {
    question: "What are your areas of expertise?",
    answer:
      "Our focus lies at the intersection of engineering and user experience.We help founders build and scale products end-to-end—covering architecture, backend systems, front-end development, and technical strategy. \n\n Whether it’s taking a prototype to production or stabilizing a product at scale, we specialize in building products that last, not just launch."
  },
  {
    question: "How much does hiring you cost?",
    answer:
    "Our pricing depends on your product’s stage and scope. We offer fixed-scope projects and monthly partnerships, and we’ll recommend the best fit after a quick discovery call. \n\n The goal is simple — help you ship a product that’s worth scaling, within a budget that makes sense"
  },
  {
    question: "What’s included in your pricing?",
    answer: "Our pricing covers end-to-end product support — from product planning and architecture to development, testing, and deployment. You’ll work directly with our core team of engineers, not intermediaries. \n\n We price for outcomes, not hours — everything needed to ship a high-quality, production-ready product is included."
  },
  {
    question: "What’s your policy on transparency and ownership of code?",
    answer:
    "Everything we build belongs to you. From the repo to the infrastructure, you’ll have full access throughout the project — no surprises, no black boxes. \n\n We work in the open, share progress in real time, and make sure you can keep building long after us"
    },
    
  {
    question: "What tech stack do you typically use?",
    answer:
      "We're technology-agnostic. But most projects involve React, Next.js, Node.js, Python, PostgreSQL, Firebase, AWS, and Vercel. We adapt based on product needs.",
  },
];

function Chevron({ expanded }: { expanded: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`h-6 w-6 transition-transform duration-300 ${expanded ? "rotate-180" : "rotate-0"}`}
    >
      <path
        d="M6 9l6 6 6-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AccordionPanel({
  expanded,
  labelledBy,
  children,
}: {
  expanded: boolean;
  labelledBy: string;
  children: React.ReactNode;
}) {
  const [inlineHeight, setInlineHeight] = useState<string>("0px");
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = contentRef.current;
    if (!node) return;

    const startAnimation = () => setIsAnimating(true);
    const endAnimation = () => setIsAnimating(false);

    node.addEventListener("transitionstart", startAnimation);
    node.addEventListener("transitionend", endAnimation);

    // Open
    if (expanded) {
      // Set to current height to start from, then to target scrollHeight next frame
      const target = `${node.scrollHeight}px`;
      setInlineHeight(target);
      const raf = requestAnimationFrame(() => {
        setInlineHeight(`${node.scrollHeight}px`);
      });
      return () => cancelAnimationFrame(raf);
    }

    // Close
    setInlineHeight("0px");

    return () => {
      node.removeEventListener("transitionstart", startAnimation);
      node.removeEventListener("transitionend", endAnimation);
    };
  }, [expanded]);

  // Keep height in sync if content changes while open
  useEffect(() => {
    if (!expanded) return;
    const node = contentRef.current;
    if (!node) return;
    const observer = new ResizeObserver(() => {
      setInlineHeight(`${node.scrollHeight}px`);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [expanded]);

  return (
    <div
      id={labelledBy.replace("button", "panel")}
      role="region"
      aria-labelledby={labelledBy}
      className="overflow-hidden will-change-[height,opacity] transition-[height,opacity] duration-300 ease-out"
      style={{ height: expanded ? inlineHeight : "0px", opacity: expanded ? 1 : 0.02 }}
    >
      <div ref={contentRef} className="pt-4 md:pt-5 pr-8 text-base md:text-lg opacity-90 max-w-4xl" style={{ color: '#1d1c1b' }}>
        {children}
      </div>
    </div>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="w-full px-6 py-24 sm:py-28 md:py-32" style={{ backgroundColor: '#ffffeb' }}>
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight font-medium tracking-tight uppercase select-none mb-8" style={{ color: '#1d1c1b' }}>
          QUESTIONS ANSWERED
        </h2>

        {/* List with subtle separators between items */}
        <div
          className="divide-y"
          style={{ borderColor: "color-mix(in srgb, #1d1c1b 20%, transparent)" }}
        >
          {FAQS.map((item, index) => {
            const expanded = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;
            return (
              <div key={item.question} className="py-6 md:py-8">
                <button
                  id={buttonId}
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() => toggle(index)}
                  className="w-full text-left flex items-center gap-4 md:gap-6 justify-between focus:outline-none group rounded-lg -mx-2 px-2 will-change-transform transition-transform duration-300 ease-out hover:scale-[1.03] md:hover:scale-[1.04] focus-visible:scale-[1.02] focus-visible:ring-2 focus-visible:ring-[color:#1d1c1b]/30"
                >
                  <span className="flex-1 text-2xl sm:text-3xl md:text-4xl leading-tight" style={{ color: '#1d1c1b' }}>
                    {item.question}
                  </span>
                  <span className="shrink-0 text-[color:#1d1c1b]/80 group-hover:text-[color:#1d1c1b]">
                    <Chevron expanded={expanded} />
                  </span>
                </button>

                <AccordionPanel expanded={expanded} labelledBy={buttonId}>
                  {item.answer
                    .split("\n")
                    .map((paragraph, idx) => {
                      const text = paragraph.trim();
                      if (!text) return null;
                      return (
                        <p key={idx} className="mb-4 last:mb-0">
                          {text}
                        </p>
                      );
                    })}
                </AccordionPanel>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
