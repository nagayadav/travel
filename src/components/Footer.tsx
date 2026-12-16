import Link from "next/link";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { NAV_LINKS, SERVICES, SITE_CONFIG } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-navy text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold/15 border border-gold/40">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="text-gold"
                >
                  <path
                    d="M3 16.5C6.5 11.5 11.5 8.5 21 7.5"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M4 19.5H19"
                    stroke="#FFFFFF"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeOpacity="0.85"
                  />
                  <circle cx="19" cy="7.5" r="2.2" fill="currentColor" />
                </svg>
              </div>
              <span className="font-sans text-lg font-extrabold tracking-tight text-white">
                {SITE_CONFIG.brandName}
              </span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {SITE_CONFIG.subTagline} Submit a ride enquiry and our team will
              confirm vehicle availability and final fare directly.
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg bg-white/5 border border-white/10 px-3 py-1.5 text-xs text-gold">
              <span>Enquiry-first booking</span>
              <span className="text-white/30">•</span>
              <span className="text-slate-300">No unverified auto-fares</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gold">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#book-ride"
                  className="text-gold hover:text-gold-hover font-semibold transition-colors"
                >
                  Book a Ride
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gold">
              Travel Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gold">
              Owner Contact Details
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.phoneDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.whatsappDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.emailDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.workingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © 2026 {SITE_CONFIG.brandName}. Proposed frontend experience — owner
            verification required before live dispatch.
          </p>
          <p className="text-slate-400">
            All rides subject to owner confirmation of availability and final fare.
          </p>
        </div>
      </div>
    </footer>
  );
}
