"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const HeroCar3D = dynamic(
  () => import("./HeroCar3D").then((mod) => mod.HeroCar3D),
  {
    ssr: false,
    loading: () => (
      <div className="relative flex h-[300px] sm:h-[450px] md:h-[490px] lg:h-[540px] xl:h-[580px] w-full items-center justify-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-8 mx-auto h-24 w-72 sm:w-96 rounded-full bg-[#FACC15]/25 blur-2xl"
        />
        <div className="relative h-56 w-[88%] max-w-[540px] sm:h-72 lg:h-80">
          <Image
            src="/images/cars/hero-front-left.jpg"
            alt="Dasari Travels showroom vehicle preview"
            fill
            priority
            sizes="(max-width: 640px) 90vw, 540px"
            className="object-contain object-center mix-blend-lighten opacity-90 [mask-image:radial-gradient(ellipse_90%_85%_at_50%_50%,#000_55%,transparent_96%)]"
          />
        </div>
      </div>
    ),
  }
);

export function HeroSection() {
  return (
    <section
      id="home"
      aria-label="Dasari Travels 3D Showroom Hero"
      className="scroll-mt-20 relative overflow-hidden bg-[#000000] text-white flex flex-col items-center justify-start pt-5 pb-16 sm:pt-7 sm:pb-20"
    >
      {/* Deep Dark Surroundings with Subtle Outer Golden Curves (Zero Box Edges) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full opacity-65"
        >
          <defs>
            <radialGradient id="goldShapeLeft" cx="8%" cy="90%" r="40%">
              <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.11" />
              <stop offset="55%" stopColor="#92400E" stopOpacity="0.03" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="goldShapeRight" cx="92%" cy="14%" r="38%">
              <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.1" />
              <stop offset="60%" stopColor="#78350F" stopOpacity="0.03" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="goldArcStroke" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.02" />
              <stop offset="50%" stopColor="#FDE047" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#FBBF24" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          <ellipse cx="110" cy="840" rx="420" ry="200" fill="url(#goldShapeLeft)" />
          <ellipse cx="1330" cy="120" rx="400" ry="180" fill="url(#goldShapeRight)" />

          <path
            d="M-120 230 C 340 70, 960 50, 1560 400"
            stroke="url(#goldArcStroke)"
            strokeWidth="1.2"
          />
          <path
            d="M-80 810 C 360 660, 1080 650, 1540 830"
            stroke="url(#goldArcStroke)"
            strokeWidth="1"
          />
        </svg>
      </div>

      {/* Centered Hero Stack */}
      <div className="relative z-10 w-full flex flex-col items-center text-center">
        {/* Stacked Two-Line Tagline Above the Car */}
        <h1 className="px-4 font-sans font-extrabold tracking-tight text-center leading-[1.08] text-3xl sm:text-5xl lg:text-[3.4rem] select-none -mb-5 sm:-mb-10 lg:-mb-12 relative z-20">
          <span className="block text-white">Your Ride,</span>
          <span className="block text-[#FBBF24] drop-shadow-[0_0_18px_rgba(251,191,36,0.42)]">
            Anytime-Anywhere
          </span>
        </h1>

        {/* Real 3D Car & Full Bright Golden Circular Platform */}
        <div className="w-full">
          <HeroCar3D />
        </div>

        {/* CTA Directly Below the Car & Platform */}
        <div className="px-4 mt-1 sm:mt-2 relative z-20">
          <Link
            href="#book-ride"
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FBBF24] px-8 py-3.5 sm:px-10 sm:py-4 text-base sm:text-lg font-extrabold text-black shadow-[0_6px_28px_rgba(251,191,36,0.42)] hover:bg-[#FDE047] hover:scale-[1.03] hover:shadow-[0_8px_34px_rgba(251,191,36,0.6)] active:scale-[0.99] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Book a Ride
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
