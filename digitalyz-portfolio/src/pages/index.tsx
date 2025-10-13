import NavBar from "@/components/NavBar";
import HeroSection from "@/components/HeroSection";
import OurProjects from "@/components/OurProjects";
import Testimonials from "@/components/Testimonials";
import WhyChooseDigitalyz from "@/components/WhyChooseDigitalyz";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import FinalSection from "@/components/FinalSection";

export default function Home() {
  return (
    <div className="min-h-screen">
      <NavBar />
      {/* Mark alternating themes using data-theme. 'normal' uses default; 'inverted' flips. */}
      <section data-theme="normal">
        <HeroSection />
      </section>
      <section data-theme="inverted">
        <OurProjects />
      </section>
      <section data-theme="normal">
        <WhyChooseDigitalyz />
      </section>
      <section data-theme="inverted">
        <Testimonials />
      </section>
      <section data-theme="normal">
        <FAQSection />
      </section>
      <section data-theme="inverted">
        <CTASection />
      </section>
      <section data-theme="normal">
        <FinalSection />
      </section>
    </div>
  );
}
