import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileQuickActions } from "@/components/MobileQuickActions";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dasaritravels.vercel.app"),
  title: {
    default: "Dasari Travels | Comfortable Chauffeur-Driven Rides & Tours",
    template: "%s | Dasari Travels",
  },
  description:
    "Every journey begins with Dasari Travels. Enquire for reliable local rides, outstation trips, airport transfers, family tours, pilgrimage travel, and car rentals across Hyderabad and Telangana.",
  openGraph: {
    title: "Dasari Travels | Your Ride, Anytime-Anywhere",
    description:
      "Book reliable rides or rent well-maintained chauffeur-driven cars for local, outstation, airport, family, and pilgrimage journeys.",
    url: "https://dasaritravels.vercel.app",
    siteName: "Dasari Travels",
    images: [
      {
        url: "/images/booking-gold-bg.jpg",
        width: 1200,
        height: 630,
        alt: "Dasari Travels luxury ride booking and car rentals",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dasari Travels | Your Ride, Anytime-Anywhere",
    description:
      "Comfortable chauffeur-driven rides & car rentals for local, outstation, airport, and family travel.",
    images: ["/images/booking-gold-bg.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white selection:bg-[#FACC15] selection:text-black">
        <Providers>
          <Navbar />
          <main className="flex-1 pb-20 md:pb-0">{children}</main>
          <Footer />
          <MobileQuickActions />
        </Providers>
      </body>
    </html>
  );
}
