import Image from "next/image";
import Link from "next/link";

export default function FinalSection() {
  return (
    <section className="w-full px-6 py-24 sm:py-32 md:py-40 lg:py-48 md:min-h-[50vh] lg:min-h-[70vh]">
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
          <p className="text-2xl md:text-4xl lg:text-5xl leading-tight max-w-2xl">
            Partner with a developer agency that is as ambitious as you are.
          </p>
        </div>

        {/* Right side: Grouped Navigation + Contact with tighter internal spacing */}
        <div className="flex md:ml-auto w-full md:w-auto">
          <div className="w-full md:w-auto flex flex-col md:flex-row md:items-start gap-6">
            {/* Navigation */}
            <nav aria-label="Footer Navigation" className="min-w-[200px]">
              <h3 className="text-xs tracking-widest uppercase mb-6 opacity-80">Navigate</h3>
              <ul className="space-y-4 text-lg md:text-xl">
                <li>
                  <Link href="#" className="hover:underline">HomePage</Link>
                </li>
                <li>
                  <Link href="#work" className="hover:underline">Work</Link>
                </li>
                <li>
                  <Link href="#about" className="hover:underline">About</Link>
                </li>
                <li>
                  <Link href="#contact" className="hover:underline">Contact Us</Link>
                </li>
              </ul>
            </nav>

            {/* Contact details */}
            <div className="min-w-[200px] text-left md:text-right">
              <h3 className="text-xs tracking-widest uppercase mb-2 opacity-80">Contact Deets</h3>
              <a href="mailto:digitalyz@gmail.com" className="text-lg md:text-xl hover:underline">digitalyz@gmail.com</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


