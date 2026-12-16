"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const HeroCar3D = dynamic(
  () => import("./HeroCar3D").then((mod) => mod.HeroCar3D),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[330px] sm:h-[420px] lg:h-[470px] w-full items-center justify-center">
        <div className="h-36 w-72 rounded-full border border-amber-400/30 bg-amber-500/5 blur-sm animate-pulse" />
      </div>
    ),
  }
);

export function HeroSection() {
  return (
    <section
      aria-label="Dasari Travels 3D Showroom Hero"
      className="relative overflow-hidden bg-[#020202] text-white min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center pt-6 pb-20 sm:pt-8 sm:pb-24"
    >
      {/* Deep Dark Surroundings with Subtle Outer Golden Curves (Zero Box Edges) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Subtle Outer Curved Golden Decorative Arcs */}
        <svg
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full opacity-75"
        >
          <defs>
            <radialGradient id="goldShapeLeft" cx="10%" cy="88%" r="48%">
              <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.14" />
              <stop offset="55%" stopColor="#92400E" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#020202" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="goldShapeRight" cx="90%" cy="18%" r="45%">
              <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.12" />
              <stop offset="60%" stopColor="#78350F" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#020202" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="goldArcStroke" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.03" />
              <stop offset="50%" stopColor="#FDE047" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#FBBF24" stopOpacity="0.03" />
            </linearGradient>
          </defs>

          <ellipse cx="140" cy="830" rx="460" ry="220" fill="url(#goldShapeLeft)" />
          <ellipse cx="1300" cy="140" rx="440" ry="200" fill="url(#goldShapeRight)" />

          <path
            d="M-120 240 C 340 80, 960 60, 1560 410"
            stroke="url(#goldArcStroke)"
            strokeWidth="1.25"
          />
          <path
            d="M-80 800 C 360 650, 1080 640, 1540 820"
            stroke="url(#goldArcStroke)"
            strokeWidth="1.1"
          />
        </svg>

        {/* Bottom Vignette */}
        <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-black to-transparent" />
      </div>

      {/* Centered Hero Stack */}
      <div className="relative z-10 w-full flex flex-col items-center text-center">
        {/* Brand Title Directly Above the Car */}
        <h1
          className="px-4 font-sans uppercase font-extrabold tracking-[0.14em] sm:tracking-[0.2em] text-3xl sm:text-5xl lg:text-6xl leading-none select-none -mb-3 sm:-mb-6 relative z-20"
          style={{
            textShadow: "0 6px 28px rgba(251, 191, 36, 0.28)",
          }}
        >
          <span className="animate-gold-text inline-block bg-gradient-to-r from-[#FEF08A] via-[#FBBF24] via-[#F59E0B] via-[#FDE047] to-[#FEF08A] bg-clip-text text-transparent drop-shadow-[0_2px_2px_rgba(0,0,0,0.95)]">
            DASARI TRAVELS
          </span>
        </h1>

        {/* Full-Width Unboxed 3D Car & Bright Full Circular Platform */}
        <div className="w-full">
          <HeroCar3D />
        </div>

        {/* Tagline & CTA Directly Below the Car & Platform */}
        <div className="px-4 -mt-2 sm:-mt-3 space-y-4 relative z-20">
          <p className="font-sans text-xl sm:text-2xl lg:text-[1.75rem] font-extrabold tracking-tight text-center">
            <span className="text-white">Your Ride, </span>
            <span className="text-[#FBBF24] drop-shadow-[0_0_18px_rgba(251,191,36,0.5)]">
              Anytime-Anywhere
            </span>
          </p>

          <div>
            <Link
              href="#book-ride"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FBBF24] px-6 py-2.5 text-sm font-bold text-black shadow-[0_6px_24px_rgba(251,191,36,0.38)] hover:bg-[#FDE047] hover:scale-[1.03] hover:shadow-[0_8px_30px_rgba(251,191,36,0.55)] active:scale-[0.99] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Book a Ride
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
