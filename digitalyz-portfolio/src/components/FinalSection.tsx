import Image from "next/image";
import Link from "next/link";

export default function FinalSection() {
  return (
    <section className="w-full px-6 py-24 sm:py-32 md:py-40 lg:py-48 md:min-h-[50vh] lg:min-h-[70vh]" style={{ backgroundColor: '#ffffeb' }}>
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
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight font-medium max-w-2xl" style={{ color: '#1d1c1b' }}>
            Partner with a developer agency that is as ambitious as you are.
          </h2>
        </div>

        {/* Right side: Grouped Navigation + Contact with tighter internal spacing */}
        <div className="flex md:ml-auto w-full md:w-auto">
          <div className="w-full md:w-auto flex flex-col md:flex-row md:items-start gap-6">
            {/* Navigation */}
            <nav aria-label="Footer Navigation" className="min-w-[200px]">
              <h3 className="text-xs tracking-widest uppercase mb-6 opacity-80" style={{ color: '#1d1c1b' }}>Navigate</h3>
              <ul className="space-y-4 text-lg md:text-xl">
                <li>
                  <Link href="#" className="hover:underline" style={{ color: '#1d1c1b' }}>HomePage</Link>
                </li>
                <li>
                  <Link href="#work" className="hover:underline" style={{ color: '#1d1c1b' }}>Work</Link>
                </li>
                <li>
                  <Link href="#about" className="hover:underline" style={{ color: '#1d1c1b' }}>About</Link>
                </li>
                <li>
                  <Link href="#contact" className="hover:underline" style={{ color: '#1d1c1b' }}>Contact Us</Link>
                </li>
              </ul>
            </nav>

            {/* Contact details */}
            <div className="min-w-[200px] text-left md:text-right">
              <h3 className="text-xs tracking-widest uppercase mb-2 opacity-80" style={{ color: '#1d1c1b' }}>Contact Deets</h3>
              <a href="mailto:hello@digitalyz.com" className="text-lg md:text-xl hover:underline" style={{ color: '#1d1c1b' }}>hello@digitalyz.in</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


