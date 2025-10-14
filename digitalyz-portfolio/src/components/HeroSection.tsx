export default function HeroSection() {
  return (
    <section className="w-full min-h-[calc(100vh-80px)] md:min-h-screen flex items-center justify-center px-6 py-16 md:py-0 relative overflow-hidden">
      {/* Animated background circles */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
        {/* Circle 1 */}
        <div
          className="hero-animate-breathe absolute rounded-full blur-3xl"
          style={{
            width: "28rem",
            height: "28rem",
            backgroundColor: "#0184f1",
            filter: "blur(80px)",
            animationDelay: "0s",
          }}
        />
        {/* Circle 2 */}
        <div
          className="hero-animate-breathe absolute rounded-full blur-3xl"
          style={{
            width: "36rem",
            height: "36rem",
            backgroundColor: "#0076d8",
            filter: "blur(100px)",
            animationDelay: "1.2s",
          }}
        />
        {/* Circle 3 */}
        <div
          className="hero-animate-breathe absolute rounded-full blur-3xl"
          style={{
            width: "44rem",
            height: "44rem",
            backgroundColor: "#004278",
            filter: "blur(120px)",
            animationDelay: "2.4s",
          }}
        />
      </div>

      {/* Foreground content */}
      <div className="relative z-10 max-w-6xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[96px] leading-none font-medium mb-4 md:mb-6">
          We Partner with Founders to Build Products That Last
        </h1>
        <p className="text-lg md:text-xl opacity-80 max-w-2xl mx-auto">
          Elevate your brand with Digitalyz.
        </p>
      </div>
    </section>
  );
}


