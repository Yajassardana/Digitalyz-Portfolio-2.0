'use client';

import { useState, useEffect, useRef } from 'react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  
  const originalTestimonials = [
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

  // Create infinite scroll testimonials by duplicating the array
  const testimonials = [...originalTestimonials, ...originalTestimonials, ...originalTestimonials];

  // Handle scroll to update current index and infinite scroll
  const handleScroll = () => {
    if (!scrollContainerRef.current || isTransitioning) return;
    
    const container = scrollContainerRef.current;
    const scrollLeft = container.scrollLeft;
    const cardWidth = container.scrollWidth / testimonials.length;
    const newIndex = Math.round(scrollLeft / cardWidth);
    
    // Calculate the actual index within the original testimonials
    const actualIndex = newIndex % originalTestimonials.length;
    
    if (actualIndex !== currentIndex) {
      setCurrentIndex(actualIndex);
    }
    
    // Handle infinite scroll - when reaching the end, jump back to the middle
    const totalCards = testimonials.length;
    const cardsPerSet = originalTestimonials.length;
    
    if (newIndex >= cardsPerSet * 2) {
      // We're in the third set, jump back to the middle of the second set
      setIsTransitioning(true);
      container.scrollTo({
        left: cardsPerSet * cardWidth,
        behavior: 'instant'
      });
      setTimeout(() => setIsTransitioning(false), 50);
    } else if (newIndex < cardsPerSet) {
      // We're in the first set, jump to the middle of the second set
      setIsTransitioning(true);
      container.scrollTo({
        left: cardsPerSet * cardWidth,
        behavior: 'instant'
      });
      setTimeout(() => setIsTransitioning(false), 50);
    }
  };

  // Scroll to specific testimonial (works with infinite scroll)
  const scrollToTestimonial = (index: number) => {
    if (!scrollContainerRef.current) return;
    
    const container = scrollContainerRef.current;
    const cardWidth = container.scrollWidth / testimonials.length;
    const cardsPerSet = originalTestimonials.length;
    
    // Calculate the target position in the middle set
    const targetPosition = (cardsPerSet + index) * cardWidth;
    
    container.scrollTo({
      left: targetPosition,
      behavior: 'smooth'
    });
  };

  // Auto-rotate testimonials (works with infinite scroll)
  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % originalTestimonials.length;
      scrollToTestimonial(nextIndex);
    }, 4000);

    return () => clearInterval(interval);
  }, [currentIndex, originalTestimonials.length]);

  // Initialize scroll position to the middle set for infinite scroll
  useEffect(() => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const cardWidth = container.scrollWidth / testimonials.length;
      const cardsPerSet = originalTestimonials.length;
      
      // Start in the middle set
      container.scrollLeft = cardsPerSet * cardWidth;
    }
  }, []);

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="testimonials-container">
        <div className="testimonials-heading">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight font-medium tracking-tight uppercase" style={{ color: '#ffffeb' }}>What clients say</h2>
        </div>
        
        <div 
          className={`testimonials-scroll-container ${isTransitioning ? 'transitioning' : ''}`}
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
          {originalTestimonials.map((_, index) => (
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


