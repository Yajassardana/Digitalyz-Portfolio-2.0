import Image from "next/image";

// Single full-screen project hero matching the reference
export default function OurProjects() {
  const project = {
    client: "Gazelle",
    tagline: "How a hat makes you feel is what a hat is all about.",
    imageSrc: "/globe.svg", // placeholder; replace with real screenshot
    ctaHref: "#",
  };
  const cards = Array.from({ length: 4 }, (_, i) => i);
  const backgrounds = ["#0184f1", "#99cdf9", "#004278", "#339cf3"];
  const titles = ["ScheduleX", "Vyaapti", "RealEase", "Green Portfolio"];

  return (
    <section id="our-work" className="w-full text-white">
      {cards.map((i) => (
        <div key={i} className="w-full min-h-screen grid place-items-center px-6" style={{ backgroundColor: backgrounds[i] }}>
          <div className="max-w-6xl w-full mx-auto py-16 md:py-24">
            <header className="w-full flex justify-center">
              <h2 className="mt-4 md:mt-6 mb-20 md:mb-28 text-center text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[72px] leading-none font-medium">
                Our work
              </h2>
            </header>

            <div className="relative grid place-items-center">
              {/* Project name behind the image, top-left */}
              <h2 className="pointer-events-none select-none absolute -top-12 left-1 text-[14vw] md:text-[140px] font-semibold leading-none text-black/20 z-0">
                {titles[i]}
              </h2>
              <div className="relative z-10 w-full max-w-2xl md:max-w-3xl rounded-2xl overflow-hidden shadow-2xl mt-16 md:mt-24">
                <div className="absolute inset-0 pointer-events-none" style={{ boxShadow: "0 40px 120px rgba(0,0,0,0.35)" }} />
                <div className="relative bg-black/90">
                  <div className="relative w-full aspect-[16/9]">
                    <Image src={project.imageSrc} alt={titles[i]} fill sizes="(min-width: 1024px) 35vw, (min-width: 640px) 60vw, 85vw" className="object-cover" />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 md:mt-12 flex items-center justify-center gap-4">
              <a href={project.ctaHref} className="inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-semibold bg-black text-white/95 ring-1 ring-black/20 hover:opacity-90">View project</a>
              <a href="#projects" className="text-sm underline underline-offset-4">View all projects</a>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

