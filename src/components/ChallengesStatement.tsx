"use client";
import { useEffect, useMemo, useRef, useState } from "react";

type CardItem = {
  heading: string;
  body: string;
};

function clamp01(value: number): number {
  if (value < 0) return 0;
  if (value > 1) return 1;
  return value;
}

export default function ChallengesStatement() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState<number>(0);
  const [expandedCardIndex, setExpandedCardIndex] = useState<number>(-1);

  const cards: CardItem[] = useMemo(
    () => [
      {
        heading: "Hiring is Hard",
        body:
        "Hiring senior engineers takes 6+ months and $200k+ in recruiting costs. Finding ones who think like founders? Nearly impossible."
      },
      {
        heading: "Product and Engineering Don’t Always Speak the Same Language",
        body:
        "You know what you want to build — but translating that into scalable systems can be messy. The gap between vision and implementation slows everything down."
      },
      {
        heading: "Complexity Compounds Fast",
        body:
        "As your product grows, so does the complexity — APIs, data pipelines, infra, monitoring, security. Every new layer adds friction if it’s not architected right from the start."
      },
      {
        heading: "Performance Slips as You Scale",
        body:
        "Every feature adds weight — slower loads, more errors, frustrated users. What once felt sleek starts to feel sluggish, and your product experience begins to suffer."
      },
    ],
    []
  );

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const update = () => {
      const rect = node.getBoundingClientRect();
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight;

      const start = Math.min(viewportHeight, Math.max(0, viewportHeight - rect.top));
      const totalScrollable = rect.height + viewportHeight; // enter top to leave bottom
      const raw = (viewportHeight - rect.top) / totalScrollable;
      setProgress(clamp01(raw));

      // Determine which card should be expanded with hysteresis to prevent rapid switching
      const cardElements = node.querySelectorAll('[data-card-index]');
      let closestCardIndex = expandedCardIndex; // Preserve current state as default
      let closestDistance = Infinity;
      const hysteresisThreshold = 50; // pixels

      cardElements.forEach((cardElement, index) => {
        const cardRect = cardElement.getBoundingClientRect();
        const cardCenter = cardRect.top + cardRect.height / 2;
        const viewportCenter = viewportHeight / 2;
        const distance = Math.abs(cardCenter - viewportCenter);

        // Add hysteresis: only switch if significantly closer or if current card is far from center
        const currentCardElement = cardElements[expandedCardIndex];
        const shouldSwitch = expandedCardIndex === -1 || 
          (currentCardElement && Math.abs(currentCardElement.getBoundingClientRect().top + currentCardElement.getBoundingClientRect().height / 2 - viewportCenter) > hysteresisThreshold);

        if (distance < closestDistance && cardRect.top < viewportHeight && cardRect.bottom > 0 && shouldSwitch) {
          closestDistance = distance;
          closestCardIndex = index;
        }
      });

      // Only update if we found a card in view and it's different from current, otherwise keep the current state
      if (closestCardIndex !== -1 && closestCardIndex !== expandedCardIndex) {
        setExpandedCardIndex(closestCardIndex);
      }
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section id="challenges-statement" ref={sectionRef} className="w-full px-6 py-24 sm:py-28 md:py-32" style={{ backgroundColor: '#ffffeb' }}>
      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-6 md:gap-10">
        {/* Left: Vertical progress bar */}
        <div className="col-span-1 hidden sm:block">
          <div className="relative h-full">
            <div className="sticky top-24 h-[70vh] w-1 rounded-full overflow-hidden"
              style={{ backgroundColor: "color-mix(in srgb, #1d1c1b 20%, transparent)" }}
            >
              <div
                className="w-full h-0 rounded-full"
                style={{
                  height: `${Math.round(progress * 100)}%`,
                  backgroundColor: "#1d1c1b",
                  transition: "height 200ms linear",
                }}
              />
            </div>
          </div>
        </div>

        {/* Right: Heading and Cards */}
        <div className="col-span-12 sm:col-span-11">
          <h2 className="text-left uppercase leading-[0.9] font-medium text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl tracking-tight mb-10 md:mb-14" style={{ color: '#1d1c1b' }}>
          If You're <span style={{ color: '#0184f1' }}>Building</span>, You've Probably <span style={{ color: '#0184f1', whiteSpace: 'nowrap' }}>Hit These Walls</span>
          </h2>

          {/* Mobile: Stacked layout */}
          <div className="block sm:hidden">
            {cards.map((card, index) => (
              <MobileCard 
                key={card.heading} 
                card={card} 
                index={index} 
                isExpanded={expandedCardIndex === index}
              />
            ))}
          </div>

          {/* Desktop: Original layout */}
          <ul
            className="hidden sm:block divide-y"
            style={{ borderColor: "color-mix(in srgb, #1d1c1b 18%, transparent)" }}
          >
            {cards.map((card, index) => (
              <RevealOnView key={card.heading} index={index}>
                <li className="py-8 md:py-12">
                  <h3 className="text-2xl md:text-3xl font-semibold mb-3 md:mb-4" style={{ color: '#1d1c1b' }}>{card.heading}</h3>
                  <p className="text-base md:text-lg opacity-90" style={{ color: '#1d1c1b' }}>{card.body}</p>
                </li>
              </RevealOnView>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function MobileCard({ card, index, isExpanded }: { card: CardItem; index: number; isExpanded: boolean }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const updateVisibility = () => {
      const rect = node.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      // Card is visible when it's in the viewport
      const visible = rect.top < viewportHeight && rect.bottom > 0;
      setIsVisible(visible);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);
    
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  const backgrounds = ["#1d1c1b", "#ffffeb", "#1d1c1b", "#ffffeb"];
  const backgroundColor = backgrounds[index % 4];
  const textColor = index % 2 === 0 ? '#ffffeb' : '#1d1c1b';
  const numberColor = index % 2 === 0 ? '#ffffeb' : '#9ca3af';

  return (
    <div
      ref={ref}
      data-card-index={index}
      className="relative transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{
        backgroundColor,
        minHeight: isExpanded ? 'auto' : '120px',
        padding: isExpanded ? '64px 24px' : '48px 24px',
        opacity: isVisible ? 1 : 0.6,
        transform: isVisible ? 'scale(1)' : 'scale(0.95)',
      }}
    >
      {/* Number */}
      <div 
        className="absolute top-8 left-6 text-2xl font-light transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ 
          color: numberColor,
          opacity: isExpanded ? 1 : 0.7,
          transform: isExpanded ? 'translateY(0)' : 'translateY(-4px)'
        }}
      >
        {String(index + 1).padStart(2, '0')}
      </div>
      
      {/* Content */}
      <div className="transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]">
        <h3 
          className="text-3xl font-bold leading-tight transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ 
            color: textColor,
            marginBottom: isExpanded ? '16px' : '0px',
            transform: isExpanded ? 'translateY(0)' : 'translateY(4px)',
            width: '100%',
          }}
        >
          {(() => {
            const words = card.heading.split(' ');
            if (words.length <= 3) {
              // For 3 words or less, keep on one line
              return <div>{card.heading}</div>;
            } else {
              // For 4+ words, split into two lines
              const midPoint = Math.ceil(words.length / 2);
              const firstLine = words.slice(0, midPoint).join(' ');
              const secondLine = words.slice(midPoint).join(' ');
              return [
                <div key="line1">{firstLine}</div>,
                <div key="line2">{secondLine}</div>
              ];
            }
          })()}
        </h3>
        
        <div 
          className="transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden"
          style={{
            maxHeight: isExpanded ? '200px' : '0px',
            opacity: isExpanded ? 1 : 0,
            transform: isExpanded ? 'translateY(0)' : 'translateY(-8px)',
            transitionDelay: isExpanded ? '100ms' : '0ms',
          }}
        >
          <p 
            className="text-lg opacity-90"
            style={{ color: textColor, width: '100%' }}
          >
            {card.body}
          </p>
        </div>
      </div>
    </div>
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
      className={`will-change-transform transition-all duration-700 ease-out ${
        visible ? "opacity-100 blur-0 translate-y-0" : "opacity-40 blur-[2px] translate-y-6"
      }`}
      style={{ transitionDelay: visible ? `${index * 60}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}


