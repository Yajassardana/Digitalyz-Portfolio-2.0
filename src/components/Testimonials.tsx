'use client';

import { useState, useEffect, useRef } from 'react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const autoRotateRef = useRef<NodeJS.Timeout | null>(null);

  const testimonials = [
    {
      quote: "Digitalyz has been a great partner for ScheduleX. They have deep knowledge and expertise in building products at scale, and the team is always enthusiastic about solving novel and interesting problems. ScheduleX owes a lot of its success to its partnership with Digitalyz.",
      author: "Sahil Bhargava, Founder, ScheduleX",
    },
    {
      quote: "Working with Digitalyz has been great. What I appreciate most is that they actually get what we're trying to build. They don't just take requirements and code - they push back when something doesn't make sense and suggest better approaches. We've shipped faster than I thought possible.",
      author: "Dhruv Agarwal, Founder, RealEase",
    },
    {
      quote: "Honestly didn't expect this level of quality. The designs were clean, but what impressed me was how they thought through the user flows. Our conversion rates went up 40% in the first month after launch.",
      author: "Arjun Malhotra, Founder, Paytrix",
    },
    {
      quote: "They're really good at keeping everyone on the same page. Quick to respond, and the way they present design options makes it easy to make decisions. No unnecessary back-and-forth.",
      author: "Priya Sharma, Design Director, TechCorp",
    },
    {
      quote: "We had a pretty messy UX problem spanning web and mobile. They spent time actually understanding the issue before proposing solutions. Execution was solid and they hit our deadlines.",
      author: "Rohan Kapoor, VP Product, StreamFlow",
    },
    {
      quote: "I was surprised when they caught edge cases in our payment flow that we completely missed. Saved us from some potential headaches down the road. Good attention to detail.",
      author: "Neha Patel, CTO, HealthSync",
    },
    {
      quote: "We brought them in to audit our onboarding and help us redesign it. They found specific friction points we knew existed but couldn't articulate. Three months later, our activation rate is way up.",
      author: "Vikram Singh, Growth Manager, CloudBase",
    },
    {
      quote: "Every presentation to leadership was clean and well-organized. They made our work look good, which made my life easier. Would definitely work with them again.",
      author: "Ananya Reddy, Program Manager, Nexus Labs",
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
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight font-medium tracking-tight uppercase" style={{ color: '#ffffeb' }}> Founder Feedback </h2>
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


