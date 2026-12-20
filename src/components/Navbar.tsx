"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  CarFront,
  ChevronDown,
  Home,
  Info,
  Layers,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/config/site";

const NAV_ICONS: Record<string, typeof Home> = {
  "/": Home,
  "/fleet": CarFront,
  "/services": Layers,
  "/about": Info,
  "/contact": Phone,
};

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full bg-black/95 py-2.5 px-3 sm:px-6">
      <div className="mx-auto max-w-[1380px]">
        {/* Floating Black & Gold Pill Bar */}
        <div className="relative overflow-hidden flex h-14 sm:h-16 items-center justify-between gap-3 rounded-full border-[1.5px] border-[#FACC15]/85 bg-gradient-to-r from-[#090A0D] via-[#121318] to-[#090A0D] px-4 sm:px-6 shadow-[0_10px_30px_rgba(0,0,0,0.85),0_0_22px_rgba(250,204,21,0.16)]">
          {/* Left: Brand Logo + Diagonal Gold Slash */}
          <div className="flex items-center gap-3 sm:gap-5 h-full shrink-0">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] rounded-lg py-1"
            >
              <div className="relative h-10 w-32 sm:h-12 sm:w-36 shrink-0">
                <Image
                  src="/images/dasari-logo.png"
                  alt={SITE_CONFIG.brandName}
                  fill
                  priority
                  sizes="(max-width: 640px) 128px, 144px"
                  className="object-contain object-left transition-transform duration-200 group-hover:scale-[1.03]"
                />
              </div>
              <span className="sr-only">{SITE_CONFIG.brandName}</span>
            </Link>

            {/* Diagonal Golden Separator Line (\) */}
            <div
              aria-hidden="true"
              className="hidden lg:block h-full w-[3px] -skew-x-[24deg] bg-gradient-to-b from-[#FDE047] via-[#FACC15] to-[#CA8A04] shadow-[0_0_10px_rgba(250,204,21,0.45)]"
            />
          </div>

          {/* Center: Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1.5 xl:gap-3"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              const Icon = NAV_ICONS[item.href] ?? Home;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center gap-2 rounded-full px-3.5 xl:px-4 py-1.5 text-sm font-bold transition-all whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] ${
                    isActive
                      ? "bg-gradient-to-b from-[#FDE047] via-[#FACC15] to-[#EAB308] text-black shadow-[0_4px_14px_rgba(250,204,21,0.35)]"
                      : "text-white/95 hover:text-[#FACC15] hover:bg-white/5"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? "text-black" : "text-[#FACC15]"
                    }`}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                  {item.href === "/services" ? (
                    <ChevronDown
                      className={`h-3.5 w-3.5 -ml-0.5 ${
                        isActive ? "text-black" : "text-white/80"
                      }`}
                      aria-hidden="true"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          {/* Right: Hairline Divider + Book a Ride Pill + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <span
              aria-hidden="true"
              className="hidden lg:block h-6 w-px bg-white/25"
            />

            <Link
              href="/#book-ride"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#FDE047] via-[#FACC15] to-[#EAB308] px-5 py-2 text-sm font-extrabold text-black shadow-[0_4px_18px_rgba(250,204,21,0.35)] hover:brightness-105 hover:scale-[1.02] active:scale-[0.99] transition-all whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <CarFront className="h-4 w-4 text-black shrink-0" aria-hidden="true" />
              <span>Book a Ride</span>
              <ArrowRight className="h-4 w-4 stroke-[2.4] shrink-0" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex lg:hidden items-center justify-center rounded-full border border-[#FACC15]/40 bg-[#14151B] p-2 text-[#FACC15] hover:bg-[#FACC15]/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Dropdown Menu */}
        {mobileOpen ? (
          <div className="lg:hidden mt-2 rounded-2xl border border-[#FACC15]/60 bg-[#0A0B0E]/98 px-4 py-4 space-y-1.5 shadow-[0_18px_42px_rgba(0,0,0,0.9)]">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              const Icon = NAV_ICONS[item.href] ?? Home;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 rounded-full px-4 py-2.5 text-sm font-bold transition-colors ${
                    isActive
                      ? "bg-gradient-to-r from-[#FDE047] via-[#FACC15] to-[#EAB308] text-black"
                      : "text-neutral-200 hover:bg-white/5 hover:text-[#FACC15]"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? "text-black" : "text-[#FACC15]"
                    }`}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </Link>
              );
            })}
            <div className="pt-2">
              <Link
                href="/#book-ride"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#FDE047] via-[#FACC15] to-[#EAB308] px-4 py-3 text-sm font-extrabold text-black hover:brightness-105 transition-all"
              >
                <CarFront className="h-4 w-4" aria-hidden="true" />
                <span>Book a Ride</span>
                <ArrowRight className="h-4 w-4 stroke-[2.4]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
