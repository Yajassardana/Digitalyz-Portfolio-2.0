import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Bricolage_Grotesque } from "next/font/google";
import dynamic from "next/dynamic";
import { useEffect } from "react";
import smoothscroll from "smoothscroll-polyfill";

const bricolage = Bricolage_Grotesque({
  weight: ["500"],
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const StickyCTA = dynamic(() => import("@/components/StickyCTA"), { ssr: false });

export default function App({ Component, pageProps }: AppProps) {
  useEffect(() => {
    // Initialize smooth scroll polyfill
    smoothscroll.polyfill();
  }, []);

  return (
    <div className={`${bricolage.variable} font-sans`}>
      <Component {...pageProps} />
      {/** Sticky CTA mounted globally */}
      <StickyCTA />
    </div>
  );
}
