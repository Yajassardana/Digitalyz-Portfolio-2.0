export default function WhoWeAre() {
  return (
    <section id="who-we-are" className="w-full px-6 py-20 sm:py-24 md:py-28 overflow-x-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Who We Are Section */}
        <div className="grid grid-cols-12 gap-6 md:gap-8 lg:gap-12 xl:gap-16 mb-16 sm:mb-20 md:mb-24">
          {/* Left: Section label */}
          <div className="col-span-12 sm:col-span-3 md:col-span-3 lg:col-span-3 xl:col-span-3 min-w-0">
            <h3 className="uppercase tracking-wide font-medium text-2xl sm:text-3xl md:text-4xl opacity-90">
              Who are we?
            </h3>
          </div>

          {/* Right: Description */}
          <div className="col-span-12 sm:col-span-9 md:col-span-9 lg:col-span-9 xl:col-span-9 text-right min-w-0">
            <h2 className="leading-tight font-medium text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl break-words hyphens-auto whitespace-normal max-w-full">
              <span className="block">A product-minded engineering team</span>
              <span className="block">that builds fast, reliable, and scalable systems</span>
              <span className="block">for founders who care about craft</span>
              <span className="block">as much as speed.</span>
            </h2>
          </div>
        </div>

        {/* What We Do Section */}
        <div className="text-center">
          <h3 className="uppercase tracking-wide font-medium text-2xl sm:text-3xl md:text-4xl opacity-90 mb-8">
            What we do
          </h3>
          <p className="text-lg sm:text-xl md:text-2xl opacity-90 max-w-4xl mx-auto">
            This section will be updated with detailed information about our services and offerings.
          </p>
        </div>
      </div>
    </section>
  );
}


