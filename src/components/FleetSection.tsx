"use client";

import { useState } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  Briefcase,
  ChevronRight,
  MapPin,
  ShieldCheck,
  Snowflake,
  Users,
} from "lucide-react";
import { FLEET_VEHICLES, type VehicleItem } from "@/config/site";
import { useBookingPrefill } from "./BookingContext";
import { Vehicle360Modal } from "./Vehicle360Modal";

export function FleetSection({ showAllTitle = false }: { showAllTitle?: boolean }) {
  const [selectedModalVehicle, setSelectedModalVehicle] =
    useState<VehicleItem | null>(null);

  const prefersReducedMotion = useReducedMotion();
  const { triggerBookingPrefill } = useBookingPrefill();
  const pathname = usePathname();
  const router = useRouter();

  const handleBookVehicle = (vehicle: VehicleItem) => {
    setSelectedModalVehicle(null);
    triggerBookingPrefill({
      selectedVehicleId: vehicle.id,
      passengers: String(Math.min(4, vehicle.maxPassengers)),
    });

    if (pathname === "/") {
      const target = document.getElementById("book-ride");
      target?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    } else {
      router.push("/#book-ride");
    }
  };

  return (
    <section
      id="fleet"
      aria-labelledby="fleet-heading"
      data-view={showAllTitle ? "full-fleet" : "home-fleet"}
      className="relative bg-black py-10 sm:py-14 lg:py-16 overflow-hidden"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Single Unified Black & Gold Fleet Showcase */}
        <div className="relative rounded-[28px] overflow-hidden border border-white/10 bg-[#0A0A0D] px-4 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-9 shadow-[0_24px_80px_rgba(0,0,0,0.92)]">
          {/* Upper-Right Sunset Highway Atmospheric Backdrop */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-0 h-72 sm:h-80">
            <Image
              src="/images/fleet-sunset-bg.jpg"
              alt=""
              fill
              sizes="(max-width: 1380px) 100vw, 1380px"
              className="object-cover object-top opacity-90 select-none"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0A0A0D]/55 to-[#0A0A0D]" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0D] via-[#0A0A0D]/40 to-transparent" />
          </div>

          {/* Top-Left Curved Golden Wave */}
          <svg
            aria-hidden="true"
            viewBox="0 0 220 200"
            fill="none"
            className="pointer-events-none absolute top-0 left-0 z-0 h-36 w-36 sm:h-44 sm:w-44"
          >
            <path
              d="M0 0H148C86 30 42 84 0 156V0Z"
              fill="url(#fleetTopWaveGold)"
            />
            <defs>
              <linearGradient
                id="fleetTopWaveGold"
                x1="0"
                y1="0"
                x2="132"
                y2="132"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#FDE047" />
                <stop offset="1" stopColor="#F59E0B" />
              </linearGradient>
            </defs>
          </svg>

          {/* Bottom-Left Subtle Golden Corner Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 -left-10 z-0 h-56 w-64 rounded-full bg-[#FACC15]/25 blur-3xl"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 200 180"
            fill="none"
            className="pointer-events-none absolute bottom-0 left-0 z-0 h-40 w-44"
          >
            <path
              d="M0 180V26C36 86 84 134 156 180H0Z"
              fill="url(#fleetBottomLeftGold)"
              opacity="0.85"
            />
            <defs>
              <linearGradient
                id="fleetBottomLeftGold"
                x1="0"
                y1="40"
                x2="140"
                y2="180"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#F59E0B" />
                <stop offset="1" stopColor="#EAB308" />
              </linearGradient>
            </defs>
          </svg>

          {/* Bottom-Right Curved Golden Wave */}
          <svg
            aria-hidden="true"
            viewBox="0 0 280 220"
            fill="none"
            className="pointer-events-none absolute bottom-0 right-0 z-0 h-48 w-64 sm:h-56 sm:w-72"
          >
            <path
              d="M280 220H46C146 182 222 114 280 18V220Z"
              fill="url(#fleetBottomRightGold)"
            />
            <defs>
              <linearGradient
                id="fleetBottomRightGold"
                x1="70"
                y1="210"
                x2="270"
                y2="30"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#CA8A04" />
                <stop offset="0.55" stopColor="#FACC15" />
                <stop offset="1" stopColor="#FDE047" />
              </linearGradient>
            </defs>
          </svg>

          {/* Top Header Row */}
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5 lg:gap-6">
            {/* Top-Left Brand Logo (Centered on Mobile) */}
            <div className="self-center shrink-0 lg:pl-10">
              <div className="relative h-14 w-44 sm:h-16 sm:w-44">
                <Image
                  src="/images/dasari-logo.png"
                  alt="Dasari Travels"
                  fill
                  sizes="(max-width: 640px) 176px, 176px"
                  className="object-contain object-center lg:object-left"
                />
              </div>
            </div>

            {/* Top-Center Title & Description */}
            <div className="flex-1 min-w-0 text-center px-1 sm:px-2">
              <h2
                id="fleet-heading"
                className="font-sans text-[26px] sm:text-3xl xl:text-[38px] font-extrabold tracking-tight leading-[1.14]"
              >
                <span className="text-white">Our Vehicle </span>
                <span className="relative inline-block text-[#FACC15]">
                  Categories
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 230 14"
                    fill="none"
                    className="pointer-events-none absolute -bottom-1.5 left-0 h-3 w-full"
                  >
                    <path
                      d="M4 10C72 2.5 154 2 226 10"
                      stroke="#FACC15"
                      strokeWidth="4.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h2>

              <p className="mt-2.5 text-xs sm:text-sm text-neutral-200/90 leading-relaxed max-w-lg mx-auto">
                Choose from a wide range of well-maintained vehicles for local,
                outstation, airport, and tour travel.
              </p>
            </div>

            {/* Vertical Hairline Divider */}
            <div
              aria-hidden="true"
              className="hidden lg:block h-20 w-px bg-white/25 shrink-0"
            />

            {/* Right Laurel + 20+ Years Experienced Drivers Emblem */}
            <div className="self-center lg:self-auto shrink-0 max-w-full">
              <div className="flex items-center gap-1 sm:gap-2.5">
                {/* Left Golden Laurel Branch */}
                <svg
                  viewBox="0 0 32 90"
                  fill="none"
                  className="h-16 w-5 sm:h-24 sm:w-8 shrink-0 drop-shadow-[0_0_10px_rgba(250,204,21,0.3)]"
                  aria-hidden="true"
                >
                  <path
                    d="M27 80C14 66 9 48 13 24C15 14 20 8 27 4"
                    stroke="#EAB308"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M20 73C13 70 10 64 14 59C19 62 21 67 20 73ZM14 60C7 57 6 51 10 46C15 49 16 55 14 60ZM12 47C6 43 6 36 11 32C16 36 16 42 12 47ZM14 33C9 29 10 22 15 19C19 23 18 29 14 33ZM19 20C15 15 17 10 22 9C24 13 22 18 19 20Z"
                    fill="#FACC15"
                  />
                </svg>

                {/* Center Capsule + Stars */}
                <div className="flex flex-col items-center">
                  <div className="rounded-2xl border border-[#FACC15]/75 bg-[#100D07]/90 px-2.5 py-2 sm:px-4 sm:py-2.5 shadow-[0_0_24px_rgba(250,204,21,0.28),inset_0_0_16px_rgba(250,204,21,0.1)] flex items-center gap-2.5 sm:gap-3">
                    {/* Yellow Chauffeur Driver Square Icon */}
                    <div className="h-11 w-11 sm:h-14 sm:w-14 rounded-xl bg-gradient-to-b from-[#FDE047] to-[#EAB308] flex items-center justify-center shrink-0 shadow-[0_4px_14px_rgba(250,204,21,0.35)]">
                      <svg
                        viewBox="0 0 64 64"
                        fill="none"
                        className="h-8 w-8 sm:h-10 sm:w-10 text-[#0A0A0D]"
                        aria-hidden="true"
                      >
                        <path
                          d="M19 18L32 12L45 18L42 24H22L19 18Z"
                          fill="currentColor"
                        />
                        <path
                          d="M21 24H43C43 26.5 38 28 32 28C26 28 21 26.5 21 24Z"
                          fill="currentColor"
                        />
                        <circle cx="32" cy="31" r="6.5" fill="currentColor" />
                        <path
                          d="M17 50C17 42.5 23.5 38.5 32 38.5C40.5 38.5 47 42.5 47 50"
                          fill="currentColor"
                        />
                        <circle
                          cx="32"
                          cy="49"
                          r="10.5"
                          fill="#FACC15"
                          stroke="currentColor"
                          strokeWidth="3.2"
                        />
                        <circle cx="32" cy="49" r="2.6" fill="currentColor" />
                        <path
                          d="M22.5 47.5H41.5M32 51.5V59"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>

                    <div className="flex flex-col items-center">
                      <span className="rounded-full bg-gradient-to-r from-[#FDE047] via-[#FACC15] to-[#EAB308] px-3 sm:px-4 py-1 text-center font-sans text-lg sm:text-[24px] font-extrabold italic leading-none text-black shadow-[0_4px_14px_rgba(250,204,21,0.35)] whitespace-nowrap">
                        20+ Years
                      </span>
                      <span className="mt-1.5 font-sans text-[11px] sm:text-sm font-bold italic leading-none text-white whitespace-nowrap">
                        Experienced Drivers
                      </span>
                    </div>
                  </div>

                  {/* 5 Golden Stars Flanked by Lines */}
                  <div className="mt-1.5 flex items-center justify-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-[1.5px] w-6 sm:w-8 rounded-full bg-white/75"
                    />
                    <div
                      className="flex items-center gap-1 text-[#FACC15]"
                      aria-label="5 star experienced drivers"
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <svg
                          key={i}
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className="h-3 w-3"
                          aria-hidden="true"
                        >
                          <path d="M10 1.5l2.58 5.23 5.77.84-4.17 4.07.98 5.75L10 14.67l-5.16 2.72.98-5.75L1.65 7.57l5.77-.84L10 1.5z" />
                        </svg>
                      ))}
                    </div>
                    <span
                      aria-hidden="true"
                      className="h-[1.5px] w-6 sm:w-8 rounded-full bg-white/75"
                    />
                  </div>
                </div>

                {/* Right Golden Laurel Branch */}
                <svg
                  viewBox="0 0 32 90"
                  fill="none"
                  className="h-16 w-5 sm:h-24 sm:w-8 shrink-0 -scale-x-100 drop-shadow-[0_0_10px_rgba(250,204,21,0.3)]"
                  aria-hidden="true"
                >
                  <path
                    d="M27 80C14 66 9 48 13 24C15 14 20 8 27 4"
                    stroke="#EAB308"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M20 73C13 70 10 64 14 59C19 62 21 67 20 73ZM14 60C7 57 6 51 10 46C15 49 16 55 14 60ZM12 47C6 43 6 36 11 32C16 36 16 42 12 47ZM14 33C9 29 10 22 15 19C19 23 18 29 14 33ZM19 20C15 15 17 10 22 9C24 13 22 18 19 20Z"
                    fill="#FACC15"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* 4-Card Fleet Grid */}
          <div className="relative z-10 mt-7 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {FLEET_VEHICLES.map((vehicle) => (
              <motion.article
                key={vehicle.id}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="group relative flex flex-col justify-between rounded-[22px] border border-[#FACC15]/70 bg-[#0B0B0D]/95 px-4 pt-3 pb-5 overflow-hidden shadow-[0_14px_36px_rgba(0,0,0,0.85),inset_0_-14px_30px_rgba(234,179,8,0.12)] hover:border-[#FDE047] hover:shadow-[0_18px_46px_rgba(250,204,21,0.24),inset_0_-18px_34px_rgba(250,204,21,0.16)] transition-all"
              >
                {/* Luminous Golden Archway Backdrop at Top */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-0 h-44"
                  style={{
                    background:
                      "radial-gradient(ellipse 88% 85% at 54% 32%, rgba(250, 204, 21, 0.56) 0%, rgba(202, 138, 4, 0.28) 48%, rgba(11, 11, 13, 0) 82%)",
                  }}
                />

                {/* Bottom Golden Rim Glow Line */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-4 bottom-0 z-0 h-[2px] bg-gradient-to-r from-transparent via-[#FDE047] to-transparent opacity-90"
                />

                {/* Car Studio Stage (Click to inspect 360° Details) */}
                <button
                  type="button"
                  onClick={() => setSelectedModalVehicle(vehicle)}
                  aria-label={`Inspect ${vehicle.name} in 360 degree viewer`}
                  className="relative z-10 h-44 sm:h-48 w-full flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] rounded-2xl cursor-pointer"
                >
                  {/* Right-Side Golden Arch Spotlight */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-1 top-2 z-0 h-32 w-32 sm:h-36 sm:w-36 rounded-full opacity-95"
                    style={{
                      background:
                        "radial-gradient(circle at 46% 36%, rgba(254, 240, 138, 0.92) 0%, rgba(250, 204, 21, 0.72) 40%, rgba(161, 98, 7, 0.34) 72%, rgba(11, 11, 13, 0) 100%)",
                    }}
                  />

                  {/* Warm Golden Floor Reflection Under Tires */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-2 bottom-1 z-0 h-11 rounded-full blur-md"
                    style={{
                      background:
                        "radial-gradient(ellipse at center, rgba(250, 204, 21, 0.42) 0%, rgba(161, 98, 7, 0.18) 54%, transparent 82%)",
                    }}
                  />

                  <div
                    className={`relative z-10 mx-auto aspect-[4/3] h-full max-w-full transition-transform duration-300 ease-out ${prefersReducedMotion
                      ? ""
                      : "group-hover:scale-[1.04]"
                      }`}
                  >
                    <Image
                      src={vehicle.image}
                      alt={`${vehicle.name} three-quarter view`}
                      fill
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw"
                      className="object-contain object-center mix-blend-lighten brightness-[0.92] contrast-[1.16] scale-[1.08] [mask-image:radial-gradient(ellipse_90%_84%_at_50%_52%,#000_56%,transparent_96%)]"
                    />
                  </div>
                </button>

                {/* Vehicle Details & Specs */}
                <div className="relative z-10 mt-0.5 text-center">
                  <h3 className="font-sans text-lg sm:text-[19px] font-bold tracking-tight text-white">
                    {vehicle.name}
                  </h3>

                  <div className="mt-2.5 flex items-center justify-center gap-3 text-[11px] sm:text-xs font-medium text-neutral-200 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1">
                      <Users
                        className="h-3.5 w-3.5 text-[#FACC15] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{vehicle.passengers}</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Briefcase
                        className="h-3.5 w-3.5 text-[#FACC15] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{vehicle.luggage}</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Snowflake
                        className="h-3.5 w-3.5 text-[#FACC15] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{vehicle.ac}</span>
                    </span>
                  </div>

                  {/* Subtle Divider */}
                  <div
                    aria-hidden="true"
                    className="my-3.5 h-px w-full bg-gradient-to-r from-transparent via-white/25 to-transparent"
                  />

                  {/* Inline Price Row: [From] ₹XX /km */}
                  <div className="flex items-center justify-center gap-2">
                    <span className="rounded-full bg-gradient-to-r from-[#FACC15]/90 to-[#CA8A04]/85 px-2.5 py-0.5 text-[11px] font-extrabold text-black leading-tight">
                      From
                    </span>
                    <p className="flex items-baseline gap-0.5 leading-none">
                      <span className="text-[28px] sm:text-[32px] font-extrabold tracking-tight text-[#FACC15]">
                        {vehicle.rateValue ?? vehicle.tariffNote}
                      </span>
                      {vehicle.rateUnit ? (
                        <span className="text-base sm:text-lg font-bold text-white/95">
                          {vehicle.rateUnit}
                        </span>
                      ) : null}
                    </p>
                  </div>

                  {/* Book Now CTA with Black Circle Chevron */}
                  <div className="mt-4 flex justify-center">
                    <button
                      type="button"
                      onClick={() => handleBookVehicle(vehicle)}
                      className="inline-flex min-w-[168px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-b from-[#FDE047] via-[#FACC15] to-[#EAB308] pl-6 pr-2.5 py-2 text-sm font-extrabold text-black shadow-[0_6px_22px_rgba(250,204,21,0.35)] hover:brightness-105 hover:shadow-[0_8px_28px_rgba(250,204,21,0.5)] active:scale-[0.98] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047]"
                    >
                      <span>Book Now</span>
                      <span
                        aria-hidden="true"
                        className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-black text-white"
                      >
                        <ChevronRight className="h-3.5 w-3.5 stroke-[2.8]" />
                      </span>
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Bottom 4-Item Trust & Support Strip */}
          <div className="relative z-10 mt-6 sm:mt-7 rounded-2xl border border-[#FACC15]/55 bg-[#0C0B08]/92 px-4 py-4 sm:px-8 sm:py-4.5 shadow-[0_12px_32px_rgba(0,0,0,0.85),inset_0_-8px_22px_rgba(250,204,21,0.12)] overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 bottom-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#FACC15] to-transparent opacity-85"
            />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 items-center">
              {/* 1. Safe & Reliable Travel */}
              <div className="flex items-center gap-2.5 sm:gap-3.5">
                <ShieldCheck
                  className="h-7 w-7 sm:h-9 sm:w-9 text-[#FACC15] shrink-0 stroke-[2]"
                  aria-hidden="true"
                />
                <p className="text-[11px] sm:text-sm font-medium text-white leading-snug">
                  Safe &amp;
                  <br />
                  Reliable Travel
                </p>
              </div>

              {/* 2. Well-Maintained Vehicles */}
              <div className="flex items-center gap-2.5 sm:gap-3.5">
                <svg
                  viewBox="0 0 48 36"
                  fill="none"
                  className="h-7 w-9 sm:h-9 sm:w-11 text-[#FACC15] shrink-0"
                  aria-hidden="true"
                >
                  <path
                    d="M38 2L39.5 6.5L44 8L39.5 9.5L38 14L36.5 9.5L32 8L36.5 6.5L38 2Z"
                    fill="currentColor"
                  />
                  <path
                    d="M8 21L12.5 13C13.6 11.2 15.5 10 17.6 10H29.4C31.5 10 33.4 11.2 34.5 13L39 21C41 21.5 42 23 42 25V29C42 30.1 41.1 31 40 31H37C35.9 31 35 30.1 35 29V28H12V29C12 30.1 11.1 31 10 31H7C5.9 31 5 30.1 5 29V25C5 23 6 21.5 8 21Z"
                    fill="currentColor"
                  />
                  <path
                    d="M14.5 14L12 19.5H35L32.5 14H14.5Z"
                    fill="#0C0B08"
                  />
                  <circle cx="11.5" cy="23.5" r="2" fill="#0C0B08" />
                  <circle cx="35.5" cy="23.5" r="2" fill="#0C0B08" />
                </svg>
                <p className="text-[11px] sm:text-sm font-medium text-white leading-snug">
                  Well-Maintained
                  <br />
                  Vehicles
                </p>
              </div>

              {/* 3. 24/7 Booking Support */}
              <div className="flex items-center gap-2.5 sm:gap-3.5">
                <svg
                  viewBox="0 0 44 44"
                  fill="none"
                  className="h-7 w-7 sm:h-9 sm:w-9 text-[#FACC15] shrink-0"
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
                <p className="text-[11px] sm:text-sm font-medium text-white leading-snug">
                  24/7
                  <br />
                  Booking Support
                </p>
              </div>

              {/* 4. Local, Outstation & Airport Trips */}
              <div className="flex items-center gap-2.5 sm:gap-3.5">
                <MapPin
                  className="h-7 w-7 sm:h-9 sm:w-9 text-[#FACC15] shrink-0 stroke-[2]"
                  aria-hidden="true"
                />
                <p className="text-[11px] sm:text-sm font-medium text-white leading-snug">
                  Local, Outstation
                  <br />
                  &amp; Airport Trips
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 360-Degree Vehicle Details Modal */}
      <Vehicle360Modal
        key={selectedModalVehicle?.id ?? "closed"}
        vehicle={selectedModalVehicle}
        onClose={() => setSelectedModalVehicle(null)}
        onBookVehicle={handleBookVehicle}
      />
    </section>
  );
}
