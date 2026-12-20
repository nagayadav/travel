"use client";

import { Phone } from "lucide-react";

const PHONE_HREF = "tel:+916305728398";
const WHATSAPP_HREF =
  "https://wa.me/916305728398?text=Hello%20Dasari%20Travels%2C%20I%20would%20like%20to%20enquire%20about%20a%20ride.";

export function MobileQuickActions() {
  return (
    <div
      aria-label="Mobile quick contact actions"
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#060709]/95 backdrop-blur-md border-t border-[#FACC15]/25 px-3 py-2.5 shadow-[0_-10px_28px_rgba(0,0,0,0.85)]"
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href={PHONE_HREF}
          className="flex items-center justify-center gap-2 rounded-full border border-[#FACC15]/70 bg-[#0D0E12] px-3 py-2.5 text-sm font-bold text-white shadow-[0_0_14px_rgba(250,204,21,0.12)] active:scale-[0.98] transition"
        >
          <Phone className="h-4 w-4 fill-[#FACC15] text-[#FACC15]" aria-hidden="true" />
          <span>Call Now</span>
        </a>

        <a
          href={WHATSAPP_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#FDE047] via-[#FACC15] to-[#EAB308] px-3 py-2.5 text-sm font-extrabold text-black shadow-[0_4px_18px_rgba(250,204,21,0.35)] active:scale-[0.98] transition"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-black text-[#FACC15]"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
              <path d="M12 2a10 10 0 0 0-8.54 15.2L2 22l4.94-1.39A10 10 0 1 0 12 2Zm5.28 14.12c-.22.62-1.27 1.18-1.76 1.25-.45.06-1.02.09-1.65-.11-.38-.12-.87-.28-1.5-.55-2.64-1.14-4.36-3.8-4.49-3.98-.13-.18-1.07-1.42-1.07-2.71s.68-1.92.92-2.18c.24-.26.52-.33.7-.33h.5c.16 0 .38-.06.59.45.22.53.75 1.83.82 1.96.07.13.11.29.02.46-.09.18-.13.29-.26.44-.13.15-.28.34-.4.46-.13.13-.27.27-.12.53.15.26.68 1.12 1.46 1.81 1 .89 1.84 1.17 2.11 1.3.26.13.42.11.57-.07.15-.18.66-.77.83-1.03.18-.26.35-.22.59-.13.24.09 1.53.72 1.79.85.26.13.44.2.5.31.07.11.07.64-.15 1.26Z" />
            </svg>
          </span>
          <span className="whitespace-nowrap">WhatsApp Enquiry</span>
        </a>
      </div>
    </div>
  );
}
