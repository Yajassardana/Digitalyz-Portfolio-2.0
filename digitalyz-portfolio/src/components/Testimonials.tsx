'use client';

import { useState, useEffect, useRef } from 'react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  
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

  // Handle scroll to update current index
  const handleScroll = () => {
    if (!scrollContainerRef.current) return;
    
    const container = scrollContainerRef.current;
    const scrollLeft = container.scrollLeft;
    const cardWidth = container.scrollWidth / testimonials.length;
    const newIndex = Math.round(scrollLeft / cardWidth);
    
    if (newIndex !== currentIndex && newIndex >= 0 && newIndex < testimonials.length) {
      setCurrentIndex(newIndex);
    }
  };

  // Scroll to specific testimonial
  const scrollToTestimonial = (index: number) => {
    if (!scrollContainerRef.current) return;
    
    const container = scrollContainerRef.current;
    const cardWidth = container.scrollWidth / testimonials.length;
    container.scrollTo({
      left: index * cardWidth,
      behavior: 'smooth'
    });
  };

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % testimonials.length;
      scrollToTestimonial(nextIndex);
    }, 4000);

    return () => clearInterval(interval);
  }, [currentIndex, testimonials.length]);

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


