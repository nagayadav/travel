"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Box,
  Building2,
  CarFront,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Clock,
  Landmark,
  Mail,
  MapPin,
  Phone,
  Plane,
  Route,
  ShieldCheck,
  Signpost,
  Users,
} from "lucide-react";
import { NAV_LINKS, SERVICES } from "@/config/site";

const SERVICE_FOOTER_ICONS = {
  MapPin: CarFront,
  Compass: Route,
  Plane,
  Users,
  Landmark,
  Briefcase: Building2,
};

function BrandHeaderMark({ centered = false }: { centered?: boolean }) {
  return (
    <Link href="/" className="inline-block group focus:outline-none">
      <div
        className={`flex flex-col ${centered ? "items-center text-center" : "items-start"}`}
      >
        {centered ? (
          <div className="relative h-16 w-48">
            <Image
              src="/images/dasari-logo.png"
              alt="Dasari Travels"
              fill
              sizes="192px"
              className="object-contain object-center"
            />
          </div>
        ) : (
          <>
            {/* Golden Car Roof Silhouette */}
            <svg
              viewBox="0 0 170 28"
              fill="none"
              className="h-5 w-36 text-[#FACC15] -mb-1"
              aria-hidden="true"
            >
              <path
                d="M8 22C34 15 58 6 92 5C120 4 142 13 162 20C140 16 118 11 92 12C64 13 38 18 8 22Z"
                fill="currentColor"
              />
              <path
                d="M52 17C68 12 88 10 112 13"
                stroke="#FDE047"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>

            <span className="font-sans text-2xl sm:text-[26px] font-extrabold italic tracking-tight leading-none">
              <span className="text-white">Dasari </span>
              <span className="text-[#FACC15]">Travels</span>
            </span>
          </>
        )}

        <div className="mt-1.5 flex items-center gap-2 text-[11px] font-medium text-neutral-300">
          <span aria-hidden="true" className="h-[1px] w-5 bg-[#FACC15]/70" />
          <span>Your Ride, Anytime-Anywhere</span>
          <span aria-hidden="true" className="h-[1px] w-5 bg-[#FACC15]/70" />
        </div>
      </div>
    </Link>
  );
}

function SocialIcons() {
  return (
    <div className="flex items-center gap-2.5">
      {/* YouTube */}
      <a
        href="https://www.youtube.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Dasari Travels on YouTube"
        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#121318] hover:border-[#FACC15]/70 transition-colors"
      >
        <span className="inline-flex h-5 w-6 items-center justify-center rounded bg-[#FF0000] text-white">
          <svg viewBox="0 0 12 12" fill="currentColor" className="h-2.5 w-2.5" aria-hidden="true">
            <path d="M4 2.5L9.5 6L4 9.5V2.5Z" />
          </svg>
        </span>
      </a>

      {/* Instagram */}
      <a
        href="https://www.instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Dasari Travels on Instagram"
        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#121318] hover:border-[#FACC15]/70 transition-colors"
      >
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-gradient-to-tr from-[#F59E0B] via-[#EC4899] to-[#8B5CF6] text-white">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-3.5 w-3.5" aria-hidden="true">
            <rect x="2.5" y="2.5" width="11" height="11" rx="3" />
            <circle cx="8" cy="8" r="2.5" />
            <circle cx="11.5" cy="4.5" r="0.7" fill="currentColor" stroke="none" />
          </svg>
        </span>
      </a>

      {/* WhatsApp */}
      <a
        href="https://wa.me/916305728398"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Dasari Travels on WhatsApp"
        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#121318] hover:border-[#FACC15]/70 transition-colors"
      >
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#22C55E] text-white">
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
            <path d="M12 2a10 10 0 0 0-8.54 15.2L2 22l4.94-1.39A10 10 0 1 0 12 2Zm5.28 14.12c-.22.62-1.27 1.18-1.76 1.25-.45.06-1.02.09-1.65-.11-.38-.12-.87-.28-1.5-.55-2.64-1.14-4.36-3.8-4.49-3.98-.13-.18-1.07-1.42-1.07-2.71s.68-1.92.92-2.18c.24-.26.52-.33.7-.33h.5c.16 0 .38-.06.59.45.22.53.75 1.83.82 1.96.07.13.11.29.02.46-.09.18-.13.29-.26.44-.13.15-.28.34-.4.46-.13.13-.27.27-.12.53.15.26.68 1.12 1.46 1.81 1 .89 1.84 1.17 2.11 1.3.26.13.42.11.57-.07.15-.18.66-.77.83-1.03.18-.26.35-.22.59-.13.24.09 1.53.72 1.79.85.26.13.44.2.5.31.07.11.07.64-.15 1.26Z" />
          </svg>
        </span>
      </a>
    </div>
  );
}

export function Footer() {
  const [quickLinksOpen, setQuickLinksOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(true);

  return (
    <footer className="relative overflow-hidden bg-[#060709] text-white border-t border-[#FACC15]/20">
      {/* Mobile Top-Right Sweeping Golden Curve */}
      <svg
        aria-hidden="true"
        viewBox="0 0 260 70"
        fill="none"
        className="pointer-events-none md:hidden absolute top-0 right-0 z-0 h-14 w-56"
      >
        <path
          d="M260 0H18C90 36 168 48 260 22V0Z"
          fill="url(#mobileFooterTopGold)"
        />
        <defs>
          <linearGradient
            id="mobileFooterTopGold"
            x1="18"
            y1="0"
            x2="260"
            y2="36"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#CA8A04" stopOpacity="0.35" />
            <stop offset="0.55" stopColor="#FACC15" />
            <stop offset="1" stopColor="#FDE047" />
          </linearGradient>
        </defs>
      </svg>

      {/* ================= MOBILE FOOTER (< md) ================= */}
      <div className="relative z-10 md:hidden px-4 pt-9 pb-6 space-y-5">
        {/* Centered Brand & Tagline */}
        <div className="flex flex-col items-center text-center space-y-3">
          <BrandHeaderMark centered />
          <p className="text-xs text-neutral-300 leading-relaxed max-w-xs">
            Reliable, comfortable and safe travel solutions for your everyday
            journeys, family trips and special occasions.
          </p>
        </div>

        {/* 3 Trust Items Row with Vertical Dividers */}
        <div className="flex items-center justify-between pt-1 pb-2 max-w-sm mx-auto">
          <div className="flex-1 flex flex-col items-center text-center gap-1.5 px-2">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-b from-[#FDE047] to-[#EAB308] text-black shadow-[0_0_16px_rgba(250,204,21,0.35)]">
              <ShieldCheck className="h-5 w-5 stroke-[2.2]" aria-hidden="true" />
            </span>
            <span className="text-[11px] font-medium leading-tight text-neutral-200">
              Safe
              <br />
              Travel
            </span>
          </div>

          <span aria-hidden="true" className="h-12 w-px bg-white/15" />

          <div className="flex-1 flex flex-col items-center text-center gap-1.5 px-2">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-b from-[#FDE047] to-[#EAB308] text-black shadow-[0_0_16px_rgba(250,204,21,0.35)]">
              <Users className="h-5 w-5 stroke-[2.2]" aria-hidden="true" />
            </span>
            <span className="text-[11px] font-medium leading-tight text-neutral-200">
              Experienced
              <br />
              Drivers
            </span>
          </div>

          <span aria-hidden="true" className="h-12 w-px bg-white/15" />

          <div className="flex-1 flex flex-col items-center text-center gap-1.5 px-2">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#FACC15]/60 bg-[#141106] text-[#FACC15] shadow-[0_0_14px_rgba(250,204,21,0.22)]">
              <span className="text-[11px] font-extrabold">24/7</span>
            </span>
            <span className="text-[11px] font-medium leading-tight text-neutral-200">
              24/7
              <br />
              Support
            </span>
          </div>
        </div>

        {/* Quick Links Accordion */}
        <div className="rounded-xl border border-white/15 bg-[#0C0D11]/95 overflow-hidden">
          <button
            type="button"
            onClick={() => setQuickLinksOpen((prev) => !prev)}
            aria-expanded={quickLinksOpen}
            className="w-full px-4 py-3 flex items-center justify-between text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
          >
            <span className="inline-flex items-center gap-2.5 font-sans text-sm font-bold text-white">
              <Box className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
              <span>Quick Links</span>
            </span>
            {quickLinksOpen ? (
              <ChevronUp className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
            )}
          </button>

          {quickLinksOpen ? (
            <div className="px-4 pb-3.5 pt-1 border-t border-white/10 space-y-2">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center justify-between py-1 text-xs font-medium text-neutral-200 hover:text-[#FACC15]"
                >
                  <span>{item.label === "About" ? "About Us" : item.label}</span>
                  <ChevronRight className="h-3.5 w-3.5 text-[#FACC15]" aria-hidden="true" />
                </Link>
              ))}
              <Link
                href="/#book-ride"
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#FDE047] via-[#FACC15] to-[#EAB308] px-4 py-2 text-xs font-extrabold text-black"
              >
                <CarFront className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Book a Ride</span>
              </Link>
            </div>
          ) : null}
        </div>

        {/* Our Services Accordion */}
        <div className="rounded-xl border border-white/15 bg-[#0C0D11]/95 overflow-hidden">
          <button
            type="button"
            onClick={() => setServicesOpen((prev) => !prev)}
            aria-expanded={servicesOpen}
            className="w-full px-4 py-3 flex items-center justify-between text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
          >
            <div>
              <span className="inline-flex items-center gap-2.5 font-sans text-sm font-bold text-white">
                <CarFront className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
                <span>Our Services</span>
              </span>
              <div
                aria-hidden="true"
                className="mt-1 h-[1.5px] w-28 rounded-full bg-gradient-to-r from-[#FACC15] to-transparent"
              />
            </div>
            {servicesOpen ? (
              <ChevronUp className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
            )}
          </button>

          {servicesOpen ? (
            <ul className="px-3 pb-3.5 space-y-2">
              {SERVICES.map((service) => {
                const Icon = SERVICE_FOOTER_ICONS[service.iconName];
                return (
                  <li key={service.id}>
                    <Link
                      href={`/services#${service.id}`}
                      className="flex items-center justify-between rounded-full border border-white/15 bg-[#121318] pl-1.5 pr-3.5 py-1 text-xs font-medium text-neutral-200 hover:border-[#FACC15]/70"
                    >
                      <span className="inline-flex items-center gap-3">
                        <span className="inline-flex h-6 w-10 items-center justify-center rounded-full bg-[#FACC15] text-black">
                          <Icon className="h-3.5 w-3.5 stroke-[2.2]" aria-hidden="true" />
                        </span>
                        <span>{service.title}</span>
                      </span>
                      <ChevronRight className="h-3.5 w-3.5 text-neutral-400" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : null}
        </div>

        {/* Mobile Get in Touch Card with Bottom-Right Sunset Innova */}
        <div className="relative overflow-hidden rounded-2xl border border-[#FACC15]/75 bg-[#090A0D] p-4 pb-6 shadow-[0_0_24px_rgba(250,204,21,0.16)]">
          {/* Top-right diagonal gold corner ribbon */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 right-4 h-7 w-3 -rotate-45 bg-[#FACC15]"
          />

          {/* Bottom-right warm sunset + Innova Crysta */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 z-0 h-32 w-48"
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 65% 32%, rgba(250, 204, 21, 0.36) 0%, rgba(180, 83, 9, 0.16) 46%, transparent 78%)",
              }}
            />
            <Image
              src="/images/cars/innova-crysta.jpg"
              alt=""
              fill
              sizes="192px"
              className="object-contain object-right-bottom mix-blend-lighten brightness-[0.94] contrast-[1.15] [mask-image:radial-gradient(ellipse_92%_86%_at_60%_56%,#000_58%,transparent_98%)]"
            />
          </div>

          <div className="relative z-10">
            <h3 className="inline-flex items-center gap-2.5 font-sans text-base font-extrabold text-white">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#FACC15] text-black">
                <Phone className="h-3.5 w-3.5 fill-black" aria-hidden="true" />
              </span>
              <span>Get in Touch</span>
            </h3>
            <div
              aria-hidden="true"
              className="mt-1.5 h-[1.5px] w-32 rounded-full bg-gradient-to-r from-[#FACC15] to-transparent"
            />

            <ul className="mt-3.5 space-y-2.5 text-xs text-neutral-200 max-w-[74%]">
              <li>
                <a
                  href="tel:+916305728398"
                  className="inline-flex items-center gap-2.5 font-bold text-white"
                >
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FACC15] text-black">
                    <Phone className="h-3 w-3 fill-black" aria-hidden="true" />
                  </span>
                  <span>+91 63057 28398</span>
                </a>
              </li>

              <li>
                <a
                  href="mailto:info@dasaritravels.com"
                  className="inline-flex items-center gap-2.5"
                >
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FACC15] text-black">
                    <Mail className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <span>info@dasaritravels.com</span>
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FACC15] text-black">
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                </span>
                <span>Hyderabad, Telangana, India</span>
              </li>

              <li className="flex items-center gap-2.5 pt-0.5">
                <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FACC15] text-black">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FACC15]/55 bg-[#121318] px-3 py-0.5 text-[11px] font-semibold text-white">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-emerald-400"
                  />
                  24/7 Available
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Mobile Skyline Silhouette & Sweeping Golden Ribbon */}
        <div className="relative pt-1">
          <div className="relative h-20 w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <Image
              src="/images/footer-skyline.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-bottom opacity-95 select-none"
            />
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 400 28"
            preserveAspectRatio="none"
            fill="none"
            className="w-full h-5 -mt-3 relative z-10"
          >
            <path
              d="M0 16 C 95 2, 185 26, 280 20 C 335 16, 370 10, 400 12"
              stroke="#FACC15"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Mobile Follow Us & Copyright */}
        <div className="flex flex-col items-center gap-3 text-center pt-1">
          <div className="flex items-center justify-center gap-3 w-full">
            <span
              aria-hidden="true"
              className="h-px flex-1 max-w-[48px] bg-[#FACC15]/40"
            />
            <span className="text-xs font-bold text-[#FACC15]">Follow Us</span>
            <SocialIcons />
            <span
              aria-hidden="true"
              className="h-px flex-1 max-w-[48px] bg-[#FACC15]/40"
            />
          </div>

          <p className="text-[11px] text-neutral-300">
            © 2026 Dasari Travels. All Rights Reserved.
          </p>
        </div>
      </div>

      {/* ================= DESKTOP & TABLET FOOTER (md+) ================= */}
      <div className="hidden md:block relative">
        {/* Right-Side Diagonal Golden Spotlight Beam */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute -top-10 right-[3%] z-0 h-[92%] w-24 xl:w-28 -skew-x-[22deg] bg-gradient-to-b from-[#FDE047] via-[#FACC15] to-[#CA8A04] opacity-90"
        />

        {/* Right-Side Innova Crysta Studio Car Accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden xl:block absolute right-0 bottom-20 z-[1] h-56 w-72"
        >
          <Image
            src="/images/cars/innova-crysta.jpg"
            alt=""
            fill
            sizes="288px"
            className="object-contain object-right-bottom mix-blend-lighten brightness-[0.94] contrast-[1.15] [mask-image:radial-gradient(ellipse_90%_85%_at_58%_55%,#000_62%,transparent_100%)]"
          />
        </div>

        {/* Bottom Scenic Skyline (Highway Car, Sun, Charminar, Temple) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-16 z-0 h-32 overflow-hidden"
        >
          <div className="relative mx-auto h-full max-w-[1150px] [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
            <Image
              src="/images/footer-skyline.jpg"
              alt=""
              fill
              sizes="(max-width: 1150px) 100vw, 1150px"
              className="object-cover object-bottom opacity-95 select-none"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#060709] via-transparent to-transparent h-8" />
          </div>
        </div>

        {/* Bottom Sweeping Golden Curve */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          fill="none"
          className="pointer-events-none absolute inset-x-0 bottom-11 z-[2] h-16 w-full"
        >
          <path
            d="M0 58 C 280 8, 520 82, 860 72 C 1120 64, 1280 28, 1440 44"
            stroke="url(#footerWaveGold)"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient
              id="footerWaveGold"
              x1="0"
              y1="50"
              x2="1440"
              y2="45"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#CA8A04" />
              <stop offset="0.35" stopColor="#FACC15" />
              <stop offset="0.7" stopColor="#FDE047" />
              <stop offset="1" stopColor="#CA8A04" />
            </linearGradient>
          </defs>
        </svg>

        {/* Main 4-Column Content */}
        <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-8 pt-12 pb-32">
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
            {/* Column 1: Brand + 3 Mini Trust Badges */}
            <div className="lg:col-span-3 space-y-4">
              <BrandHeaderMark />

              <p className="text-xs sm:text-[13px] italic text-neutral-300 leading-relaxed max-w-xs">
                Reliable, comfortable and safe travel solutions for your everyday
                journeys, family trips and special occasions.
              </p>

              {/* 3 Mini Trust Cards */}
              <div className="grid grid-cols-3 gap-2 pt-1 max-w-xs">
                <div className="rounded-xl border border-white/15 bg-[#101116]/90 px-2 py-2.5 text-center flex flex-col items-center gap-1.5 shadow-sm">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-b from-[#FDE047] to-[#EAB308] text-black">
                    <ShieldCheck className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
                  </span>
                  <span className="text-[11px] font-medium leading-tight text-neutral-200">
                    Safe
                    <br />
                    Travel
                  </span>
                </div>

                <div className="rounded-xl border border-white/15 bg-[#101116]/90 px-2 py-2.5 text-center flex flex-col items-center gap-1.5 shadow-sm">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-b from-[#FDE047] to-[#EAB308] text-black">
                    <Users className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
                  </span>
                  <span className="text-[11px] font-medium leading-tight text-neutral-200">
                    Experienced
                    <br />
                    Drivers
                  </span>
                </div>

                <div className="rounded-xl border border-white/15 bg-[#101116]/90 px-2 py-2.5 text-center flex flex-col items-center gap-1.5 shadow-sm">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#FACC15]/50 bg-[#171408] text-[#FACC15] text-[10px] font-extrabold">
                    24/7
                  </span>
                  <span className="text-[11px] font-medium leading-tight text-neutral-200">
                    24/7
                    <br />
                    Support
                  </span>
                </div>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="lg:col-span-2 space-y-3.5">
              <div>
                <h3 className="inline-flex items-center gap-2 font-sans text-base font-extrabold text-white">
                  <Box className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
                  <span>Quick Links</span>
                </h3>
                <div
                  aria-hidden="true"
                  className="mt-1.5 h-[1.5px] w-28 rounded-full bg-gradient-to-r from-[#FACC15] to-transparent"
                />
              </div>

              <ul className="space-y-2.5 text-sm">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-2 text-neutral-300 hover:text-[#FACC15] transition-colors"
                    >
                      <ChevronRight
                        className="h-3.5 w-3.5 text-[#FACC15] stroke-[2.5]"
                        aria-hidden="true"
                      />
                      <span>{item.label === "About" ? "About Us" : item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="pt-1">
                <Link
                  href="/#book-ride"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#FDE047] via-[#FACC15] to-[#EAB308] px-5 py-2 text-xs sm:text-sm font-extrabold text-black shadow-[0_6px_20px_rgba(250,204,21,0.3)] hover:brightness-105 transition-all"
                >
                  <CarFront className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
                  <span>Book a Ride</span>
                  <ChevronRight className="h-3.5 w-3.5 stroke-[2.8]" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Column 3: Our Services */}
            <div className="lg:col-span-3 space-y-3.5">
              <div>
                <h3 className="inline-flex items-center gap-2 font-sans text-base font-extrabold text-white">
                  <Signpost className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
                  <span>Our Services</span>
                </h3>
                <div
                  aria-hidden="true"
                  className="mt-1.5 h-[1.5px] w-32 rounded-full bg-gradient-to-r from-[#FACC15] to-transparent"
                />
              </div>

              <ul className="space-y-2 max-w-[240px]">
                {SERVICES.map((service) => {
                  const Icon = SERVICE_FOOTER_ICONS[service.iconName];
                  return (
                    <li key={service.id}>
                      <Link
                        href={`/services#${service.id}`}
                        className="flex items-center gap-2.5 rounded-full border border-white/15 bg-[#101116]/90 pl-1.5 pr-4 py-1 text-xs sm:text-[13px] font-medium text-neutral-200 hover:border-[#FACC15]/70 hover:text-white transition-all"
                      >
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FACC15] text-black">
                          <Icon className="h-3.5 w-3.5 stroke-[2.2]" aria-hidden="true" />
                        </span>
                        <span>{service.title}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Column 4: Get in Touch Card */}
            <div className="lg:col-span-4 xl:pr-32">
              <div className="relative overflow-hidden rounded-2xl border border-[#FACC15]/75 bg-[#0A0B0E]/92 p-5 shadow-[0_0_28px_rgba(250,204,21,0.16)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 right-4 h-7 w-3 -rotate-45 bg-[#FACC15]"
                />

                <div>
                  <h3 className="inline-flex items-center gap-2.5 font-sans text-base font-extrabold text-white">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FACC15] text-black">
                      <Phone className="h-3.5 w-3.5 fill-black" aria-hidden="true" />
                    </span>
                    <span>Get in Touch</span>
                  </h3>
                  <div
                    aria-hidden="true"
                    className="mt-2 h-[1.5px] w-36 rounded-full bg-gradient-to-r from-[#FACC15] to-transparent"
                  />
                </div>

                <ul className="mt-4 space-y-3 text-xs sm:text-[13px] text-neutral-200">
                  <li>
                    <a
                      href="tel:+916305728398"
                      className="inline-flex items-center gap-3 font-bold text-white hover:text-[#FACC15] transition-colors"
                    >
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FACC15] text-black">
                        <Phone className="h-3.5 w-3.5 fill-black" aria-hidden="true" />
                      </span>
                      <span className="text-sm">+91 63057 28398</span>
                    </a>
                  </li>

                  <li>
                    <a
                      href="mailto:info@dasaritravels.com"
                      className="inline-flex items-center gap-3 hover:text-[#FACC15] transition-colors"
                    >
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FACC15] text-black">
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>info@dasaritravels.com</span>
                    </a>
                  </li>

                  <li className="flex items-center gap-3">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FACC15] text-black">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>Hyderabad, Telangana, India</span>
                  </li>

                  <li className="flex items-center gap-3 pt-0.5">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FACC15] text-black">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#FACC15]/55 bg-[#121318] px-3.5 py-1 text-xs font-semibold text-white">
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                      />
                      24/7 Available
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Social Bar */}
        <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-8 pb-5">
          <div className="rounded-full border border-[#FACC15]/60 bg-[#08090C]/95 px-6 py-3 flex items-center justify-between gap-4 text-xs text-neutral-300 shadow-[0_10px_30px_rgba(0,0,0,0.85)]">
            <p>© 2026 Dasari Travels. All Rights Reserved.</p>

            <span aria-hidden="true" className="h-4 w-px bg-[#FACC15]/30" />

            <p className="italic text-neutral-300 text-center">
              Your trusted travel partner for local and outstation journeys.
            </p>

            <span aria-hidden="true" className="h-4 w-px bg-[#FACC15]/30" />

            <div className="flex items-center gap-2.5">
              <span className="font-bold text-[#FACC15]">Follow Us</span>
              <span aria-hidden="true" className="h-4 w-px bg-[#FACC15]/30" />
              <SocialIcons />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
