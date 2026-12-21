"use client";

import { useState } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  Snowflake,
  Users,
} from "lucide-react";
import { FLEET_VEHICLES, type VehicleItem } from "@/config/site";
import { useBookingPrefill } from "./BookingContext";
import { Vehicle360Modal } from "./Vehicle360Modal";

export function FleetSection({ showAllTitle = false }: { showAllTitle?: boolean }) {
  const [selectedModalVehicle, setSelectedModalVehicle] =
    useState<VehicleItem | null>(null);
  const [bookingMode, setBookingMode] = useState<"ride" | "rent">("ride");

  const prefersReducedMotion = useReducedMotion();
  const { triggerBookingPrefill } = useBookingPrefill();
  const pathname = usePathname();
  const router = useRouter();

  const handleBookVehicle = (
    vehicle: VehicleItem,
    mode: "ride" | "rent" = "ride"
  ) => {
    setSelectedModalVehicle(null);
    triggerBookingPrefill({
      bookingMode: mode === "rent" ? "Car Rent" : "Ride Booking",
      tripType: mode === "rent" ? "Round Trip" : undefined,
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
      className="scroll-mt-20 relative bg-black py-10 sm:py-14 lg:py-16 overflow-hidden"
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
            <div className="self-center shrink-0 lg:pl-8">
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

            {/* Subtle Left Hairline Divider */}
            <div
              aria-hidden="true"
              className="hidden lg:block h-16 w-px bg-white/15 shrink-0"
            />

            {/* Top-Center Title & Description */}
            <div className="flex-1 min-w-0 text-center px-1 sm:px-2">
              <h2
                id="fleet-heading"
                className="font-sans text-[26px] sm:text-3xl xl:text-[38px] font-extrabold tracking-tight leading-[1.14]"
              >
                <span className="text-white">Our Vehicle </span>
                <span className="text-[#FACC15]">Categories</span>
              </h2>

              <p className="mt-2.5 text-xs sm:text-sm text-neutral-200/95 leading-relaxed max-w-xl mx-auto">
                Choose your perfect travel option —{" "}
                <strong className="font-bold text-[#FACC15]">Book a Ride</strong>{" "}
                for your immediate travel
                <br className="hidden sm:inline" /> or{" "}
                <strong className="font-bold text-[#FACC15]">Rent a Car</strong>{" "}
                for your longer journeys.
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

            {/* 5 Golden Stars */}
            <div
              className="mt-2 flex items-center justify-center gap-1 text-[#FACC15]"
              aria-label="5 star experienced drivers"
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <svg
                  key={i}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                >
                  <path d="M10 1.5l2.58 5.23 5.77.84-4.17 4.07.98 5.75L10 14.67l-5.16 2.72.98-5.75L1.65 7.57l5.77-.84L10 1.5z" />
                </svg>
              ))}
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

          {/* Centered Dual Mode Selector: Ride Booking vs Car Rent */}
          <div className="relative z-10 mt-6 flex justify-center">
            <div
              role="tablist"
              aria-label="Travel booking mode"
              className="grid w-full max-w-[660px] grid-cols-1 sm:grid-cols-2 gap-1.5 rounded-2xl border border-[#FACC15]/75 bg-[#0A0A0D]/90 p-1.5 shadow-[0_0_28px_rgba(250,204,21,0.22),inset_0_0_16px_rgba(250,204,21,0.08)]"
            >
              {/* Tab 1: Ride Booking */}
              <button
                type="button"
                role="tab"
                aria-selected={bookingMode === "ride"}
                onClick={() => setBookingMode("ride")}
                className={`flex items-center justify-center gap-3 rounded-xl px-4 py-2.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047] ${
                  bookingMode === "ride"
                    ? "bg-gradient-to-b from-[#FEF08A] via-[#FACC15] to-[#EAB308] text-black shadow-[0_0_24px_rgba(250,204,21,0.45)]"
                    : "bg-transparent text-white hover:bg-white/5"
                }`}
              >
                <svg
                  viewBox="0 0 36 32"
                  fill="none"
                  className={`h-8 w-9 shrink-0 ${
                    bookingMode === "ride" ? "text-black" : "text-[#FACC15]"
                  }`}
                  aria-hidden="true"
                >
                  <circle cx="26.5" cy="9.5" r="3.2" fill="currentColor" />
                  <path
                    d="M21 25V17.5C21 15.5 22.8 14 25.5 14H27.5C30.2 14 32 15.5 32 17.5V25H29V20H24V25H21Z"
                    fill="currentColor"
                  />
                  <path
                    d="M4 17.5L6.8 11.8C7.5 10.4 8.9 9.5 10.5 9.5H17.5C18.9 9.5 20.1 10.2 20.8 11.3L19.2 14.5H9.2L7.5 17.5H19V24.5C19 25.3 18.3 26 17.5 26H15.5C14.7 26 14 25.3 14 24.5V23.5H7V24.5C7 25.3 6.3 26 5.5 26H3.8C3 26 2.5 25.3 2.5 24.5V19.5C2.5 18.5 3.1 17.8 4 17.5Z"
                    fill="currentColor"
                  />
                  <circle cx="6.2" cy="20.2" r="1.4" fill={bookingMode === "ride" ? "#FACC15" : "#0A0A0D"} />
                  <circle cx="15.8" cy="20.2" r="1.4" fill={bookingMode === "ride" ? "#FACC15" : "#0A0A0D"} />
                </svg>
                <div>
                  <div className="font-sans text-base sm:text-lg font-extrabold leading-tight">
                    Ride Booking
                  </div>
                  <div
                    className={`text-[11px] font-medium leading-tight mt-0.5 ${
                      bookingMode === "ride"
                        ? "text-black/85"
                        : "text-neutral-300"
                    }`}
                  >
                    Instant, hassle-free travel
                  </div>
                </div>
              </button>

              {/* Tab 2: Car Rent */}
              <button
                type="button"
                role="tab"
                aria-selected={bookingMode === "rent"}
                onClick={() => setBookingMode("rent")}
                className={`flex items-center justify-center gap-3 rounded-xl px-4 py-2.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047] ${
                  bookingMode === "rent"
                    ? "bg-gradient-to-b from-[#FEF08A] via-[#FACC15] to-[#EAB308] text-black shadow-[0_0_24px_rgba(250,204,21,0.45)]"
                    : "bg-transparent text-white hover:bg-white/5"
                }`}
              >
                <svg
                  viewBox="0 0 36 32"
                  fill="none"
                  className={`h-8 w-9 shrink-0 ${
                    bookingMode === "rent" ? "text-black" : "text-[#FACC15]"
                  }`}
                  aria-hidden="true"
                >
                  <rect
                    x="3"
                    y="5"
                    width="19"
                    height="17"
                    rx="2.5"
                    stroke="currentColor"
                    strokeWidth="2.2"
                  />
                  <path
                    d="M8 3V6.5M17 3V6.5M3 10.5H22"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <circle cx="8" cy="14.5" r="1.3" fill="currentColor" />
                  <circle cx="12.5" cy="14.5" r="1.3" fill="currentColor" />
                  <circle cx="17" cy="14.5" r="1.3" fill="currentColor" />
                  <circle cx="8" cy="18.5" r="1.3" fill="currentColor" />
                  <path
                    d="M15 21.5L17.2 17C17.8 15.8 19 15 20.4 15H27.6C29 15 30.2 15.8 30.8 17L33 21.5C33.8 22 34.2 22.8 34.2 23.8V27C34.2 27.6 33.7 28 33.1 28H31.2C30.6 28 30.2 27.6 30.2 27V26H17.8V27C17.8 27.6 17.4 28 16.8 28H14.9C14.3 28 13.8 27.6 13.8 27V23.8C13.8 22.8 14.2 22 15 21.5Z"
                    fill="currentColor"
                  />
                  <path
                    d="M19.2 17.2L17.8 20.5H30.2L28.8 17.2H19.2Z"
                    fill={bookingMode === "rent" ? "#FACC15" : "#0A0A0D"}
                  />
                  <circle cx="17.8" cy="23.2" r="1.3" fill={bookingMode === "rent" ? "#FACC15" : "#0A0A0D"} />
                  <circle cx="30.2" cy="23.2" r="1.3" fill={bookingMode === "rent" ? "#FACC15" : "#0A0A0D"} />
                </svg>
                <div>
                  <div className="font-sans text-base sm:text-lg font-extrabold leading-tight">
                    Car Rent
                  </div>
                  <div
                    className={`text-[11px] font-medium leading-tight mt-0.5 ${
                      bookingMode === "rent"
                        ? "text-black/85"
                        : "text-neutral-300"
                    }`}
                  >
                    Rent for hours, days or outstation
                  </div>
                </div>
              </button>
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

                  <div className="mt-2.5 flex items-center justify-center gap-2 text-[11px] sm:text-xs font-medium text-neutral-200 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1">
                      <Users
                        className="h-3.5 w-3.5 text-[#FACC15] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{vehicle.passengers}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-3 w-px bg-white/30"
                    />
                    <span className="inline-flex items-center gap-1">
                      <Briefcase
                        className="h-3.5 w-3.5 text-[#FACC15] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{vehicle.luggage}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-3 w-px bg-white/30"
                    />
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
                    className="my-3 h-px w-full bg-gradient-to-r from-transparent via-white/25 to-transparent"
                  />

                  {/* Dual Columns: Ride Booking (/km) | Car Rent (/day) */}
                  <div className="relative grid grid-cols-2 gap-2.5 pt-0.5">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-1 left-1/2 w-px -translate-x-1/2 bg-white/20"
                    />

                    {/* Left Column: Ride Booking */}
                    <div className="flex flex-col items-center">
                      <span className="rounded-full bg-gradient-to-r from-[#FDE047] via-[#FACC15] to-[#EAB308] px-2.5 py-0.5 text-[10.5px] font-extrabold text-black shadow-[0_2px_10px_rgba(250,204,21,0.3)] whitespace-nowrap">
                        Ride Booking
                      </span>

                      <p className="mt-2.5 flex items-baseline justify-center gap-1 leading-none whitespace-nowrap">
                        <span className="text-[11px] font-medium text-white/95">
                          From
                        </span>
                        <span className="text-[19px] sm:text-[21px] font-extrabold tracking-tight text-[#FACC15]">
                          {vehicle.rateValue ?? vehicle.tariffNote}
                        </span>
                        {vehicle.rateUnit ? (
                          <span className="text-[11px] font-semibold text-white/95">
                            {vehicle.rateUnit}
                          </span>
                        ) : null}
                      </p>

                      <button
                        type="button"
                        onClick={() => handleBookVehicle(vehicle, "ride")}
                        className={`mt-3 w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-b from-[#FEF08A] via-[#FACC15] to-[#EAB308] px-2 py-2 text-[11px] sm:text-xs font-extrabold text-black shadow-[0_4px_18px_rgba(250,204,21,0.42)] hover:brightness-105 active:scale-[0.98] transition-all whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047] ${
                          bookingMode === "ride" ? "ring-1 ring-[#FEF08A]/70" : "opacity-90 hover:opacity-100"
                        }`}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.1"
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        >
                          <circle cx="12" cy="12" r="9" />
                          <circle cx="12" cy="12" r="2" fill="currentColor" />
                          <path d="M3.6 10.5H20.4M12 14V21" strokeLinecap="round" />
                        </svg>
                        <span>Book a Ride</span>
                      </button>
                    </div>

                    {/* Right Column: Car Rent */}
                    <div className="flex flex-col items-center">
                      <span className="rounded-full bg-gradient-to-r from-[#FDE047] via-[#FACC15] to-[#EAB308] px-3 py-0.5 text-[10.5px] font-extrabold text-black shadow-[0_2px_10px_rgba(250,204,21,0.3)] whitespace-nowrap">
                        Car Rent
                      </span>

                      <p className="mt-2.5 flex items-baseline justify-center gap-1 leading-none whitespace-nowrap">
                        <span className="text-[11px] font-medium text-white/95">
                          From
                        </span>
                        <span className="text-[19px] sm:text-[21px] font-extrabold tracking-tight text-[#FACC15]">
                          {vehicle.rentValue ?? "₹2,999"}
                        </span>
                        <span className="text-[11px] font-semibold text-white/95">
                          {vehicle.rentUnit ?? "/day"}
                        </span>
                      </p>

                      <button
                        type="button"
                        onClick={() => handleBookVehicle(vehicle, "rent")}
                        className={`mt-3 group/rent w-full inline-flex items-center justify-center gap-1.5 rounded-full border px-2 py-2 text-[11px] sm:text-xs font-bold transition-all whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047] active:scale-[0.98] ${
                          bookingMode === "rent"
                            ? "border-[#FEF08A] bg-[#FACC15]/15 text-[#FEF08A] shadow-[0_0_20px_rgba(250,204,21,0.35)] hover:bg-[#FACC15] hover:text-black"
                            : "border-[#FACC15]/80 bg-[#0D0E12]/95 text-white shadow-[0_0_12px_rgba(250,204,21,0.16)] hover:bg-[#FACC15] hover:text-black"
                        }`}
                      >
                        <Calendar
                          className="h-3.5 w-3.5 text-[#FACC15] group-hover/rent:text-black shrink-0"
                          aria-hidden="true"
                        />
                        <span>Rent Now</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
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
