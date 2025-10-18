export default function WhoWeAre() {
  return (
    <section id="who-we-are" className="w-full px-6 py-20 sm:py-24 md:py-28 overflow-x-hidden" style={{ backgroundColor: '#ffffeb' }}>
      <div className="max-w-7xl mx-auto">
        {/* Main Content Section */}
        <div className="flex justify-between items-start">
          {/* Left: Description */}
          <div className="flex-1 max-w-md">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium uppercase tracking-tight mb-6" style={{ color: '#0184f1' }}>
              WHO WE ARE
            </h2>
            <h3 className="leading-tight font-medium text-base sm:text-lg md:text-xl lg:text-xl xl:text-xl break-words hyphens-auto whitespace-normal" style={{ color: '#1d1c1b' }}>
              <span className="block">We join founders as their embedded tech team, solving complex engineering problems </span>
              <span className="block"> and shaping products built to last.</span>
              {/* <span className="block">as much as speed.</span> */}
            </h3>
          </div>

          {/* Right: What We Do List */}
          <div className="flex-1 max-w-sm ml-8 lg:ml-12 xl:ml-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium uppercase tracking-tight mb-6" style={{ color: '#0184f1' }}>
              OUR SERVICES
            </h2>
            <ul className="space-y-3">
              <li className="text-sm sm:text-base md:text-lg font-medium uppercase tracking-wide" style={{ color: '#1d1c1b' }}>
                Backend & API Architecture
              </li>
              <li className="text-sm sm:text-base md:text-lg font-medium uppercase tracking-wide" style={{ color: '#1d1c1b' }}>
                Frontend & Web Interfaces
              </li>
              <li className="text-sm sm:text-base md:text-lg font-medium uppercase tracking-wide" style={{ color: '#1d1c1b' }}>
                Product + Technical Strategy
              </li>
              <li className="text-sm sm:text-base md:text-lg font-medium uppercase tracking-wide" style={{ color: '#1d1c1b' }}>
                DevOps & Infrastructure
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}


