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
  rateValue?: string;
  rateUnit?: string;
  rentValue?: string;
  rentUnit?: string;
  badgeText?: string;
  image: string;
  highlights: string[];
  description: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  tripType: "One Way" | "Round Trip" | "Local" | "Airport";
  image: string;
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
  contact: {
    phoneDisplay: "+91 63057 28398",
    phoneHref: "tel:+916305728398",
    whatsappDisplay: "+91 63057 28398",
    whatsappNumber: "916305728398",
    emailDisplay: "info@dasaritravels.com",
    emailHref: "mailto:info@dasaritravels.com",
    address: "Hyderabad, Telangana, India",
    workingHours: "24/7 Available",
    mapStatus: "Hyderabad, Telangana service coverage across local, outstation & airport routes.",
  },
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Our Fleet", href: "#fleet" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const FLEET_VEHICLES: VehicleItem[] = [
  {
    id: "ertiga",
    category: "MPV / SUV",
    name: "Maruti Ertiga",
    typicalUse: "Family / Outstation",
    visualLabel: "Glossy white MPV",
    passengers: "7 Seater",
    minPassengers: 1,
    maxPassengers: 7,
    luggage: "4-5 Bags",
    ac: "AC",
    tariffNote: "From ₹14 /km",
    rateValue: "₹14",
    rateUnit: "/km",
    rentValue: "₹2,999",
    rentUnit: "/day",
    badgeText: "Limited Prices",
    image: "/images/cars/ertiga.jpg",
    highlights: [
      "Comfortable 7-seater cabin for family travel",
      "Ample boot capacity for 4-5 travel bags",
      "Dual air conditioning for highway comfort",
    ],
    description:
      "Versatile 7-seater MPV ideal for family outstation tours, airport group pickups, and relaxed intercity travel.",
  },
  {
    id: "bolero-neo",
    category: "MPV / SUV",
    name: "Mahindra Bolero Neo",
    typicalUse: "All-Terrain / Family",
    visualLabel: "Glossy white SUV",
    passengers: "7 Seater",
    minPassengers: 1,
    maxPassengers: 7,
    luggage: "4-5 Bags",
    ac: "AC",
    tariffNote: "From ₹15 /km",
    rateValue: "₹15",
    rateUnit: "/km",
    rentValue: "₹3,199",
    rentUnit: "/day",
    badgeText: "Limited Prices",
    image: "/images/cars/bolero-neo.jpg",
    highlights: [
      "Rugged SUV stance for highway & rural routes",
      "Spacious 7-seater layout with 4-5 bag space",
      "Powerful AC cabin for long outstation journeys",
    ],
    description:
      "Dependable 7-seater SUV built for confident highway cruising, temple circuits, and multi-day outstation trips.",
  },
  {
    id: "innova-crysta",
    category: "Premium MPV",
    name: "Toyota Innova Crysta",
    typicalUse: "Executive / Long Trips",
    visualLabel: "Premium studio MPV",
    passengers: "7 Seater",
    minPassengers: 1,
    maxPassengers: 7,
    luggage: "5-6 Bags",
    ac: "AC",
    tariffNote: "From ₹18 /km",
    rateValue: "₹18",
    rateUnit: "/km",
    rentValue: "₹3,999",
    rentUnit: "/day",
    badgeText: "Limited Prices",
    image: "/images/cars/innova-crysta.jpg",
    highlights: [
      "Plush captain-seat comfort for long journeys",
      "Generous 5-6 bag capacity for family tours",
      "Executive-grade refinement & climate-controlled AC",
    ],
    description:
      "Flagship 7-seater touring MPV crafted for VIP transfers, long-distance highway ease, and premium family rides.",
  },
  {
    id: "swift-desire",
    category: "Sedan",
    name: "Swift Dzire",
    typicalUse: "City / Airport / Sedan",
    visualLabel: "Glossy white sedan",
    passengers: "5 Seater",
    minPassengers: 1,
    maxPassengers: 5,
    luggage: "2-3 Bags",
    ac: "AC",
    tariffNote: "From ₹11 /km",
    rateValue: "₹11",
    rateUnit: "/km",
    rentValue: "₹1,999",
    rentUnit: "/day",
    badgeText: "Limited Prices",
    image: "/images/cars/swift-desire.jpg",
    highlights: [
      "Economical & smooth for city and airport drops",
      "Comfortable 5-seater cabin with 2-3 bag boot",
      "Crisp air-conditioned ride for everyday travel",
    ],
    description:
      "Efficient 5-seater compact sedan suited for daily city commutes, airport transfers, and budget intercity rides.",
  },
];

export const FLEET_CATEGORIES: VehicleCategory[] = [
  "All",
  "Sedan",
  "MPV / SUV",
  "Premium MPV",
];

export const SERVICES: ServiceItem[] = [
  {
    id: "local-trips",
    title: "Local Trips",
    summary:
      "Point-to-point city pickups, errands, and flexible local travel with courteous drivers.",
    tripType: "Local",
    image: "/images/services/local-trips.jpg",
    iconName: "MapPin",
  },
  {
    id: "outstation-trips",
    title: "Outstation Trips",
    summary:
      "One-way and round-trip intercity rides planned around your schedule and rest stops.",
    tripType: "Round Trip",
    image: "/images/services/outstation-trips.jpg",
    iconName: "Compass",
  },
  {
    id: "airport-transfers",
    title: "Airport Transfers",
    summary:
      "Punctual terminal pickups and drop-offs with adequate luggage room for stress-free flights.",
    tripType: "Airport",
    image: "/images/services/airport-transfers.jpg",
    iconName: "Plane",
  },
  {
    id: "family-tours",
    title: "Family Tours",
    summary:
      "Spacious, safe and comfortable travel for your family vacations and getaways.",
    tripType: "Round Trip",
    image: "/images/services/family-tours.jpg",
    iconName: "Users",
  },
  {
    id: "pilgrimage-trips",
    title: "Pilgrimage Trips",
    summary:
      "Peaceful and hassle-free trips to divine destinations with reliable travel support.",
    tripType: "Round Trip",
    image: "/images/services/pilgrimage-trips.jpg",
    iconName: "Landmark",
  },
  {
    id: "corporate-travel",
    title: "Corporate Travel",
    summary:
      "Reliable and professional travel for office teams, client visits and business events.",
    tripType: "One Way",
    image: "/images/services/corporate-travel.jpg",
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
