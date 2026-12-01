import { ShieldCheck, BedDouble, Zap, Headset } from "lucide-react";
import { Navbar } from "./Navbar";

const FEATURES = [
  {
    icon: ShieldCheck,
    line1: "Verified",
    line2: "Properties",
  },
  {
    icon: BedDouble,
    line1: "Bed-level",
    line2: "Availability",
  },
  {
    icon: Zap,
    line1: "Secure",
    line2: "Booking",
  },
  {
    icon: Headset,
    line1: "Dedicated",
    line2: "Support",
  },
];

export function HeroSection() {
  return (
    <section
      aria-label="AskEase Hero"
      className="hero-bg relative min-h-screen w-full overflow-hidden bg-[#faf6f0]"
    >
      {/* Cream gradient overlay for text readability */}
      <div
        className="hero-cream-overlay pointer-events-none absolute inset-0 z-0"
        aria-hidden="true"
      />

      {/* Organic curved transition between ivory text area and bedroom photography */}
      <svg
        className="pointer-events-none absolute inset-y-0 left-0 z-0 hidden h-full w-[60%] lg:block"
        viewBox="0 0 800 900"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="organicCurveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#faf6f0" stopOpacity="0" />
            <stop offset="12%" stopColor="#faf6f0" stopOpacity="0" />
            <stop offset="28%" stopColor="#faf6f0" stopOpacity="0.48" />
            <stop offset="72%" stopColor="#faf6f0" stopOpacity="0.58" />
            <stop offset="92%" stopColor="#faf6f0" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#faf6f0" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        {/* Soft outer halo arc */}
        <path
          d="M0,0 L740,0 C570,220 535,580 680,900 L0,900 Z"
          fill="#faf6f0"
          fillOpacity="0.22"
        />
        {/* Main ivory curved surface */}
        <path
          d="M0,0 L700,0 C530,220 495,580 640,900 L0,900 Z"
          fill="url(#organicCurveGrad)"
        />
      </svg>

      {/* Top Navigation */}
      <Navbar />

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-88px)] max-w-[1380px] flex-col justify-center px-6 pb-16 pt-8 sm:px-10 lg:px-16 lg:pb-24 lg:pt-12">
        <div className="max-w-[660px]">
          {/* Eyebrow */}
          <div className="flex items-center gap-4">
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#55514D] sm:text-[12px]">
              STUDENT HOUSING PLATFORM
            </span>
            <span
              className="hidden h-px w-24 bg-[#D8D0C5] sm:inline-block"
              aria-hidden="true"
            />
          </div>

          {/* Headline — strictly 2 lines on desktop */}
          <h1 className="mt-5 font-serif text-[38px] font-normal leading-[1.1] tracking-[-0.015em] text-[#17243A] sm:text-[50px] lg:text-[58px]">
            <span className="lg:whitespace-nowrap">Premium Hostels &amp; PGs</span>
            <br />
            for <span className="italic">Students</span>
          </h1>

          {/* Supporting Description */}
          <p className="mt-6 max-w-[460px] font-sans text-[15px] font-normal leading-[1.7] text-[#55514D] sm:text-[16px]">
            Discover verified stays, managed by trusted owners, with a
            comfortable and secure living experience.
          </p>

          {/* Feature Highlights */}
          <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5 sm:mt-14 sm:flex sm:flex-wrap sm:items-center sm:gap-0">
            {FEATURES.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={feature.line1} className="flex items-center">
                  <div className="flex items-center gap-3 sm:pr-7">
                    <Icon
                      className="h-[18px] w-[18px] shrink-0 text-[#17243A]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span className="font-sans text-[12.5px] font-normal leading-[1.35] text-[#17243A]">
                      {feature.line1}
                      <br />
                      {feature.line2}
                    </span>
                  </div>
                  {index < FEATURES.length - 1 && (
                    <span
                      className="mr-7 hidden h-8 w-px bg-[#D8D0C5] sm:inline-block"
                      aria-hidden="true"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
