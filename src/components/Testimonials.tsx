'use client';

import { useState, useEffect, useRef } from 'react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const autoRotateRef = useRef<NodeJS.Timeout | null>(null);

  const testimonials = [
    {
      quote: "Digitalyz elevated our product experience while keeping the roadmap moving.",
      author: "Product Lead, SaaS",
    },
    {
      quote: "The team plugged into our workflow seamlessly and shipped pixel-perfect UI.",
      author: "Head of Engineering",
    },
    {
      quote: "Sharp strategy + beautiful execution. Results spoke for themselves.",
      author: "Founder, Fintech",
    },
    {
      quote: "Clear communication, fast iterations, and thoughtful design decisions.",
      author: "Design Director",
    },
    {
      quote: "A reliable partner for complex UX challenges across web and mobile.",
      author: "VP Product",
    },
    {
      quote: "They anticipated edge cases we hadn't even considered and solved them.",
      author: "CTO, Healthtech",
    },
    {
      quote: "From audit to launch — smooth process, strong craft, measurable impact.",
      author: "Growth Manager",
    },
    {
      quote: "Our stakeholders loved the clarity and polish of every deliverable.",
      author: "Program Manager",
    },
  ];

  // Update current index based on which card is centered in the viewport
  const handleScroll = () => {
    if (!scrollContainerRef.current) return;
    
    const container = scrollContainerRef.current;
    const scrollLeft = container.scrollLeft;
    const containerWidth = container.offsetWidth;
    
    // Find which card is closest to the center
    const cards = container.querySelectorAll('.testimonial-card');
    const containerCenter = scrollLeft + containerWidth / 2;
    
    let closestIndex = 0;
    let closestDistance = Infinity;
    
    cards.forEach((card, index) => {
      const cardElement = card as HTMLElement;
      const cardLeft = cardElement.offsetLeft;
      const cardCenter = cardLeft + cardElement.offsetWidth / 2;
      const distance = Math.abs(containerCenter - cardCenter);
      
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });
    
    if (closestIndex !== currentIndex) {
      setCurrentIndex(closestIndex);
    }
  };

  // Scroll to specific testimonial
  const scrollToTestimonial = (index: number) => {
    if (!scrollContainerRef.current) return;
    
    const container = scrollContainerRef.current;
    const cards = container.querySelectorAll('.testimonial-card');
    const targetCard = cards[index] as HTMLElement;
    
    if (!targetCard) return;
    
    // Calculate scroll position to center the card within the container
    const containerWidth = container.offsetWidth;
    const cardLeft = targetCard.offsetLeft;
    const cardWidth = targetCard.offsetWidth;
    const scrollLeft = cardLeft - (containerWidth / 2) + (cardWidth / 2);
    
    // Scroll within the container only (does not affect page scroll)
    container.scrollTo({
      left: scrollLeft,
      behavior: 'smooth'
    });
  };

  // Initialize scroll detection and auto-rotate testimonials
  useEffect(() => {
    // Set initial active card based on scroll position
    handleScroll();

    const startAutoRotate = () => {
      autoRotateRef.current = setInterval(() => {
        setCurrentIndex((prevIndex) => {
          const nextIndex = (prevIndex + 1) % testimonials.length;
          scrollToTestimonial(nextIndex);
          return nextIndex;
        });
      }, 4000);
    };

    startAutoRotate();

    return () => {
      if (autoRotateRef.current) {
        clearInterval(autoRotateRef.current);
      }
    };
  }, [testimonials.length]);

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="testimonials-container">
        <div className="testimonials-heading">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight font-medium tracking-tight uppercase" style={{ color: '#ffffeb' }}>What clients say</h2>
        </div>
        
        <div 
          className="testimonials-scroll-container"
          ref={scrollContainerRef}
          onScroll={handleScroll}
        >
          <div className="testimonials-scroll-content">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`testimonial-card testimonial-card--scroll ${
                  index === currentIndex ? 'testimonial-card--active' : ''
                }`}
                onClick={() => scrollToTestimonial(index)}
              >
                <div className="testimonial-content">
                  <p className="testimonial-quote">{testimonial.quote}</p>
                  <div className="testimonial-line"></div>
                  <span className="testimonial-author">{testimonial.author}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="testimonials-dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`testimonial-dot ${index === currentIndex ? 'testimonial-dot--active' : ''}`}
              onClick={() => scrollToTestimonial(index)}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}


