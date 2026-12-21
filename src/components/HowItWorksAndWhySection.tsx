import Image from "next/image";
import { CalendarCheck2, CarFront, ShieldCheck } from "lucide-react";
import { WHY_CHOOSE_US } from "@/config/site";

function ChauffeurBadgeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-6 w-6 text-black"
      aria-hidden="true"
    >
      <path d="M7 6L12 4L17 6L16 9H8L7 6Z" fill="currentColor" />
      <path
        d="M8.5 9H15.5C15.5 10 13.9 10.6 12 10.6C10.1 10.6 8.5 10 8.5 9Z"
        fill="currentColor"
      />
      <circle cx="12" cy="12.6" r="2.7" fill="currentColor" />
      <path
        d="M6 20C6 17.2 8.7 15.8 12 15.8C15.3 15.8 18 17.2 18 20H6Z"
        fill="currentColor"
      />
      <path
        d="M11 16.5L12 18.8L13 16.5"
        stroke="#FACC15"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WhyCardIcon({ index }: { index: number }) {
  if (index === 0) {
    return <CarFront className="h-6 w-6 stroke-[2.1]" aria-hidden="true" />;
  }
  if (index === 1) {
    return <ShieldCheck className="h-6 w-6 stroke-[2.1]" aria-hidden="true" />;
  }
  if (index === 2) {
    return <ChauffeurBadgeIcon />;
  }
  return <CalendarCheck2 className="h-6 w-6 stroke-[2.1]" aria-hidden="true" />;
}

export function HowItWorksAndWhySection() {
  return (
    <section id="about" className="scroll-mt-20 py-12 sm:py-16 bg-black">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Black & Gold Why Choose Us Showcase */}
        <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#07080B] px-5 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-10 shadow-[0_24px_80px_rgba(0,0,0,0.92)]">
          {/* Bottom Sweeping Golden Ribbon Wave */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1380 120"
            preserveAspectRatio="none"
            fill="none"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-16 sm:h-24 w-full"
          >
            <path
              d="M0 95 C 240 122, 540 112, 860 92 C 1100 76, 1260 44, 1380 0 V120 H0 Z"
              fill="url(#whyBottomWaveGold)"
              opacity="0.92"
            />
            <defs>
              <linearGradient
                id="whyBottomWaveGold"
                x1="0"
                y1="100"
                x2="1380"
                y2="10"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#CA8A04" stopOpacity="0.35" />
                <stop offset="0.45" stopColor="#FACC15" stopOpacity="0.85" />
                <stop offset="1" stopColor="#FDE047" />
              </linearGradient>
            </defs>
          </svg>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center">
            {/* Left Showcase Artwork (Charminar + Golden Orb + Plane + Dasari Travels SUV) */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[430px] lg:max-w-none aspect-[560/586] overflow-hidden">
                <Image
                  src="/images/why-choose-car.jpg"
                  alt="Dasari Travels SUV on glowing golden platform with Charminar and flight route"
                  fill
                  sizes="(max-width: 1024px) 92vw, 38vw"
                  className="object-contain object-center [mask-image:radial-gradient(ellipse_92%_92%_at_50%_50%,#000_74%,transparent_100%)]"
                />
              </div>
            </div>

            {/* Right Heading & 2x2 Golden Feature Cards */}
            <div className="lg:col-span-7">
              {/* Slanted WHY CHOOSE US Pill + Diagonal Slash Accents */}
              <div className="inline-flex items-center gap-1.5">
                <span className="-skew-x-[18deg] inline-flex items-center rounded-md bg-gradient-to-r from-[#FDE047] via-[#FACC15] to-[#EAB308] px-4 py-1 shadow-[0_6px_18px_rgba(250,204,21,0.3)]">
                  <span className="skew-x-[18deg] text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.14em] text-black">
                    Why Choose Us
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="-skew-x-[18deg] h-6 w-1.5 rounded-sm bg-[#FACC15]"
                />
                <span
                  aria-hidden="true"
                  className="-skew-x-[18deg] h-4 w-1.5 rounded-sm bg-[#CA8A04] self-end"
                />
              </div>

              <h2 className="mt-3 font-sans text-2xl sm:text-4xl lg:text-[40px] font-extrabold tracking-tight leading-[1.15]">
                <span className="text-white">Built on Comfort, Clarity &amp; </span>
                <span className="relative inline-block text-[#FACC15]">
                  Reliability
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 210 12"
                    fill="none"
                    className="pointer-events-none absolute -bottom-1.5 left-0 h-2.5 w-full"
                  >
                    <path
                      d="M3 8.5C68 2 142 2 207 8.5"
                      stroke="#FACC15"
                      strokeWidth="3.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h2>

              <p className="mt-3 text-xs sm:text-sm lg:text-[15px] text-neutral-300 leading-relaxed max-w-2xl">
                We focus on clean vehicles, courteous chauffeurs, and honest
                communication from your first enquiry to drop-off.
              </p>

              {/* 2x2 Feature Grid */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {WHY_CHOOSE_US.map((item, idx) => (
                  <div
                    key={item.title}
                    className="relative overflow-hidden rounded-[18px] border border-[#FACC15]/60 bg-gradient-to-br from-[#16171C]/95 via-[#0C0D10]/95 to-[#120F05]/95 p-4 sm:p-5 flex items-center gap-3.5 sm:gap-4 shadow-[0_12px_28px_rgba(0,0,0,0.78),inset_0_1px_0_rgba(255,255,255,0.05)] hover:border-[#FDE047] transition-all"
                  >
                    {/* Bottom-Right Golden Corner Triangle */}
                    <div
                      aria-hidden="true"
                      style={{ clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }}
                      className="pointer-events-none absolute bottom-0 right-0 h-7 w-11 bg-gradient-to-tl from-[#FACC15] to-[#CA8A04]"
                    />

                    {/* Golden Icon Square */}
                    <div className="inline-flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-[#FDE047] to-[#EAB308] text-black shadow-[0_4px_14px_rgba(250,204,21,0.3)]">
                      <WhyCardIcon index={idx} />
                    </div>

                    {/* Subtle Vertical Divider */}
                    <div
                      aria-hidden="true"
                      className="h-12 w-px shrink-0 bg-white/15"
                    />

                    {/* Text */}
                    <div className="min-w-0 pr-2">
                      <h3 className="font-sans text-sm sm:text-base font-extrabold text-white leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-[13px] text-neutral-300 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
