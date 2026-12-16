import type { Metadata } from "next";
import { ServicesSection } from "@/components/ServicesSection";
import { PopularRoutesSection } from "@/components/PopularRoutesSection";
import { ContactCtaSection } from "@/components/ContactCtaSection";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Local trips, outstation trips, airport transfers, family tours, pilgrimage trips, and corporate travel with Dasari Travels.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-navy text-white py-12 sm:py-16 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-gold">
            Travel Services
          </span>
          <h1 className="font-sans text-3xl sm:text-5xl font-extrabold tracking-tight">
            Rides Designed Around Your Itinerary
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            Whether it is an early-morning airport pickup, a family weekend
            getaway, or a group pilgrimage circuit, enquire below and we will
            confirm vehicle availability and final fare directly.
          </p>
        </div>
      </section>

      <ServicesSection />
      <PopularRoutesSection />
      <ContactCtaSection />
    </>
  );
}
