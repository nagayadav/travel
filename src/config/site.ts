export type VehicleCategory =
  | "All"
  | "Hatchback"
  | "Sedan"
  | "MPV / SUV"
  | "Premium MPV"
  | "Tempo Traveller";

export interface VehicleItem {
  id: string;
  category: Exclude<VehicleCategory, "All">;
  name: string;
  typicalUse: string;
  visualLabel: string;
  passengers: string;
  minPassengers: number;
  maxPassengers: number;
  luggage: string;
  ac: string;
  tariffNote: string;
  image: string;
  highlights: string[];
  description: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  tripType: "One Way" | "Round Trip" | "Local" | "Airport";
  iconName:
    | "MapPin"
    | "Compass"
    | "Plane"
    | "Users"
    | "Landmark"
    | "Briefcase";
}

export const SITE_CONFIG = {
  brandName: "Dasari Travels",
  tagline: "Every Journey Begins with Dasari Travels.",
  subTagline:
    "Comfortable rides for your everyday journeys and memorable trips.",
  // Owner-supplied details — leave null/empty until owner confirms before launch
  contact: {
    phoneDisplay: "To be updated by owner",
    phoneHref: "", // e.g. "tel:+919876543210"
    whatsappDisplay: "To be configured by owner",
    whatsappNumber: "", // e.g. "919876543210" (digits only with country code)
    emailDisplay: "To be updated by owner",
    emailHref: "", // e.g. "mailto:bookings@dasaritravels.com"
    address: "Office address to be updated by owner before launch.",
    workingHours: "Working hours to be confirmed by owner.",
    mapStatus: "Map embed will be enabled once the verified office address is supplied.",
  },
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Our Fleet", href: "/fleet" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const FLEET_VEHICLES: VehicleItem[] = [
  {
    id: "hatchback",
    category: "Hatchback",
    name: "Hatchback (Proposed Category)",
    typicalUse: "Budget / city rides",
    visualLabel: "Compact 3D car",
    passengers: "Up to 4 Passengers",
    minPassengers: 1,
    maxPassengers: 4,
    luggage: "2 Cabin Bags",
    ac: "Full AC",
    tariffNote: "Tariff confirmed on enquiry",
    image: "/images/cars/hatchback.jpg",
    highlights: [
      "Nimble for city traffic & errands",
      "Clean, air-conditioned cabin",
      "Chauffeur-driven point-to-point rides",
    ],
    description:
      "Proposed compact category ideal for solo commuters, couples, and short city trips with light luggage.",
  },
  {
    id: "sedan",
    category: "Sedan",
    name: "Executive Sedan (Proposed Category)",
    typicalUse: "Business / airport",
    visualLabel: "Elegant sedan",
    passengers: "Up to 4 Passengers",
    minPassengers: 1,
    maxPassengers: 4,
    luggage: "3 Suitcases",
    ac: "Climate Control AC",
    tariffNote: "Tariff confirmed on enquiry",
    image: "/images/cars/sedan.jpg",
    highlights: [
      "Generous boot space for airport bags",
      "Quiet highway and executive comfort",
      "Dedicated legroom for rear passengers",
    ],
    description:
      "Proposed sedan category tailored for airport transfers, corporate travel, and smooth intercity rides.",
  },
  {
    id: "mpv-suv",
    category: "MPV / SUV",
    name: "MPV / SUV (Proposed Category)",
    typicalUse: "Family / outstation",
    visualLabel: "Spacious vehicle",
    passengers: "6–7 Passengers",
    minPassengers: 1,
    maxPassengers: 7,
    luggage: "4 Suitcases",
    ac: "Rear Vent AC",
    tariffNote: "Tariff confirmed on enquiry",
    image: "/images/cars/mpv-suv.jpg",
    highlights: [
      "Elevated seating & highway stability",
      "Flexible luggage space for family trips",
      "Comfortable multi-day outstation rides",
    ],
    description:
      "Proposed spacious family vehicle built for weekend getaways, family tours, and outstation journeys.",
  },
  {
    id: "premium-mpv",
    category: "Premium MPV",
    name: "Premium MPV (Proposed Category)",
    typicalUse: "Comfort / long trips",
    visualLabel: "Premium studio render",
    passengers: "6–7 Passengers",
    minPassengers: 1,
    maxPassengers: 7,
    luggage: "5 Suitcases",
    ac: "Multi-Zone AC",
    tariffNote: "Tariff confirmed on enquiry",
    image: "/images/cars/premium-mpv.jpg",
    highlights: [
      "Plush captain seats for long-distance ease",
      "Executive-grade cabin refinement",
      "Ideal for VIP & extended family tours",
    ],
    description:
      "Proposed flagship MPV designed for long-distance comfort, executive hospitality, and unhurried family travel.",
  },
  {
    id: "tempo-traveller",
    category: "Tempo Traveller",
    name: "Tempo Traveller (Proposed Category)",
    typicalUse: "Group tours",
    visualLabel: "Passenger van",
    passengers: "12–17 Passengers",
    minPassengers: 5,
    maxPassengers: 17,
    luggage: "Dedicated Group Carrier",
    ac: "Roof-Mounted Dual AC",
    tariffNote: "Tariff confirmed on enquiry",
    image: "/images/cars/tempo-traveller.jpg",
    highlights: [
      "High-roof aisle for easy boarding",
      "Individual push-back seats for groups",
      "Built for pilgrimage & group excursions",
    ],
    description:
      "Proposed group passenger van suited for pilgrimage circuits, corporate outings, weddings, and large family tours.",
  },
];

export const FLEET_CATEGORIES: VehicleCategory[] = [
  "All",
  "Hatchback",
  "Sedan",
  "MPV / SUV",
  "Premium MPV",
  "Tempo Traveller",
];

export const SERVICES: ServiceItem[] = [
  {
    id: "local-trips",
    title: "Local Trips",
    summary:
      "Point-to-point city pickups, errands, and flexible local travel with courteous drivers.",
    tripType: "Local",
    iconName: "MapPin",
  },
  {
    id: "outstation-trips",
    title: "Outstation Trips",
    summary:
      "One-way and round-trip intercity rides planned around your schedule and rest stops.",
    tripType: "Round Trip",
    iconName: "Compass",
  },
  {
    id: "airport-transfers",
    title: "Airport Transfers",
    summary:
      "Punctual terminal pickups and drop-offs with adequate luggage room for stress-free flights.",
    tripType: "Airport",
    iconName: "Plane",
  },
  {
    id: "family-tours",
    title: "Family Tours",
    summary:
      "Spacious MPVs and SUVs tailored for multi-generation holiday comfort and safe highway cruising.",
    tripType: "Round Trip",
    iconName: "Users",
  },
  {
    id: "pilgrimage-trips",
    title: "Pilgrimage Trips",
    summary:
      "Thoughtfully paced temple circuits and group itineraries in clean, well-maintained vehicles.",
    tripType: "Round Trip",
    iconName: "Landmark",
  },
  {
    id: "corporate-travel",
    title: "Corporate Travel",
    summary:
      "Executive sedans and premium MPVs for client hospitality, meetings, and team offsites.",
    tripType: "One Way",
    iconName: "Briefcase",
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "Clean, Inspected Vehicles",
    detail:
      "Every ride enquiry is matched to a well-maintained, air-conditioned vehicle prepared for your route.",
  },
  {
    title: "Transparent Enquiry First",
    detail:
      "No surprise estimates or false confirmations — our team confirms availability and final fare directly.",
  },
  {
    title: "Experienced Chauffeurs",
    detail:
      "Courteous drivers familiar with city routes, airport terminals, and long highway stretches.",
  },
  {
    title: "Built Around Your Trip",
    detail:
      "From quick airport drops to multi-day pilgrimage and family tours, itineraries stay flexible to you.",
  },
];

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Choose Route",
    description:
      "Enter your trip type, pickup, destination, travel date, and passenger count in the enquiry card.",
  },
  {
    step: "02",
    title: "Select Vehicle",
    description:
      "Compare matching vehicle categories for your group size and luggage needs with zero guesswork.",
  },
  {
    step: "03",
    title: "Request Booking",
    description:
      "Submit your contact details to receive an enquiry reference while our team confirms availability and final fare.",
  },
];

export const POPULAR_ROUTE_SHORTCUTS = [
  {
    id: "airport-shuttle",
    label: "Airport Transfer",
    tripType: "Airport" as const,
    from: "City Centre",
    to: "International Airport",
    passengers: "3",
    note: "Ideal for Sedan or MPV",
  },
  {
    id: "weekend-outstation",
    label: "Weekend Outstation",
    tripType: "Round Trip" as const,
    from: "Home / City Pickup",
    to: "Hill Station / Weekend Destination",
    passengers: "5",
    note: "Ideal for MPV / SUV",
  },
  {
    id: "pilgrimage-circuit",
    label: "Pilgrimage Group Tour",
    tripType: "Round Trip" as const,
    from: "City Pickup",
    to: "Temple Circuit",
    passengers: "12",
    note: "Ideal for Tempo Traveller",
  },
  {
    id: "business-day",
    label: "Local City Ride",
    tripType: "Local" as const,
    from: "Office / Hotel",
    to: "Local City Itinerary",
    passengers: "2",
    note: "Ideal for Hatchback or Sedan",
  },
];

export const REVIEW_PLACEHOLDERS = [
  {
    id: "rev-1",
    tag: "Airport Transfer • Pending Verified Review",
    message:
      "Verified customer feedback will appear here once owner-confirmed ride reviews are published.",
    author: "Awaiting Verified Passenger Review",
  },
  {
    id: "rev-2",
    tag: "Family Outstation • Pending Verified Review",
    message:
      "Genuine passenger testimonials from completed Dasari Travels trips will be added prior to launch.",
    author: "Awaiting Verified Passenger Review",
  },
  {
    id: "rev-3",
    tag: "Pilgrimage & Group Tour • Pending Verified Review",
    message:
      "Only real, owner-verified customer reviews are published here — never synthetic or unverified ratings.",
    author: "Awaiting Verified Passenger Review",
  },
];
