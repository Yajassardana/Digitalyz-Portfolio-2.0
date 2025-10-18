import NavBar from "@/components/NavBar";
import HeroSection from "@/components/HeroSection";
import WhoWeAre from "@/components/WhoWeAre";
import ChallengesStatement from "@/components/ChallengesStatement";
import BuildItLikeOurs from "@/components/BuildItLikeOurs";
import OurProjects from "@/components/OurProjects";
import FAQSection from "@/components/FAQSection";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";
import FinalSection from "@/components/FinalSection";
import Footer from "@/components/Footer";
import StickyCTA from "@/components/StickyCTA";
import { useEffect, useState } from "react";

export default function Home() {
  const [showNav, setShowNav] = useState(false);
  useEffect(() => {
    const root = document.getElementById("page-root");
    if (!root) return;

    const sections = Array.from(root.querySelectorAll<HTMLElement>("[data-theme]"));
    if (sections.length === 0) return;

    // Ensure default theme is dark (Hero)
    document.body.classList.remove("theme-light");

    const observer = new IntersectionObserver(
      (entries) => {
        // Find the entry covering at least 50% of viewport with highest ratio
        let candidate: IntersectionObserverEntry | null = null;
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            if (!candidate || entry.intersectionRatio > candidate.intersectionRatio) {
              candidate = entry;
            }
          }
        }
        const target = candidate?.target as HTMLElement | undefined;
        if (!target) return;
        const theme = target.getAttribute("data-theme");
        if (theme === "light") {
          document.body.classList.add("theme-light");
        } else {
          document.body.classList.remove("theme-light");
        }
      },
      {
        threshold: [0.5],
      }
    );

    sections.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div id="page-root" className="min-h-screen">
      <NavBar introShown={showNav} />
      <div data-theme="dark" className="min-h-screen snap-start">
        <HeroSection onIntroComplete={() => setShowNav(true)} />
      </div>
      <div data-theme="light" className="snap-start">
        <WhoWeAre />
      </div>
      <div data-theme="dark" className="snap-start">
        <ChallengesStatement />
      </div>
      <div data-theme="light" className="snap-start">
        <BuildItLikeOurs />
      </div>
      <div data-theme="dark" className="snap-start">
        <OurProjects />
      </div>
      <div data-theme="light" className="snap-start">
        <FAQSection />
      </div>
      <div data-theme="dark" className="snap-start">
        <Testimonials />
      </div>
      <div data-theme="light" className="snap-start">
        <CTASection />
      </div>
      <div data-theme="dark" className="snap-start">
        <FinalSection />
      </div>
      <Footer />
      <StickyCTA />
    </div>
  );
}
