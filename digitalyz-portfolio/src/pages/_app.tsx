import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { useEffect } from "react";
import { Bricolage_Grotesque } from "next/font/google";

const bricolage = Bricolage_Grotesque({
  weight: ["500"],
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

export default function App({ Component, pageProps }: AppProps) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const root = document.documentElement; // <html>

    // Observe sections that declare their desired theme via data-theme
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("section[data-theme]")
    );

    if (sections.length === 0) return;

    // Helper to compute which section dominates viewport (>50% intersection)
    let activeTheme: string | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        // For each frame, pick the entry with the largest intersection ratio
        let top: { theme: string; ratio: number } | null = null;
        for (const entry of entries) {
          const theme = (entry.target as HTMLElement).dataset.theme || "normal";
          const ratio = entry.intersectionRatio;
          if (!top || ratio > top.ratio) {
            top = { theme, ratio };
          }
        }

        if (!top) return;

        // Flip when the leading section is past 0.5 ratio
        if (top.ratio >= 0.5 && top.theme !== activeTheme) {
          activeTheme = top.theme;
          if (activeTheme === "inverted") {
            root.classList.add("theme-invert");
          } else {
            root.classList.remove("theme-invert");
          }
        }
      },
      {
        root: null,
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    sections.forEach((s) => observer.observe(s));

    return () => observer.disconnect();
  }, []);

  return (
    <div className={`${bricolage.variable} font-sans`}>
      <Component {...pageProps} />
    </div>
  );
}
