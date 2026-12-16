import type { Metadata } from "next";
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Info,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Dasari Travels for ride availability, custom tour quotes, and booking enquiries.",
};

export default function ContactPage() {
  const hasPhone = Boolean(SITE_CONFIG.contact.phoneHref);
  const hasWhatsapp = Boolean(SITE_CONFIG.contact.whatsappNumber);

  return (
    <>
      <section className="bg-navy text-white py-12 sm:py-16 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-gold">
            Get in Touch
          </span>
          <h1 className="font-sans text-3xl sm:text-5xl font-extrabold tracking-tight">
            Contact Dasari Travels
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            Have a question about routes, group vehicles, or multi-day tours?
            Reach out via the enquiry form or direct owner contact channels.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Contact Info & Map Placeholder */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-sm space-y-6">
                <div>
                  <h2 className="font-sans text-xl font-extrabold text-navy">
                    Contact Information
                  </h2>
                  <p className="text-xs text-slate-muted mt-1">
                    Owner-supplied contact details appear here once finalized
                    before launch.
                  </p>
                </div>

                <ul className="space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy/5 text-navy">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Business Phone
                      </p>
                      <p className="font-semibold text-navy">
                        {SITE_CONFIG.contact.phoneDisplay}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy/5 text-navy">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        WhatsApp
                      </p>
                      <p className="font-semibold text-navy">
                        {SITE_CONFIG.contact.whatsappDisplay}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy/5 text-navy">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Email
                      </p>
                      <p className="font-semibold text-navy">
                        {SITE_CONFIG.contact.emailDisplay}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy/5 text-navy">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Office Address
                      </p>
                      <p className="font-semibold text-navy">
                        {SITE_CONFIG.contact.address}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy/5 text-navy">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Working Hours
                      </p>
                      <p className="font-semibold text-navy">
                        {SITE_CONFIG.contact.workingHours}
                      </p>
                    </div>
                  </li>
                </ul>

                {/* Quick Call & WhatsApp Buttons */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  {hasPhone ? (
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-bold text-white hover:bg-navy-light transition-colors"
                    >
                      <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                      Call Now
                    </a>
                  ) : (
                    <span className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-100 border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-500">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      Call (Pending)
                    </span>
                  )}

                  {hasWhatsapp ? (
                    <a
                      href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-4 py-2.5 text-sm font-bold text-navy hover:bg-gold-hover transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      WhatsApp
                    </a>
                  ) : (
                    <span className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-50 border border-amber-200 px-4 py-2.5 text-xs font-semibold text-amber-800">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      WhatsApp (Pending)
                    </span>
                  )}
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center space-y-2">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-navy/5 text-navy">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-sans text-sm font-bold text-navy">
                  Office Location Map Placeholder
                </h3>
                <p className="text-xs text-slate-muted leading-relaxed">
                  {SITE_CONFIG.contact.mapStatus}
                </p>
                <div className="inline-flex items-center gap-1.5 rounded-lg bg-surface px-3 py-1 text-[11px] text-slate-500">
                  <Info className="h-3.5 w-3.5" aria-hidden="true" />
                  Configure in src/config/site.ts before launch
                </div>
              </div>
            </div>

            {/* Right Column: Enquiry Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
