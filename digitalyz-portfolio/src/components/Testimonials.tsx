'use client';

import { useState, useEffect } from 'react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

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

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const getVisibleTestimonials = () => {
    const visible = [];
    // Show 5 cards: 2 left, center, 2 right
    for (let i = -2; i <= 2; i++) {
      const index = (currentIndex + i + testimonials.length) % testimonials.length;
      visible.push({
        ...testimonials[index],
        index: index,
        position: i,
      });
    }
    return visible;
  };

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="testimonials-container">
        <div className="testimonials-heading">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight font-medium tracking-tight uppercase" style={{ color: '#ffffeb' }}>What clients say</h2>
        </div>
        
        <div className="testimonials-carousel">
          {getVisibleTestimonials().map((testimonial, i) => (
            <div
              key={`${testimonial.index}-${i}`}
              className={`testimonial-card ${
                testimonial.position === 0 ? 'testimonial-card--center' : 
                testimonial.position === -1 || testimonial.position === 1 ? 'testimonial-card--side' :
                'testimonial-card--edge'
              }`}
              style={{
                transform: `translateX(${testimonial.position * (isMobile ? 110 : 130)}%) translateZ(${
                  testimonial.position === 0 ? 0 : 
                  testimonial.position === -1 || testimonial.position === 1 ? -20 : -40
                }px) scale(${
                  testimonial.position === 0 ? 1 : 
                  testimonial.position === -1 || testimonial.position === 1 ? 0.85 : 0.7
                })`,
                opacity: testimonial.position === 0 ? 1 : 
                         testimonial.position === -1 || testimonial.position === 1 ? 0.8 : 0.5,
                zIndex: testimonial.position === 0 ? 3 : 
                        testimonial.position === -1 || testimonial.position === 1 ? 2 : 1,
              }}
            >
              <div className="testimonial-content">
                <p className="testimonial-quote">{testimonial.quote}</p>
                <div className="testimonial-line"></div>
                <span className="testimonial-author">{testimonial.author}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="testimonials-dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`testimonial-dot ${index === currentIndex ? 'testimonial-dot--active' : ''}`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}


