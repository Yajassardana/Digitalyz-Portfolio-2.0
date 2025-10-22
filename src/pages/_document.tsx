import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Favicon */}
        <link rel="icon" href="/Digitalyz Favicon.svg" type="image/svg+xml" />
        <link rel="shortcut icon" href="/Digitalyz Favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/Digitalyz Favicon.svg" />
        
        {/* Basic Meta Tags */}
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0184f1" />
        
        {/* SEO Meta Tags */}
        <meta name="description" content="Digitalyz - Product Thinking Meets Engineering Depth. We build scalable backend systems, product-first frontend experiences, and AI-powered solutions for startups and enterprises." />
        <meta name="keywords" content="software engineering, backend development, frontend development, AI solutions, data pipelines, product development, startup engineering, scalable systems" />
        <meta name="author" content="Digitalyz" />
        <meta name="robots" content="index, follow" />
        
        {/* Open Graph Meta Tags */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Digitalyz - Product Thinking Meets Engineering Depth" />
        <meta property="og:description" content="We are engineers who become part of your journey, embedded alongside founders, solving hard problems, and shaping products built to last." />
        <meta property="og:image" content="/assets/Digitalyz Logo.png" />
        <meta property="og:image:alt" content="Digitalyz Logo" />
        <meta property="og:site_name" content="Digitalyz" />
        
        {/* Twitter Card Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Digitalyz - Product Thinking Meets Engineering Depth" />
        <meta name="twitter:description" content="We are engineers who become part of your journey, embedded alongside founders, solving hard problems, and shaping products built to last." />
        <meta name="twitter:image" content="/assets/Digitalyz Logo.png" />
        <meta name="twitter:image:alt" content="Digitalyz Logo" />
        
        {/* Additional SEO Meta Tags */}
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        
        {/* Canonical URL - Update this when you have your domain */}
        <link rel="canonical" href="https://www.digitalyz.in/" />
        
        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </Head>
      <body className="antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
