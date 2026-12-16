"use client";

import Link from "next/link";
import { Phone, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export function MobileQuickActions() {
  const hasPhone = Boolean(SITE_CONFIG.contact.phoneHref);
  const hasWhatsapp = Boolean(SITE_CONFIG.contact.whatsappNumber);

  return (
    <div
      aria-label="Mobile quick contact actions"
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-navy/95 backdrop-blur-md border-t border-white/15 px-3 py-2.5 shadow-[0_-8px_24px_rgba(16,28,48,0.25)]"
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        {hasPhone ? (
          <a
            href={SITE_CONFIG.contact.phoneHref}
            className="flex items-center justify-center gap-2 rounded-xl bg-white/10 border border-white/15 px-3 py-2.5 text-sm font-semibold text-white active:scale-[0.99] transition"
          >
            <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
            Call Now
          </a>
        ) : (
          <Link
            href="/contact"
            className="flex items-center justify-center gap-2 rounded-xl bg-white/10 border border-white/15 px-3 py-2.5 text-sm font-semibold text-white active:scale-[0.99] transition"
          >
            <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
            Call Now
          </Link>
        )}

        {hasWhatsapp ? (
          <a
            href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-gold px-3 py-2.5 text-sm font-bold text-navy active:scale-[0.99] transition"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </a>
        ) : (
          <Link
            href="/#book-ride"
            className="flex items-center justify-center gap-2 rounded-xl bg-gold px-3 py-2.5 text-sm font-bold text-navy active:scale-[0.99] transition"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp Enquiry
          </Link>
        )}
      </div>
    </div>
  );
}
