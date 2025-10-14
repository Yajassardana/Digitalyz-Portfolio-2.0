export default function Testimonials() {
  const testimonialsTop = [
    {
      quote:
        "Digitalyz elevated our product experience while keeping the roadmap moving.",
      author: "Product Lead, SaaS",
    },
    {
      quote:
        "The team plugged into our workflow seamlessly and shipped pixel-perfect UI.",
      author: "Head of Engineering",
    },
    {
      quote:
        "Sharp strategy + beautiful execution. Results spoke for themselves.",
      author: "Founder, Fintech",
    },
    {
      quote: "Clear communication, fast iterations, and thoughtful design decisions.",
      author: "Design Director",
    },
  ];

  const testimonialsBottom = [
    {
      quote: "A reliable partner for complex UX challenges across web and mobile.",
      author: "VP Product",
    },
    {
      quote:
        "They anticipated edge cases we hadn’t even considered and solved them.",
      author: "CTO, Healthtech",
    },
    {
      quote:
        "From audit to launch — smooth process, strong craft, measurable impact.",
      author: "Growth Manager",
    },
    {
      quote: "Our stakeholders loved the clarity and polish of every deliverable.",
      author: "Program Manager",
    },
  ];

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="testimonials-sticky">
        {/* Top horizontal track */}
        <div className="testimonials-viewport" aria-hidden="true">
          <ul className="testimonials-track testimonials-track--top">
            {[...testimonialsTop, ...testimonialsTop].map((t, i) => (
              <li key={`top-${i}`} className="testimonial-card">
                <p className="testimonial-quote">{t.quote}</p>
                <span className="testimonial-author">{t.author}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Center heading */}
        <div className="testimonials-heading">
          <h2 className="testimonials-title">What clients say</h2>
        </div>

        {/* Bottom horizontal track */}
        <div className="testimonials-viewport" aria-hidden="true">
          <ul className="testimonials-track testimonials-track--bottom">
            {[...testimonialsBottom, ...testimonialsBottom].map((t, i) => (
              <li key={`bottom-${i}`} className="testimonial-card">
                <p className="testimonial-quote">{t.quote}</p>
                <span className="testimonial-author">{t.author}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}


