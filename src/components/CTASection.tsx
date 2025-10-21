import Script from "next/script";

export default function CTASection() {
  return (
    <section id="contact" className="w-full px-6 py-24 sm:py-32 md:py-40 lg:py-48" style={{ backgroundColor: '#ffffeb' }}>
      <div className="max-w-7xl mx-auto">
        {/* Heading and subheading */}
        <div className="max-w-3xl">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight font-medium tracking-tight uppercase" style={{ color: '#1d1c1b' }}> GOT QUESTIONS? <span className="text-blue-500 whitespace-nowrap">LET'S TALK</span></h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg md:text-xl opacity-90" style={{ color: '#1d1c1b' }}>Book a 30-minute discovery call to discuss your product roadmap and technical needs.
          </p>
        </div>

        {/* Cal.com embed */}
        <div className="mt-10">
          <div className="rounded-lg overflow-hidden bg-[color:var(--background)]">
            <div id="my-cal-inline-30min" className="w-full h-[70vh] sm:h-[600px]" />
          </div>
        </div>
      </div>
      {/* Cal.com inline embed */}
      <Script id="cal-embed-inline" strategy="afterInteractive" dangerouslySetInnerHTML={{
        __html: `
          (function (C, A, L) { let p = function (a, ar) { a.q.push(ar); }; let d = C.document; C.Cal = C.Cal || function () { let cal = C.Cal; let ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { const api = function () { p(api, arguments); }; const namespace = ar[1]; api.q = api.q || []; if(typeof namespace === "string"){cal.ns[namespace] = cal.ns[namespace] || api;p(cal.ns[namespace], ar);p(cal, ["initNamespace", namespace]);} else p(cal, ar); return;} p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");
          Cal("init", "30min", {origin:"https://app.cal.com"});
          Cal.ns["30min"]("inline", {
            elementOrSelector: "#my-cal-inline-30min",
            config: { "layout": "month_view", "theme": "dark" },
            calLink: "digitalyz/30min"
          });
          Cal.ns["30min"]("ui", { "theme": "dark", "hideEventTypeDetails": false, "layout": "month_view" });
        `
      }} />
      <style jsx global>{`
        /* Ensure the injected Cal.com iframe fits the fixed-height container,
           enabling internal scrolling when content exceeds the height. */
        #my-cal-inline-30min iframe {
          height: 100% !important;
          min-height: 100% !important;
          width: 100% !important;
          display: block;
        }
      `}</style>
    </section>
  );
}


