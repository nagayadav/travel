import Link from "next/link";
import { ArrowRight, PhoneCall } from "lucide-react";

export function ContactCtaSection() {
  return (
    <section className="py-14 sm:py-16 bg-surface border-t border-slate-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-gradient-to-br from-navy via-navy to-navy-light text-white p-8 sm:p-12 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-gold">
              Plan Your Next Trip
            </span>
            <h2 className="font-sans text-2xl sm:text-3xl font-extrabold tracking-tight">
              Need a Custom Route or Group Travel Quote?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Share your pickup details or itinerary with Dasari Travels and
              our team will respond with vehicle availability and a clear final
              fare.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
            <Link
              href="/#book-ride"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gold px-6 py-3.5 text-sm font-bold text-navy hover:bg-gold-hover transition-colors"
            >
              Book a Ride
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              <PhoneCall className="h-4 w-4 text-gold" aria-hidden="true" />
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
