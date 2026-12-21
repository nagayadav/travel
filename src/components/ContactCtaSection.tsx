import Image from "next/image";
import { Headset, Phone } from "lucide-react";

const PHONE_DISPLAY = "+91 63057 28398";
const PHONE_HREF = "tel:+916305728398";
const WHATSAPP_HREF =
  "https://wa.me/916305728398?text=Hello%20Dasari%20Travels%2C%20I%20would%20like%20to%20request%20a%20custom%20route%20or%20group%20travel%20quote.";

export function ContactCtaSection() {
  return (
    <section id="contact" className="scroll-mt-20 py-10 sm:py-14 bg-black">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[26px] border-2 border-[#FACC15]/85 bg-gradient-to-br from-[#0D0E11] via-[#090A0D] to-[#060709] px-5 pt-7 pb-24 sm:px-10 sm:pt-9 sm:pb-28 lg:px-12 lg:pt-9 lg:pb-28 shadow-[0_20px_60px_rgba(0,0,0,0.9),0_0_30px_rgba(250,204,21,0.14)]">
          {/* Bottom-Right Sunset Highway + White SUV Artwork */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 z-0 h-28 sm:h-32 lg:h-[138px] w-full sm:w-[75%] lg:w-[58%]"
          >
            <Image
              src="/images/cta-highway-bg.jpg"
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 75vw, 58vw"
              className="object-cover object-right-bottom select-none"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#090A0D] via-transparent to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#090A0D] via-transparent to-transparent h-8" />
          </div>

          {/* Bottom Sweeping Golden Wave */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1380 110"
            preserveAspectRatio="none"
            fill="none"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-16 sm:h-20 w-full"
          >
            <path
              d="M0 78 C 210 38, 430 96, 760 98 C 960 100, 1140 84, 1380 34 V110 H0 Z"
              fill="url(#ctaWaveGold)"
              opacity="0.22"
            />
            <path
              d="M0 74 C 195 36, 420 90, 740 97"
              stroke="url(#ctaStrokeGold)"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient
                id="ctaWaveGold"
                x1="0"
                y1="70"
                x2="1380"
                y2="40"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#CA8A04" />
                <stop offset="0.5" stopColor="#FACC15" />
                <stop offset="1" stopColor="#FDE047" />
              </linearGradient>
              <linearGradient
                id="ctaStrokeGold"
                x1="0"
                y1="65"
                x2="740"
                y2="95"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#CA8A04" stopOpacity="0.2" />
                <stop offset="0.3" stopColor="#FACC15" />
                <stop offset="1" stopColor="#FDE047" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>

          {/* Main Content Row */}
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-7 lg:gap-8">
            {/* Left Copy with Headset Icon */}
            <div className="flex items-start gap-4 sm:gap-5 max-w-2xl">
              <div className="mt-1 shrink-0 text-[#FACC15] drop-shadow-[0_0_14px_rgba(250,204,21,0.3)]">
                <Headset
                  className="h-11 w-11 sm:h-14 sm:w-14 stroke-[1.9]"
                  aria-hidden="true"
                />
              </div>

              <div>
                <div className="flex items-center gap-3">
                  <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#FACC15]">
                    Plan Your Trip With Us
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-[1.5px] w-20 sm:w-28 rounded-full bg-gradient-to-r from-[#FACC15] to-transparent"
                  />
                </div>

                <h2 className="mt-2 font-sans text-2xl sm:text-3xl lg:text-[32px] font-extrabold tracking-tight leading-[1.18]">
                  <span className="text-white">
                    Need a Custom Route or Group{" "}
                  </span>
                  <span className="text-[#FACC15]">Travel Quote?</span>
                </h2>

                <p className="mt-2.5 text-xs sm:text-sm lg:text-[15px] text-neutral-300 leading-relaxed max-w-xl">
                  Get a quick, personalized quote for local, outstation, family,
                  corporate or pilgrimage travel — we&apos;re here to help{" "}
                  <strong className="font-bold text-[#FACC15]">24/7.</strong>
                </p>
              </div>
            </div>

            {/* Vertical Hairline Divider */}
            <div
              aria-hidden="true"
              className="hidden lg:block h-24 w-px bg-[#FACC15]/30 shrink-0"
            />

            {/* Right 24/7 + Phone + WhatsApp Actions */}
            <div className="flex flex-col items-start lg:items-center gap-3.5 shrink-0">
              {/* 24/7 Badge + Pill */}
              <div className="flex items-center gap-3">
                <svg
                  viewBox="0 0 44 44"
                  fill="none"
                  className="h-10 w-10 sm:h-11 sm:w-11 text-[#FACC15] shrink-0"
                  aria-hidden="true"
                >
                  <path
                    d="M22 4C12.06 4 4 12.06 4 22C4 31.94 12.06 40 22 40C29.7 40 36.28 35.16 38.84 28.36"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M35 10L40 16L32 16.5"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <text
                    x="10.5"
                    y="26.5"
                    fill="currentColor"
                    fontSize="12.5"
                    fontWeight="800"
                    fontFamily="sans-serif"
                  >
                    24/7
                  </text>
                </svg>

                <span className="rounded-full bg-gradient-to-r from-[#FDE047] via-[#FACC15] to-[#EAB308] px-4 py-1.5 text-xs sm:text-sm font-extrabold text-black shadow-[0_4px_16px_rgba(250,204,21,0.32)]">
                  24/7 Available
                </span>
              </div>

              {/* Phone Pill + WhatsApp Square */}
              <div className="flex items-center gap-3">
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-b from-[#FDE047] via-[#FACC15] to-[#EAB308] px-5 py-2.5 sm:px-6 sm:py-3 text-base sm:text-lg font-extrabold tracking-wide text-black shadow-[0_8px_26px_rgba(250,204,21,0.4)] hover:brightness-105 hover:scale-[1.02] active:scale-[0.98] transition-all whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Phone
                    className="h-4 w-4 sm:h-5 sm:w-5 fill-black text-black shrink-0"
                    aria-hidden="true"
                  />
                  <span>{PHONE_DISPLAY}</span>
                </a>

                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Dasari Travels on WhatsApp"
                  className="inline-flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl border border-[#FACC15]/75 bg-[#0D0E11]/95 text-[#FACC15] shadow-[0_6px_18px_rgba(0,0,0,0.6),0_0_14px_rgba(250,204,21,0.2)] hover:bg-[#FACC15] hover:text-black transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-5 w-5 sm:h-6 sm:w-6"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 2.5C6.75 2.5 2.5 6.75 2.5 12C2.5 13.78 2.99 15.44 3.84 16.86L2.7 21.3L7.26 20.19C8.65 20.97 10.27 21.5 12 21.5C17.25 21.5 21.5 17.25 21.5 12C21.5 6.75 17.25 2.5 12 2.5Z"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9.1 8.8C8.85 8.8 8.45 8.9 8.12 9.26C7.79 9.62 6.95 10.4 6.95 12.03C6.95 13.66 8.15 15.23 8.32 15.45C8.49 15.67 10.63 19.04 13.97 20.36C16.75 21.46 17.32 21.24 17.92 21.18C18.52 21.12 19.86 20.39 20.13 19.62C20.4 18.85 20.4 18.19 20.32 18.06C20.24 17.93 20.02 17.85 19.69 17.68C19.36 17.52 17.74 16.72 17.44 16.61C17.14 16.5 16.92 16.45 16.7 16.78C16.48 17.11 15.85 17.85 15.66 18.07C15.47 18.29 15.28 18.32 14.95 18.15C14.62 17.99 13.56 17.64 12.31 16.52C11.34 15.65 10.68 14.58 10.49 14.25C10.3 13.92 10.47 13.74 10.64 13.58C10.79 13.43 10.97 13.19 11.14 13C11.31 12.81 11.36 12.67 11.47 12.45C11.58 12.23 11.53 12.04 11.45 11.88C11.37 11.71 10.72 10.09 10.44 9.43C10.17 8.79 9.89 8.81 9.68 8.8H9.1Z"
                      fill="currentColor"
                      transform="scale(0.86) translate(1.8 1.6)"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
