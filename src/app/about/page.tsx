import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { HowItWorksAndWhySection } from "@/components/HowItWorksAndWhySection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { ContactCtaSection } from "@/components/ContactCtaSection";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Dasari Travels — our commitment to comfortable rides, honest enquiry-first booking, and reliable chauffeur-driven travel.",
};

const STANDARDS = [
  "Clear enquiry-first workflow — we never display false confirmed bookings or unverified tariffs.",
  "Clean, air-conditioned vehicles matched to your passenger count and luggage needs.",
  "Responsive route planning for local trips, airport transfers, outstation holidays, and group tours.",
  "Direct owner confirmation of vehicle availability, pickup timing, and final fare.",
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy text-white py-12 sm:py-16 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-gold">
            About Us
          </span>
          <h1 className="font-sans text-3xl sm:text-5xl font-extrabold tracking-tight">
            Every Journey Begins with Dasari Travels
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            Comfortable rides for your everyday journeys and memorable trips —
            built on straightforward communication and personal service.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-surface border-b border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-navy">
              Our Booking Philosophy
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Travel plans deserve clarity. Instead of quoting automated or
              unverified estimates, Dasari Travels verifies your exact route,
              trip schedule, and vehicle preference personally before confirming
              your booking and final fare.
            </p>
            <div className="pt-2">
              <Link
                href="/#book-ride"
                className="inline-flex items-center gap-2 rounded-xl bg-gold px-6 py-3 text-sm font-bold text-navy hover:bg-gold-hover transition-colors"
              >
                Start a Ride Enquiry
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-sm space-y-4">
            <h3 className="font-sans text-lg font-bold text-navy">
              Service Commitments
            </h3>
            <ul className="space-y-3">
              {STANDARDS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-slate-700"
                >
                  <CheckCircle2
                    className="h-5 w-5 text-amber-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <HowItWorksAndWhySection />
      <ReviewsSection />
      <ContactCtaSection />
    </>
  );
}
