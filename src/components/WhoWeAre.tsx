export default function WhoWeAre() {
  return (
    <section id="who-we-are" className="w-full px-6 py-20 sm:py-24 md:py-28 overflow-x-hidden" style={{ backgroundColor: '#ffffeb' }}>
      <div className="max-w-7xl mx-auto">
        {/* Main Content Section */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 md:gap-0">
          {/* Left: Description */}
          <div className="flex-1 max-w-md">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium uppercase tracking-tight mb-6" style={{ color: '#0184f1' }}>
              WHO WE ARE
            </h2>
            <h3 className="leading-tight font-medium text-base sm:text-lg md:text-xl lg:text-xl xl:text-xl break-words hyphens-auto whitespace-normal" style={{ color: '#1d1c1b' }}>
              <span className="block">We are engineers who become part of your journey, embedded alongside founders,  </span>
              <span className="block">solving hard problems, and shaping products built to last.</span>
            </h3>
          </div>

          {/* Right: What We Do List */}
          <div className="flex-1 max-w-sm md:ml-8 lg:ml-12 xl:ml-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium uppercase tracking-tight mb-6" style={{ color: '#0184f1' }}>
              WHAT WE DO
            </h2>
            <ul className="space-y-3">
              <li className="text-sm sm:text-base md:text-lg font-medium uppercase tracking-wide" style={{ color: '#1d1c1b' }}>
              Scalable Backend Systems
              </li>
              <li className="text-sm sm:text-base md:text-lg font-medium uppercase tracking-wide" style={{ color: '#1d1c1b' }}>
              Product-First Frontend Experiences
              </li>
              <li className="text-sm sm:text-base md:text-lg font-medium uppercase tracking-wide" style={{ color: '#1d1c1b' }}>
              Product-Led Technical Strategy
              </li>
              <li className="text-sm sm:text-base md:text-lg font-medium uppercase tracking-wide" style={{ color: '#1d1c1b' }}>
              Production-Ready Infrastructure
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}


