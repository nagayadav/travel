"use client";

import { usePathname, useRouter } from "next/navigation";
import { useReducedMotion } from "framer-motion";
import { ArrowUpRight, Navigation } from "lucide-react";
import { POPULAR_ROUTE_SHORTCUTS } from "@/config/site";
import { useBookingPrefill } from "./BookingContext";

export function PopularRoutesSection() {
  const { triggerBookingPrefill } = useBookingPrefill();
  const pathname = usePathname();
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();

  const handleSelectRoute = (
    route: (typeof POPULAR_ROUTE_SHORTCUTS)[number]
  ) => {
    triggerBookingPrefill({
      tripType: route.tripType,
      from: route.from,
      to: route.to,
      passengers: route.passengers,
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
      aria-labelledby="popular-routes-heading"
      className="py-14 bg-surface border-t border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-1.5">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-amber-600">
              Quick Route Shortcuts
            </span>
            <h2
              id="popular-routes-heading"
              className="font-sans text-2xl sm:text-3xl font-extrabold text-navy"
            >
              Common Trip Formats
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-muted">
            Click a route format to pre-fill the enquiry card — final fare confirmed on enquiry.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {POPULAR_ROUTE_SHORTCUTS.map((route) => (
            <button
              key={route.id}
              type="button"
              onClick={() => handleSelectRoute(route)}
              className="group text-left rounded-2xl bg-white border border-slate-200/90 p-5 hover:border-gold hover:shadow-md transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-navy"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-navy/5 text-navy">
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-slate-400 group-hover:text-navy transition-colors"
                  aria-hidden="true"
                />
              </div>
              <h3 className="font-sans text-base font-bold text-navy">
                {route.label}
              </h3>
              <p className="text-xs text-slate-muted mt-1">
                {route.from} → {route.to}
              </p>
              <p className="text-[11px] font-semibold text-amber-700 mt-3">
                {route.note}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
