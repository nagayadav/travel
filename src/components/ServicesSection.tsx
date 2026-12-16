"use client";

import { usePathname, useRouter } from "next/navigation";
import { useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Compass,
  Landmark,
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
  Landmark,
  Briefcase,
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
      className="py-16 sm:py-20 bg-surface border-y border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 space-y-2.5">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-amber-600">
            Our Services
          </span>
          <h2
            id="services-heading"
            className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-navy"
          >
            Tailored Travel for Everyday &amp; Special Journeys
          </h2>
          <p className="text-sm sm:text-base text-slate-muted">
            Select a travel service to pre-fill your ride enquiry and receive
            owner-confirmed availability and pricing.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <div
                key={service.id}
                id={service.id}
                className="rounded-2xl bg-white border border-slate-200/80 p-6 shadow-sm hover:shadow-md hover:border-navy/25 transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-sans text-lg font-bold text-navy">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-muted leading-relaxed">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => handleEnquireService(service)}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-navy hover:text-amber-700 transition-colors"
                  >
                    Enquire for {service.title}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
