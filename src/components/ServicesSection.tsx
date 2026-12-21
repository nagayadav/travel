"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Calendar,
  Compass,
  MapPin,
  Plane,
  Users,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/config/site";
import { useBookingPrefill } from "./BookingContext";

const ICON_MAP = {
  MapPin,
  Compass,
  Plane,
  Users,
  Landmark: Calendar,
  Briefcase: Building2,
};

export function ServicesSection() {
  const { triggerBookingPrefill } = useBookingPrefill();
  const pathname = usePathname();
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();

  const handleEnquireService = (service: ServiceItem) => {
    triggerBookingPrefill({
      tripType: service.tripType,
      to: service.title,
    });
    if (pathname === "/") {
      document
        .getElementById("book-ride")
        ?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    } else {
      router.push("/#book-ride");
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-20 relative bg-[#060709] py-14 sm:py-16 lg:py-20 overflow-hidden"
    >
      {/* Shared SVG ClipPath matching the card golden crescent arc */}
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        className="absolute pointer-events-none"
      >
        <defs>
          <clipPath id="service-card-arc" clipPathUnits="objectBoundingBox">
            <path d="M 0.95 0 L 1 0 L 1 1 L 0.04 1 C 0.12 0.46, 0.46 0.14, 0.95 0 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Upper-Right Scenic Highway & SUV Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-64 sm:h-80 lg:h-[340px]"
      >
        <Image
          src="/images/services-hero-bg.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-top opacity-95 select-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#060709]/35 to-[#060709]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060709] via-[#060709]/55 to-transparent" />

        {/* Subtle Dotted Golden Route & Map Pin over the Mountain Road */}
        <svg
          viewBox="0 0 420 140"
          fill="none"
          className="hidden lg:block absolute right-[13%] top-6 h-32 w-96 opacity-90"
        >
          <path
            d="M12 126C86 122 146 86 218 46"
            stroke="#FACC15"
            strokeWidth="1.6"
            strokeDasharray="4 6"
            strokeLinecap="round"
            opacity="0.7"
          />
          <g transform="translate(206 10)">
            <path
              d="M14 0C6.27 0 0 6.27 0 14C0 24.5 14 38 14 38C14 38 28 24.5 28 14C28 6.27 21.73 0 14 0ZM14 19C11.24 19 9 16.76 9 14C9 11.24 11.24 9 14 9C16.76 9 19 11.24 19 14C19 16.76 16.76 19 14 19Z"
              fill="#FACC15"
            />
          </g>
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          {/* Tilted Slanted Gold OUR SERVICES Pill */}
          <div className="inline-flex items-center">
            <span className="-skew-x-[18deg] inline-flex items-center rounded-md bg-gradient-to-r from-[#FDE047] via-[#FACC15] to-[#EAB308] px-4 py-1.5 shadow-[0_6px_18px_rgba(250,204,21,0.3)]">
              <span className="skew-x-[18deg] inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-black">
                <svg
                  viewBox="0 0 28 16"
                  fill="none"
                  className="h-3.5 w-5 text-black shrink-0"
                  aria-hidden="true"
                >
                  <path
                    d="M3 10.5L6.5 4.2C7.4 2.8 8.9 2 10.6 2H17.8C19.4 2 20.9 2.8 21.8 4.2L25 9.8C26.2 10.2 27 11.2 27 12.4V13.5H23.5C23.1 11.8 21.7 10.5 20 10.5C18.3 10.5 16.9 11.8 16.5 13.5H11.5C11.1 11.8 9.7 10.5 8 10.5C6.3 10.5 4.9 11.8 4.5 13.5H1V12.2C1 11.2 1.8 10.7 3 10.5Z"
                    fill="currentColor"
                  />
                  <circle cx="8" cy="13.5" r="2.2" fill="currentColor" />
                  <circle cx="20" cy="13.5" r="2.2" fill="currentColor" />
                </svg>
                Our Services
              </span>
            </span>
          </div>

          {/* Left Gold Accent Bar + Title & Subtitle */}
          <div className="mt-4 flex items-stretch gap-3.5 sm:gap-4">
            <div
              aria-hidden="true"
              className="w-[3.5px] shrink-0 rounded-full bg-gradient-to-b from-[#FDE047] via-[#FACC15] to-[#CA8A04]"
            />
            <div>
              <h2
                id="services-heading"
                className="font-sans text-2xl sm:text-3xl lg:text-[36px] font-extrabold tracking-tight leading-[1.15]"
              >
                <span className="text-white">
                  Tailored Travel for Everyday &amp;{" "}
                </span>
                <span className="text-[#FACC15]">Special Journeys</span>
              </h2>
              <p className="mt-2 text-xs sm:text-sm lg:text-[15px] text-neutral-300 leading-relaxed max-w-xl">
                Select a travel service to pre-fill your ride enquiry and receive
                owner-confirmed availability and pricing.
              </p>
            </div>
          </div>
        </div>

        {/* 6 Split Service Cards Grid */}
        <div className="mt-9 sm:mt-11 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <article
                key={service.id}
                id={service.id}
                className="group relative overflow-hidden rounded-[20px] border border-[#FACC15]/60 bg-gradient-to-br from-[#17181E] via-[#0B0C0F] to-[#08090B] p-5 sm:p-6 min-h-[218px] flex flex-col justify-between shadow-[0_14px_34px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.06)] hover:border-[#FDE047] hover:shadow-[0_18px_42px_rgba(250,204,21,0.18)] transition-all"
              >
                {/* Right Curved Crescent Scenic Photo */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 bottom-0 z-0 w-[47%] sm:w-[48%]"
                >
                  <div
                    style={{ clipPath: "url(#service-card-arc)" }}
                    className="relative h-full w-full overflow-hidden"
                  >
                    <Image
                      src={service.image}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 55vw, (max-width: 1280px) 28vw, 20vw"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />
                  </div>

                  {/* Golden Sweeping Crescent Border Stroke */}
                  <svg
                    viewBox="0 0 200 220"
                    preserveAspectRatio="none"
                    fill="none"
                    className="absolute inset-0 h-full w-full"
                  >
                    <path
                      d="M 190 0 C 92 31, 24 101, 8 220"
                      stroke="#FACC15"
                      strokeWidth="5.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                {/* Left Text Content & Action */}
                <div className="relative z-10 w-[62%] sm:w-[57%] flex flex-1 flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2.5 sm:gap-3">
                      <div className="inline-flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-[#FDE047] to-[#EAB308] text-black shadow-[0_4px_14px_rgba(250,204,21,0.3)]">
                        <Icon className="h-4 w-4 sm:h-5 sm:w-5 stroke-[2.2]" aria-hidden="true" />
                      </div>
                      <h3 className="font-sans text-base sm:text-[19px] font-extrabold text-white leading-tight">
                        {service.title}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-[13px] text-neutral-300 leading-relaxed">
                      {service.summary}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleEnquireService(service)}
                    className="mt-1 inline-flex w-fit items-center gap-1.5 sm:gap-2 rounded-full bg-gradient-to-r from-[#FDE047] via-[#FACC15] to-[#EAB308] px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-xs xl:text-[13px] font-extrabold text-black shadow-[0_6px_18px_rgba(250,204,21,0.3)] hover:brightness-105 hover:scale-[1.02] active:scale-[0.98] transition-all whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047]"
                  >
                    <span>Enquire for {service.title}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 stroke-[2.5] shrink-0"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
