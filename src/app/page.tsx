import { HeroSection } from "@/components/HeroSection";
import { BookingEnquiryCard } from "@/components/BookingEnquiryCard";
import { FleetSection } from "@/components/FleetSection";
import { ServicesSection } from "@/components/ServicesSection";
import { HowItWorksAndWhySection } from "@/components/HowItWorksAndWhySection";
import { PopularRoutesSection } from "@/components/PopularRoutesSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { ContactCtaSection } from "@/components/ContactCtaSection";

export default function HomePage() {
  return (
    <>
      <link
        rel="preload"
        href="/models/CarConcept.glb"
        as="fetch"
        crossOrigin="anonymous"
      />
      <HeroSection />
      <BookingEnquiryCard />
      <FleetSection />
      <ServicesSection />
      <HowItWorksAndWhySection />
      <PopularRoutesSection />
      <ReviewsSection />
      <ContactCtaSection />
    </>
  );
}
