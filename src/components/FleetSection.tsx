"use client";

import { useState } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  Briefcase,
  Eye,
  Snowflake,
  Users,
  ArrowRight,
  Info,
} from "lucide-react";
import {
  FLEET_CATEGORIES,
  FLEET_VEHICLES,
  type VehicleCategory,
  type VehicleItem,
} from "@/config/site";
import { useBookingPrefill } from "./BookingContext";
import { Vehicle360Modal } from "./Vehicle360Modal";

export function FleetSection({ showAllTitle = false }: { showAllTitle?: boolean }) {
  const [activeCategory, setActiveCategory] = useState<VehicleCategory>("All");
  const [selectedModalVehicle, setSelectedModalVehicle] =
    useState<VehicleItem | null>(null);

  const prefersReducedMotion = useReducedMotion();
  const { triggerBookingPrefill } = useBookingPrefill();
  const pathname = usePathname();
  const router = useRouter();

  const filteredVehicles =
    activeCategory === "All"
      ? FLEET_VEHICLES
      : FLEET_VEHICLES.filter((v) => v.category === activeCategory);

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
      className="py-16 sm:py-20 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-2.5 max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-amber-600">
              {showAllTitle ? "Vehicle Categories" : "Explore Our Fleet"}
            </span>
            <h2
              id="fleet-heading"
              className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-navy"
            >
              Choose the Right Ride for Every Occasion
            </h2>
            <p className="text-sm sm:text-base text-slate-muted">
              Consistent three-quarter studio views across our proposed vehicle
              categories. Hover or tap any vehicle for 360° details and specs.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter vehicles by category"
            className="flex flex-wrap gap-2"
          >
            {FLEET_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-navy ${
                    active
                      ? "bg-navy text-white shadow-sm"
                      : "bg-surface text-slate-600 border border-slate-200 hover:border-navy/30 hover:text-navy"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Fleet Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVehicles.map((vehicle) => (
            <motion.article
              key={vehicle.id}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="group rounded-2xl border border-slate-200/90 bg-white shadow-sm hover:shadow-[0_18px_40px_rgba(16,28,48,0.1)] focus-within:ring-2 focus-within:ring-gold transition-shadow flex flex-col justify-between overflow-hidden"
            >
              <div>
                {/* Studio Car Preview Stage — lifts & rotates slightly on hover/focus */}
                <button
                  type="button"
                  onClick={() => setSelectedModalVehicle(vehicle)}
                  aria-label={`Inspect ${vehicle.name} in 360 degree viewer`}
                  className="relative w-full h-52 bg-white border-b border-slate-100 p-4 overflow-hidden text-left focus:outline-none"
                >
                  <div className="flex items-center justify-between text-[11px] font-semibold">
                    <span className="rounded-full bg-navy/5 px-2.5 py-1 text-navy">
                      {vehicle.category}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-amber-800 border border-amber-200/70">
                      <Eye className="h-3 w-3" aria-hidden="true" />
                      360° Details
                    </span>
                  </div>

                  <div
                    className={`relative h-36 w-full mt-1 transition-transform duration-300 ease-out ${
                      prefersReducedMotion
                        ? ""
                        : "group-hover:scale-[1.03] group-hover:-rotate-1 group-focus-within:scale-[1.03] group-focus-within:-rotate-1"
                    }`}
                  >
                    <Image
                      src={vehicle.image}
                      alt={`${vehicle.name} three-quarter view`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-contain"
                    />
                  </div>
                </button>

                {/* Card Details */}
                <div className="p-5 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
                        {vehicle.typicalUse}
                      </p>
                      <h3 className="font-sans text-lg font-bold text-navy mt-0.5">
                        {vehicle.name}
                      </h3>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-1 text-xs text-slate-600">
                    <div className="rounded-xl bg-surface px-2.5 py-2 flex flex-col gap-1">
                      <Users className="h-3.5 w-3.5 text-navy" aria-hidden="true" />
                      <span className="font-semibold text-navy leading-tight">
                        {vehicle.passengers}
                      </span>
                    </div>
                    <div className="rounded-xl bg-surface px-2.5 py-2 flex flex-col gap-1">
                      <Briefcase className="h-3.5 w-3.5 text-navy" aria-hidden="true" />
                      <span className="font-semibold text-navy leading-tight">
                        {vehicle.luggage}
                      </span>
                    </div>
                    <div className="rounded-xl bg-surface px-2.5 py-2 flex flex-col gap-1">
                      <Snowflake className="h-3.5 w-3.5 text-navy" aria-hidden="true" />
                      <span className="font-semibold text-navy leading-tight">
                        {vehicle.ac}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                <div>
                  <span className="block text-[11px] text-slate-400">
                    Indicative Tariff
                  </span>
                  <span className="text-xs font-bold text-navy">
                    {vehicle.tariffNote}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleBookVehicle(vehicle)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gold px-4 py-2.5 text-xs sm:text-sm font-bold text-navy hover:bg-gold-hover transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-navy"
                >
                  Book This Car
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Honest Inventory Notice */}
        <div className="mt-8 flex items-start gap-2.5 rounded-xl bg-surface border border-slate-200/80 px-4 py-3 text-xs text-slate-600">
          <Info className="h-4 w-4 text-navy shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            Vehicle categories above reflect proposed service classes. Exact
            vehicle model, availability, and final fare are confirmed by{" "}
            <strong>Dasari Travels</strong> upon enquiry.
          </p>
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
