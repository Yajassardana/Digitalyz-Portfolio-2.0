import Script from "next/script";
import { useState } from "react";

export default function CTASection() {
  const [activeTab, setActiveTab] = useState<"call" | "form">("call");
  return (
    <section id="contact" className="w-full px-6 py-24 sm:py-32 md:py-40 lg:py-48">
      <div className="max-w-7xl mx-auto">
        {/* Heading and subheading */}
        <div className="max-w-3xl">
          <h2 className="text-3xl sm:text-4xl md:text-5xl tracking-wide uppercase font-semibold">Help Us Catch Your Vision</h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg md:text-xl opacity-90">Schedule a call or reach out — whichever is easiest for you.</p>
        </div>

        {/* Choice helper */}
        <div className="mt-12 text-center text-xs tracking-widest uppercase opacity-70">Choose one — OR — switch anytime</div>

        {/* Tabs */}
        <div className="mt-8 flex justify-center" role="tablist" aria-label="Contact options">
          <div className="inline-flex rounded-lg border overflow-hidden">
            <button
              role="tab"
              aria-selected={activeTab === "call"}
              aria-controls="tab-panel-call"
              className={`px-4 py-2 text-sm sm:text-base ${activeTab === "call" ? "bg-white text-black" : "bg-transparent"}`}
              onClick={() => setActiveTab("call")}
            >
              Schedule a Call
            </button>
            <button
              role="tab"
              aria-selected={activeTab === "form"}
              aria-controls="tab-panel-form"
              className={`px-4 py-2 text-sm sm:text-base border-l ${activeTab === "form" ? "bg-white text-black" : "bg-transparent"}`}
              onClick={() => setActiveTab("form")}
            >
              Fill the Form
            </button>
          </div>
        </div>

        {/* Panels */}
        <div className="mt-10 space-y-10">
          {/* Panel: Cal.com */}
          <div
            id="tab-panel-call"
            role="tabpanel"
            aria-labelledby="tab-call"
            className={`${activeTab === "call" ? "block" : "hidden"}`}
          >
            <div className="rounded-lg overflow-hidden bg-[color:var(--background)]">
              <div id="my-cal-inline-30min" className="w-full h-[70vh] sm:h-[600px]" />
            </div>
          </div>

          {/* Panel: Tally */}
          <div
            id="tab-panel-form"
            role="tabpanel"
            aria-labelledby="tab-form"
            className={`${activeTab === "form" ? "block" : "hidden"}`}
          >
            <div className="border rounded-lg overflow-hidden bg-[color:var(--background)]">
              <div className="w-full h-[70vh] sm:h-[600px]">
                <iframe
                  title="Optional Tally form"
                  src="about:blank"
                  className="w-full h-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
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


