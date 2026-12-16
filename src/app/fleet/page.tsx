import type { Metadata } from "next";
import { FleetSection } from "@/components/FleetSection";
import { HowItWorksAndWhySection } from "@/components/HowItWorksAndWhySection";
import { ContactCtaSection } from "@/components/ContactCtaSection";

export const metadata: Metadata = {
  title: "Our Fleet",
  description:
    "Explore proposed vehicle categories from Dasari Travels: Hatchback, Sedan, MPV / SUV, Premium MPV, and Tempo Traveller.",
};

export default function FleetPage() {
  return (
    <>
      <section className="bg-navy text-white py-12 sm:py-16 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-gold">
            Dasari Travels Fleet
          </span>
          <h1 className="font-sans text-3xl sm:text-5xl font-extrabold tracking-tight">
            Our Vehicle Categories
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            Browse proposed categories across city hatchbacks, executive
            sedans, spacious family MPVs, and group Tempo Travellers. Click any
            vehicle for an interactive 360° studio view.
          </p>
        </div>
      </section>

      <FleetSection showAllTitle />
      <HowItWorksAndWhySection />
      <ContactCtaSection />
    </>
  );
}
