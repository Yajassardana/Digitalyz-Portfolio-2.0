export default function WhoWeAre() {
  return (
    <section id="who-we-are" className="w-full px-6 py-20 sm:py-24 md:py-28 overflow-x-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-10 md:gap-20 lg:gap-28 xl:gap-32">
        {/* Left: Section label */}
        <div className="col-span-12 sm:col-span-3 md:col-span-3 lg:col-span-3 xl:col-span-3 min-w-0">
          <h3 className="uppercase tracking-wide font-medium text-2xl sm:text-3xl md:text-4xl opacity-90">
            Who are we?
          </h3>
        </div>

        {/* Right: Description */}
        <div className="col-span-12 sm:col-span-9 md:col-span-9 lg:col-span-9 xl:col-span-9 text-right min-w-0">
          <h2 className="leading-[0.95] font-medium text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[44px] break-words hyphens-auto whitespace-normal max-w-full">
            <span className="block">A product-minded engineering team</span>
            <span className="block">that builds fast, reliable, and scalable systems</span>
            <span className="block">for founders who care about craft</span>
            <span className="block">as much as speed.</span>
          </h2>
        </div>
      </div>
    </section>
  );
}


