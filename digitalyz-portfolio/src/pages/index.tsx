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
      <HeroSection />
      <OurProjects />
      <Testimonials />
      <WhyChooseDigitalyz />
      <FAQSection />
      <CTASection />
      <FinalSection />
    </div>
  );
}
