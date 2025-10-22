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
import Head from "next/head";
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

  // JSON-LD Structured Data for better SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Digitalyz",
    "description": "Product Thinking Meets Engineering Depth. We build scalable backend systems, product-first frontend experiences, and AI-powered solutions for startups and enterprises.",
    "url": "https://www.digitalyz.in/",
    "logo": "https://www.digitalyz.in/assets/Digitalyz Logo.png",
    "foundingDate": "2024",
    "sameAs": [
      "https://linkedin.com/company/digitalyz",
      "https://twitter.com/digitalyz"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "Business Inquiries",
      "email": "hello@digitalyz.com"
    },
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "US"
    },
    "service": [
      {
        "@type": "Service",
        "name": "Scalable Backend Systems",
        "description": "Building robust, high-performance backend architectures"
      },
      {
        "@type": "Service", 
        "name": "Product-First Frontend Experiences",
        "description": "Creating intuitive and engaging user interfaces"
      },
      {
        "@type": "Service",
        "name": "AI-Powered Solutions", 
        "description": "Implementing machine learning and AI technologies"
      },
      {
        "@type": "Service",
        "name": "Data Pipeline Engineering",
        "description": "Designing efficient data processing systems"
      }
    ]
  };

  return (
    <>
      <Head>
        <title>Digitalyz - Product Thinking Meets Engineering Depth</title>
        <meta name="description" content="We are engineers who become part of your journey, embedded alongside founders, solving hard problems, and shaping products built to last. Specializing in scalable backend systems, AI solutions, and product-first frontend experiences." />
        
        {/* Page-specific Open Graph tags */}
        <meta property="og:title" content="Digitalyz - Product Thinking Meets Engineering Depth" />
        <meta property="og:description" content="We are engineers who become part of your journey, embedded alongside founders, solving hard problems, and shaping products built to last." />
        <meta property="og:url" content="https://www.digitalyz.in/" />
        
        {/* Page-specific Twitter tags */}
        <meta name="twitter:title" content="Digitalyz - Product Thinking Meets Engineering Depth" />
        <meta name="twitter:description" content="We are engineers who become part of your journey, embedded alongside founders, solving hard problems, and shaping products built to last." />
        
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </Head>
      
      <div id="page-root" className="min-h-screen">
        <NavBar introShown={showNav} />
        <div data-theme="dark" className="min-h-screen">
          <HeroSection onIntroComplete={() => setShowNav(true)} />
        </div>
        <div data-theme="light">
          <WhoWeAre />
        </div>
        <div data-theme="dark">
          <ChallengesStatement />
        </div>
        <div data-theme="light">
          <BuildItLikeOurs />
        </div>
        <div data-theme="dark">
          <OurProjects />
        </div>
        <div data-theme="light">
          <FAQSection />
        </div>
        <div data-theme="dark">
          <Testimonials />
        </div>
        <div data-theme="light">
          <CTASection />
        </div>
        <div data-theme="dark">
          <FinalSection />
        </div>
        <Footer />
        <StickyCTA />
      </div>
    </>
  );
}
