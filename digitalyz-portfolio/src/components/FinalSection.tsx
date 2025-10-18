import Image from "next/image";

export default function FinalSection() {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const href = e.currentTarget.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start' 
        });
      }
    }
  };
  return (
    <section className="w-full px-6 py-24 sm:py-32 md:py-40 lg:py-48 md:min-h-[50vh] lg:min-h-[70vh]" style={{ backgroundColor: '#000000' }}>
      <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row items-start justify-between gap-12">
        {/* Left: Logo + headline */}
        <div className="flex flex-col gap-8 md:gap-10 -ml-1 sm:-ml-2 md:-ml-4 lg:-ml-8 -translate-y-1 sm:-translate-y-2 md:-translate-y-3 lg:-translate-y-4 transition-transform">
          <div className="w-[260px] md:w-[320px]">
            <Image
              src="/assets/Digitalyz Logo.svg"
              alt="Digitalyz logo"
              width={640}
              height={200}
              priority
            />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight font-medium max-w-2xl" style={{ color: '#ffffeb' }}>
            Partner with a developer studio that is as ambitious as you are.
          </h2>
        </div>

        {/* Right side: Grouped Navigation + Contact with tighter internal spacing */}
        <div className="flex md:ml-auto w-full md:w-auto">
          <div className="w-full md:w-auto flex flex-col md:flex-row md:items-start gap-6">
            {/* Navigation */}
            <nav aria-label="Footer Navigation" className="min-w-[200px]">
              <h3 className="text-xs tracking-widest uppercase mb-6 opacity-80" style={{ color: '#ffffeb' }}>Navigate</h3>
              <ul className="space-y-4 text-lg md:text-xl">
                <li>
                  <a href="#hero-section" onClick={handleLinkClick} className="hover:underline" style={{ color: '#ffffeb' }}>HomePage</a>
                </li>
                <li>
                  <a href="#our-work" onClick={handleLinkClick} className="hover:underline" style={{ color: '#ffffeb' }}>Work</a>
                </li>
                <li>
                  <a href="#who-we-are" onClick={handleLinkClick} className="hover:underline" style={{ color: '#ffffeb' }}>About</a>
                </li>
                <li>
                  <a href="#contact" onClick={handleLinkClick} className="hover:underline" style={{ color: '#ffffeb' }}>Contact Us</a>
                </li>
              </ul>
            </nav>

            {/* Contact details */}
            <div className="min-w-[200px] text-left md:text-right">
              <h3 className="text-xs tracking-widest uppercase mb-2 opacity-80" style={{ color: '#ffffeb' }}>Contact Deets</h3>
              <a href="mailto:hello@digitalyz.com" className="text-lg md:text-xl hover:underline" style={{ color: '#ffffeb' }}>hello@digitalyz.in</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


