"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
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
import {
  type BookingServiceMode,
  useBookingPrefill,
} from "./BookingContext";

const NAV_ICONS: Record<string, typeof Home> = {
  "#home": Home,
  "#fleet": CarFront,
  "#services": Layers,
  "#about": Info,
  "#contact": Phone,
};

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#home");
  const { triggerBookingPrefill } = useBookingPrefill();

  useEffect(() => {
    const sectionIds = ["home", "fleet", "services", "about", "contact"];

    const updateActiveSection = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        setActiveHref("#contact");
        return;
      }

      let current = "#home";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= 150) {
          current = `#${id}`;
        }
      }
      setActiveHref(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, []);

  const handleNavClick = (href: string) => {
    setActiveHref(href);
    setMobileOpen(false);
  };

  const handleQuickBooking = (mode: BookingServiceMode) => {
    setMobileOpen(false);
    triggerBookingPrefill({
      bookingMode: mode,
      tripType: mode === "Car Rent" ? "Round Trip" : "One Way",
    });
    document
      .getElementById("book-ride")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-black/95 py-2.5 px-3 sm:px-6">
      <div className="mx-auto max-w-[1380px]">
        {/* Outer Golden Halo + Luminous 1.5px Neon Gold Border (Outer Glow Only) */}
        <div className="relative rounded-full p-[1.5px] bg-gradient-to-r from-[#FDE047] via-[#FACC15] to-[#FEF08A] shadow-[0_0_26px_rgba(250,204,21,0.52),0_0_58px_rgba(245,158,11,0.28)]">
          {/* Clean Dark Pill Interior */}
          <div className="relative overflow-hidden flex h-14 sm:h-16 items-center justify-between gap-3 rounded-full bg-gradient-to-r from-[#090A0D] via-[#121318] to-[#090A0D] px-4 sm:px-6">
            {/* Left: Brand Logo + Diagonal Gold Slash */}
            <div className="relative z-10 flex items-center gap-3 sm:gap-5 h-full shrink-0">
            <Link
              href="#home"
              onClick={() => handleNavClick("#home")}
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
            className="relative z-10 hidden lg:flex items-center gap-1 xl:gap-2.5"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeHref === item.href;
              const Icon = NAV_ICONS[item.href] ?? Home;

              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={`inline-flex items-center gap-1.5 xl:gap-2 rounded-full px-2.5 xl:px-3.5 py-1.5 text-xs xl:text-sm font-bold transition-all whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] ${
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
                  {item.href === "#services" ? (
                    <ChevronDown
                      className={`h-3.5 w-3.5 -ml-0.5 ${
                        isActive ? "text-black" : "text-white/80"
                      }`}
                      aria-hidden="true"
                    />
                  ) : null}
                </a>
              );
            })}
          </nav>

          {/* Right: Hairline Divider + Book a Ride & Rent Car Pills + Mobile Toggle */}
          <div className="relative z-10 flex items-center gap-2 xl:gap-2.5 shrink-0">
            <span
              aria-hidden="true"
              className="hidden lg:block h-6 w-px bg-white/25"
            />

            <button
              type="button"
              onClick={() => handleQuickBooking("Ride Booking")}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-b from-[#FDE047] via-[#FACC15] to-[#EAB308] px-4 py-2 text-xs xl:text-sm font-extrabold text-black shadow-[0_4px_18px_rgba(250,204,21,0.35)] hover:brightness-105 hover:scale-[1.02] active:scale-[0.99] transition-all whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
            >
              <CarFront className="h-4 w-4 text-black shrink-0" aria-hidden="true" />
              <span>Book a Ride</span>
              <ArrowRight className="h-3.5 w-3.5 stroke-[2.4] shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => handleQuickBooking("Car Rent")}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#FACC15]/80 bg-[#0D0E12]/95 px-4 py-2 text-xs xl:text-sm font-bold text-white shadow-[0_0_16px_rgba(250,204,21,0.18)] hover:bg-[#FACC15] hover:text-black hover:scale-[1.02] active:scale-[0.99] transition-all whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047] cursor-pointer group"
            >
              <Calendar
                className="h-3.5 w-3.5 text-[#FACC15] group-hover:text-black shrink-0"
                aria-hidden="true"
              />
              <span>Rent Car</span>
            </button>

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
        </div>

        {/* Mobile / Tablet Dropdown Menu */}
        {mobileOpen ? (
          <div className="lg:hidden mt-2 rounded-2xl border border-[#FACC15]/60 bg-[#0A0B0E]/98 px-4 py-4 space-y-1.5 shadow-[0_18px_42px_rgba(0,0,0,0.9)]">
            {NAV_LINKS.map((item) => {
              const isActive = activeHref === item.href;
              const Icon = NAV_ICONS[item.href] ?? Home;

              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => handleNavClick(item.href)}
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
                </a>
              );
            })}
            <div className="pt-2 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => handleQuickBooking("Ride Booking")}
                className="flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-b from-[#FDE047] via-[#FACC15] to-[#EAB308] px-3 py-3 text-xs font-extrabold text-black hover:brightness-105 transition-all"
              >
                <CarFront className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Book a Ride</span>
              </button>
              <button
                type="button"
                onClick={() => handleQuickBooking("Car Rent")}
                className="flex w-full items-center justify-center gap-1.5 rounded-full border border-[#FACC15]/80 bg-[#0D0E12] px-3 py-3 text-xs font-bold text-white hover:bg-[#FACC15] hover:text-black transition-all"
              >
                <Calendar className="h-4 w-4 text-[#FACC15] shrink-0" aria-hidden="true" />
                <span>Rent Car</span>
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
