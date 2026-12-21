"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  Calendar,
  Car,
  CheckCircle2,
  ClipboardCopy,
  Clock,
  Info,
  MapPin,
  MessageCircle,
  Sparkles,
  User,
  Users,
  Phone,
  ArrowLeft,
  Check,
} from "lucide-react";
import {
  FLEET_VEHICLES,
  SITE_CONFIG,
  type VehicleItem,
} from "@/config/site";
import {
  type BookingPrefill,
  type BookingServiceMode,
  type TripType,
  useBookingPrefill,
} from "./BookingContext";

const BOOKING_MODES: BookingServiceMode[] = ["Ride Booking", "Car Rent"];
const TRIP_TYPES: TripType[] = ["One Way", "Round Trip", "Local", "Airport"];

type FlowStep = "route" | "vehicles" | "contact" | "confirmed";

interface FormErrors {
  from?: string;
  to?: string;
  pickupDate?: string;
  pickupTime?: string;
  returnDate?: string;
  passengers?: string;
  customerName?: string;
  customerMobile?: string;
}

export function BookingEnquiryCard() {
  const { prefill, prefillVersion } = useBookingPrefill();
  return <BookingEnquiryForm key={prefillVersion} initialPrefill={prefill} />;
}

function BookingEnquiryForm({
  initialPrefill,
}: {
  initialPrefill: BookingPrefill | null;
}) {
  const [step, setStep] = useState<FlowStep>("route");
  const [bookingMode, setBookingMode] = useState<BookingServiceMode>(
    initialPrefill?.bookingMode ?? "Ride Booking"
  );
  const [tripType, setTripType] = useState<TripType>(
    initialPrefill?.tripType ?? "One Way"
  );
  const [from, setFrom] = useState(initialPrefill?.from ?? "");
  const [to, setTo] = useState(initialPrefill?.to ?? "");
  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("09:00");
  const [returnDate, setReturnDate] = useState("");
  const [passengers, setPassengers] = useState(
    initialPrefill?.passengers ?? "2"
  );

  const [selectedVehicleId, setSelectedVehicleId] = useState<string>(
    initialPrefill?.selectedVehicleId ?? ""
  );
  const [showAllVehicles, setShowAllVehicles] = useState(false);

  const [customerName, setCustomerName] = useState("");
  const [customerMobile, setCustomerMobile] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

  const [enquiryRef, setEnquiryRef] = useState("");
  const [copied, setCopied] = useState(false);

  const passengerCount = Math.max(1, Number(passengers) || 1);

  const matchingVehicles = useMemo(() => {
    const matched = FLEET_VEHICLES.filter(
      (v) => passengerCount <= v.maxPassengers
    );
    return matched.length > 0 ? matched : FLEET_VEHICLES;
  }, [passengerCount]);

  const visibleVehicles = showAllVehicles ? FLEET_VEHICLES : matchingVehicles;

  const selectedVehicle: VehicleItem | undefined = useMemo(
    () => FLEET_VEHICLES.find((v) => v.id === selectedVehicleId),
    [selectedVehicleId]
  );

  const validateRoute = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!from.trim()) {
      nextErrors.from = "Please enter a pickup location.";
    }
    if (!to.trim()) {
      nextErrors.to =
        tripType === "Local"
          ? "Please enter local area or itinerary."
          : "Please enter a destination.";
    }
    if (!pickupDate) {
      nextErrors.pickupDate = "Please choose a pickup date.";
    }
    if (!pickupTime) {
      nextErrors.pickupTime = "Please choose a pickup time.";
    }
    if (tripType === "Round Trip") {
      if (!returnDate) {
        nextErrors.returnDate = "Return date is required for round trips.";
      } else if (pickupDate && returnDate < pickupDate) {
        nextErrors.returnDate = "Return date cannot be earlier than pickup date.";
      }
    }
    if (passengerCount < 1 || passengerCount > 17) {
      nextErrors.passengers = "Select between 1 and 17 passengers.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleRouteFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateRoute()) return;
    window.open(routeWhatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleWhatsAppLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!validateRoute()) {
      e.preventDefault();
    }
  };

  const handleSelectVehicle = (vehicleId: string) => {
    setSelectedVehicleId(vehicleId);
    setErrors({});
    setStep("contact");
  };

  const handleSubmitEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (!customerName.trim() || customerName.trim().length < 2) {
      nextErrors.customerName = "Please enter your full name.";
    }
    const digitsOnly = customerMobile.replace(/\D/g, "");
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.customerMobile = "Enter a valid 10-digit mobile number.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setEnquiryRef(`DT-ENQ-${randomCode}`);
    setStep("confirmed");
  };

  const buildEnquirySummaryText = () => {
    const lines = [
      `Dasari Travels — Ride Enquiry (${enquiryRef || "Draft"})`,
      `Service Mode: ${bookingMode}`,
      `Trip Type: ${tripType}`,
      `From: ${from}`,
      `To: ${to}`,
      `Pickup: ${pickupDate} at ${pickupTime}`,
      ...(tripType === "Round Trip" && returnDate
        ? [`Return Date: ${returnDate}`]
        : []),
      ...(bookingMode === "Ride Booking"
        ? [`Passengers: ${passengers}`]
        : []),
      `Preferred Vehicle: ${selectedVehicle ? selectedVehicle.name : "Any matching vehicle"}`,
      `Name: ${customerName}`,
      `Mobile: ${customerMobile}`,
      ...(notes.trim() ? [`Notes: ${notes.trim()}`] : []),
      `Status: Enquiry submitted — awaiting owner confirmation of availability & final fare.`,
    ];
    return lines.join("\n");
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildEnquirySummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const handleReset = () => {
    setStep("route");
    setErrors({});
    setEnquiryRef("");
    setCopied(false);
  };

  const buildRouteWhatsAppText = () => {
    const lines = [
      "Hello Dasari Travels, I would like to book a ride:",
      `Service Mode: ${bookingMode}`,
      `Trip Type: ${tripType}`,
      `From: ${from.trim() || "Not specified"}`,
      `To: ${to.trim() || "Not specified"}`,
      `Pickup Date: ${pickupDate || "Not specified"}`,
      `Pickup Time: ${pickupTime || "Not specified"}`,
      ...(tripType === "Round Trip"
        ? [`Return Date: ${returnDate || "Not specified"}`]
        : []),
      ...(bookingMode === "Ride Booking"
        ? [`Passengers: ${passengers}`]
        : []),
      ...(selectedVehicle ? [`Preferred Vehicle: ${selectedVehicle.name}`] : []),
    ];
    return lines.join("\n");
  };

  const ownerWhatsappNumber =
    SITE_CONFIG.contact.whatsappNumber || "916305728398";

  const routeWhatsappUrl = `https://wa.me/${ownerWhatsappNumber}?text=${encodeURIComponent(
    buildRouteWhatsAppText()
  )}`;

  const whatsappUrl = SITE_CONFIG.contact.whatsappNumber
    ? `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
      buildEnquirySummaryText()
    )}`
    : "";

  return (
    <section
      id="book-ride"
      aria-labelledby="book-ride-heading"
      className="scroll-mt-20 relative z-20 bg-[#000000] pt-2 pb-14 sm:pb-16"
    >
      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Outer Golden Halo + Luminous 1.5px Neon Gold Border */}
        <div className="relative rounded-3xl p-[1.5px] bg-gradient-to-r from-[#FDE047] via-[#FACC15] to-[#FEF08A] shadow-[0_0_40px_rgba(250,204,21,0.42),0_0_90px_rgba(245,158,11,0.24)]">
          {/* Glowing Gold-Framed Dark Glass Card */}
          <div className="relative rounded-[calc(1.5rem-1.5px)] overflow-hidden bg-[#050505] shadow-[inset_0_0_42px_rgba(250,204,21,0.2),inset_0_1px_16px_rgba(254,240,138,0.28)]">
            {/* Exact Gold-Lit Luxury Car Studio Background (Full-Card) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <Image
                src="/images/booking-gold-bg.jpg"
                alt=""
                fill
                priority
                unoptimized
                sizes="(max-width: 1440px) 100vw, 1400px"
                className="object-cover object-[center_50%] translate-x-[5px] -translate-y-[17px] scale-[1.09] opacity-100"
              />

              {/* Subtle Inner Golden Border Rim Glows */}
              <div className="absolute top-0 inset-x-0 h-14 bg-gradient-to-b from-[#FACC15]/16 to-transparent blur-md" />
              <div className="absolute bottom-0 inset-x-0 h-14 bg-gradient-to-t from-[#FACC15]/18 to-transparent blur-md" />
            </div>

            {/* Card Content */}
            <div className="relative z-10 px-5 py-7 sm:px-9 sm:py-10 lg:py-12 space-y-7">
              {/* Header Row with Vertical Gold Bar */}
              <div className="flex items-start gap-3.5">
                <span
                  aria-hidden="true"
                  className="mt-0.5 h-11 w-1.5 shrink-0 rounded-full bg-gradient-to-b from-[#FDE047] via-[#FACC15] to-[#EAB308] shadow-[0_0_12px_rgba(250,204,21,0.75)]"
                />
                <div>
                  <h2
                    id="book-ride-heading"
                    className="font-sans text-xl sm:text-2xl font-extrabold text-white tracking-tight"
                  >
                    Book a Ride Enquiry
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-200/90 mt-0.5">
                    Enter your journey details to view matching vehicles and
                    request availability &amp; final fare.
                  </p>
                </div>
              </div>

              {/* Selected Vehicle Banner */}
              {selectedVehicle && step === "route" ? (
                <div className="inline-flex w-fit max-w-full flex-wrap items-center gap-3 sm:gap-4 rounded-xl border border-[#FACC15]/45 bg-black/65 backdrop-blur-md px-3.5 py-2 text-xs sm:text-sm">
                  <div className="flex items-center gap-2 text-white">
                    <Sparkles
                      className="h-3.5 w-3.5 text-[#FACC15] shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Selected vehicle:{" "}
                      <strong className="font-bold text-[#FDE047]">
                        {selectedVehicle.name}
                      </strong>{" "}
                      <span className="text-slate-300">
                        ({selectedVehicle.passengers})
                      </span>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedVehicleId("")}
                    className="text-xs font-semibold text-[#FDE047] underline hover:text-white"
                  >
                    Change
                  </button>
                </div>
              ) : null}

              {/* STEP 1: ROUTE ENTRY */}
              {step === "route" && (
                <form
                  onSubmit={handleRouteFormSubmit}
                  noValidate
                  className="space-y-5"
                >
                  {/* Booking Mode (Ride Booking / Car Rent) + Trip Type Tabs */}
                  <div className="flex flex-wrap items-center gap-3">
                    <div
                      className="inline-flex rounded-full border border-[#FACC15]/45 bg-black/70 p-1 backdrop-blur-md"
                      role="radiogroup"
                      aria-label="Service mode"
                    >
                      {BOOKING_MODES.map((mode) => {
                        const active = bookingMode === mode;
                        return (
                          <button
                            key={mode}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => setBookingMode(mode)}
                            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-bold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047] ${
                              active
                                ? "bg-gradient-to-r from-[#FDE047] to-[#FBBF24] text-black shadow-[0_0_20px_rgba(250,204,21,0.45)]"
                                : "text-white hover:text-[#FDE047]"
                            }`}
                          >
                            {mode === "Ride Booking" ? (
                              <Car className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            ) : (
                              <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            )}
                            <span>{mode}</span>
                          </button>
                        );
                      })}
                    </div>

                    <span
                      aria-hidden="true"
                      className="hidden sm:block h-6 w-px bg-[#FACC15]/30"
                    />

                    {/* Rounded-Full Trip Type Tabs */}
                    <div
                      className="flex flex-wrap gap-2.5"
                      role="radiogroup"
                      aria-label="Trip type"
                    >
                      {TRIP_TYPES.map((type) => {
                        const active = tripType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => {
                              setTripType(type);
                              setErrors({});
                            }}
                            className={`rounded-full px-5 py-2 text-sm font-bold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047] ${active
                              ? "bg-gradient-to-r from-[#FDE047] to-[#FBBF24] text-black shadow-[0_0_20px_rgba(250,204,21,0.45)]"
                              : "bg-black/60 backdrop-blur-md border border-[#FACC15]/35 text-white hover:border-[#FACC15]/75 hover:bg-[#FACC15]/10"
                              }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Form Fields Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    {/* From */}
                    <div
                      className={
                        bookingMode === "Car Rent" && tripType !== "Round Trip"
                          ? "md:col-span-4"
                          : "md:col-span-3"
                      }
                    >
                      <label
                        htmlFor="booking-from"
                        className="block text-xs font-bold uppercase tracking-wider text-white/95 mb-1.5"
                      >
                        From / Pickup
                      </label>
                      <div className="relative">
                        <MapPin
                          className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#FACC15]"
                          aria-hidden="true"
                        />
                        <input
                          id="booking-from"
                          type="text"
                          value={from}
                          onChange={(e) => setFrom(e.target.value)}
                          placeholder="Pickup address or landmark"
                          className={`w-full rounded-xl border bg-black/65 backdrop-blur-md pl-10 pr-3.5 py-2.5 text-sm text-white placeholder:text-slate-300/80 focus:outline-none focus:ring-2 focus:ring-[#FACC15]/50 ${errors.from
                            ? "border-amber-400"
                            : "border-[#FACC15]/40"
                            }`}
                          required
                        />
                      </div>
                      {errors.from ? (
                        <p className="mt-1 text-xs font-medium text-[#FDE047]">
                          {errors.from}
                        </p>
                      ) : null}
                    </div>

                    {/* To */}
                    <div
                      className={
                        bookingMode === "Car Rent" && tripType !== "Round Trip"
                          ? "md:col-span-4"
                          : "md:col-span-3"
                      }
                    >
                      <label
                        htmlFor="booking-to"
                        className="block text-xs font-bold uppercase tracking-wider text-white/95 mb-1.5"
                      >
                        {tripType === "Local"
                          ? "Local Area / Plan"
                          : "To / Destination"}
                      </label>
                      <div className="relative">
                        <MapPin
                          className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#FACC15]"
                          aria-hidden="true"
                        />
                        <input
                          id="booking-to"
                          type="text"
                          value={to}
                          onChange={(e) => setTo(e.target.value)}
                          placeholder={
                            tripType === "Local"
                              ? "e.g. City sightseeing / 8 hrs"
                              : tripType === "Airport"
                                ? "e.g. Airport Terminal 1"
                                : "Destination city or location"
                          }
                          className={`w-full rounded-xl border bg-black/65 backdrop-blur-md pl-10 pr-3.5 py-2.5 text-sm text-white placeholder:text-slate-300/80 focus:outline-none focus:ring-2 focus:ring-[#FACC15]/50 ${errors.to
                            ? "border-amber-400"
                            : "border-[#FACC15]/40"
                            }`}
                          required
                        />
                      </div>
                      {errors.to ? (
                        <p className="mt-1 text-xs font-medium text-[#FDE047]">
                          {errors.to}
                        </p>
                      ) : null}
                    </div>

                    {/* Pickup Date */}
                    <div className="md:col-span-2">
                      <label
                        htmlFor="booking-pickup-date"
                        className="block text-xs font-bold uppercase tracking-wider text-white/95 mb-1.5"
                      >
                        Pickup Date
                      </label>
                      <div className="relative">
                        <Calendar
                          className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-[#FACC15]"
                          aria-hidden="true"
                        />
                        <input
                          id="booking-pickup-date"
                          type="date"
                          value={pickupDate}
                          onChange={(e) => setPickupDate(e.target.value)}
                          className={`w-full rounded-xl border bg-black/65 backdrop-blur-md pl-9 pr-2.5 py-2.5 text-sm text-white [color-scheme:dark] focus:outline-none focus:ring-2 focus:ring-[#FACC15]/50 ${errors.pickupDate
                            ? "border-amber-400"
                            : "border-[#FACC15]/40"
                            }`}
                          required
                        />
                      </div>
                      {errors.pickupDate ? (
                        <p className="mt-1 text-xs font-medium text-[#FDE047]">
                          {errors.pickupDate}
                        </p>
                      ) : null}
                    </div>

                    {/* Pickup Time */}
                    <div className="md:col-span-2">
                      <label
                        htmlFor="booking-pickup-time"
                        className="block text-xs font-bold uppercase tracking-wider text-white/95 mb-1.5"
                      >
                        Pickup Time
                      </label>
                      <div className="relative">
                        <Clock
                          className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-[#FACC15]"
                          aria-hidden="true"
                        />
                        <input
                          id="booking-pickup-time"
                          type="time"
                          value={pickupTime}
                          onChange={(e) => setPickupTime(e.target.value)}
                          className={`w-full rounded-xl border bg-black/65 backdrop-blur-md pl-9 pr-2.5 py-2.5 text-sm text-white [color-scheme:dark] focus:outline-none focus:ring-2 focus:ring-[#FACC15]/50 ${errors.pickupTime
                            ? "border-amber-400"
                            : "border-[#FACC15]/40"
                            }`}
                          required
                        />
                      </div>
                      {errors.pickupTime ? (
                        <p className="mt-1 text-xs font-medium text-[#FDE047]">
                          {errors.pickupTime}
                        </p>
                      ) : null}
                    </div>

                    {/* Return Date (Round Trip only) OR Passengers (Ride Booking only) */}
                    {tripType === "Round Trip" ? (
                      <div className="md:col-span-2">
                        <label
                          htmlFor="booking-return-date"
                          className="block text-xs font-bold uppercase tracking-wider text-white/95 mb-1.5"
                        >
                          Return Date
                        </label>
                        <div className="relative">
                          <Calendar
                            className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-[#FACC15]"
                            aria-hidden="true"
                          />
                          <input
                            id="booking-return-date"
                            type="date"
                            value={returnDate}
                            min={pickupDate || undefined}
                            onChange={(e) => setReturnDate(e.target.value)}
                            className={`w-full rounded-xl border bg-black/65 backdrop-blur-md pl-9 pr-2.5 py-2.5 text-sm text-white [color-scheme:dark] focus:outline-none focus:ring-2 focus:ring-[#FACC15]/50 ${errors.returnDate
                              ? "border-amber-400"
                              : "border-[#FACC15]/40"
                              }`}
                            required
                          />
                        </div>
                        {errors.returnDate ? (
                          <p className="mt-1 text-xs font-medium text-[#FDE047]">
                            {errors.returnDate}
                          </p>
                        ) : null}
                      </div>
                    ) : bookingMode === "Ride Booking" ? (
                      <div className="md:col-span-2">
                        <label
                          htmlFor="booking-passengers"
                          className="block text-xs font-bold uppercase tracking-wider text-white/95 mb-1.5"
                        >
                          Passengers
                        </label>
                        <div className="relative">
                          <Users
                            className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-[#FACC15]"
                            aria-hidden="true"
                          />
                          <select
                            id="booking-passengers"
                            value={passengers}
                            onChange={(e) => setPassengers(e.target.value)}
                            className="w-full rounded-xl border border-[#FACC15]/40 bg-black/65 backdrop-blur-md pl-9 pr-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FACC15]/50"
                          >
                            {Array.from({ length: 17 }, (_, i) => i + 1).map(
                              (count) => (
                                <option
                                  key={count}
                                  value={String(count)}
                                  className="bg-[#0B0B0B] text-white"
                                >
                                  {count}{" "}
                                  {count === 1 ? "Passenger" : "Passengers"}
                                </option>
                              )
                            )}
                          </select>
                        </div>
                      </div>
                    ) : null}
                  </div>

                  {/* Bottom Row: Passengers (Round Trip + Ride Booking) + Select Car Model + Info Note + Contact & WhatsApp */}
                  <div className="flex flex-col lg:flex-row items-stretch lg:items-end justify-between gap-4 pt-1">
                    <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-end gap-4 flex-1">
                      {tripType === "Round Trip" && bookingMode === "Ride Booking" ? (
                        <div className="w-full sm:w-52">
                          <label
                            htmlFor="booking-passengers-rt"
                            className="block text-xs font-bold uppercase tracking-wider text-white/95 mb-1.5"
                          >
                            Passengers
                          </label>
                          <div className="relative">
                            <Users
                              className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-[#FACC15]"
                              aria-hidden="true"
                            />
                            <select
                              id="booking-passengers-rt"
                              value={passengers}
                              onChange={(e) => setPassengers(e.target.value)}
                              className="w-full rounded-xl border border-[#FACC15]/40 bg-black/65 backdrop-blur-md pl-9 pr-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FACC15]/50"
                            >
                              {Array.from({ length: 17 }, (_, i) => i + 1).map(
                                (count) => (
                                  <option
                                    key={count}
                                    value={String(count)}
                                    className="bg-[#0B0B0B] text-white"
                                  >
                                    {count}{" "}
                                    {count === 1 ? "Passenger" : "Passengers"}
                                  </option>
                                )
                              )}
                            </select>
                          </div>
                        </div>
                      ) : null}

                      {/* Select Car Model */}
                      <div className="w-full sm:w-64">
                        <label
                          htmlFor="booking-car-model"
                          className="block text-xs font-bold uppercase tracking-wider text-white/95 mb-1.5"
                        >
                          Select Car Model
                        </label>
                        <div className="relative">
                          <Car
                            className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-[#FACC15]"
                            aria-hidden="true"
                          />
                          <select
                            id="booking-car-model"
                            value={selectedVehicleId}
                            onChange={(e) => setSelectedVehicleId(e.target.value)}
                            className="w-full rounded-xl border border-[#FACC15]/40 bg-black/65 backdrop-blur-md pl-9 pr-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FACC15]/50"
                          >
                            <option value="" className="bg-[#0B0B0B] text-white">
                              Any Car Model
                            </option>
                            {FLEET_VEHICLES.map((vehicle) => (
                              <option
                                key={vehicle.id}
                                value={vehicle.id}
                                className="bg-[#0B0B0B] text-white"
                              >
                                {vehicle.name} ({vehicle.passengers})
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {tripType !== "Round Trip" ? (
                        <p className="inline-flex items-center gap-2 text-xs text-slate-200/95 pb-2.5">
                          <Info
                            className="h-4 w-4 text-[#FACC15] shrink-0"
                            aria-hidden="true"
                          />
                          Enquiry only — Dasari Travels confirms vehicle
                          availability and final fare.
                        </p>
                      ) : null}
                    </div>

                    {/* Contact + WhatsApp Buttons */}
                    <div className="flex items-center justify-end gap-3">
                      <a
                        href={SITE_CONFIG.contact.phoneHref || "tel:+916305728398"}
                        className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FEF08A] via-[#FACC15] to-[#F59E0B] px-7 py-3 text-sm sm:text-base font-extrabold text-black shadow-[0_0_32px_rgba(250,204,21,0.6),0_0_12px_rgba(254,240,138,0.5)] hover:brightness-105 hover:-translate-y-0.5 active:translate-y-0 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        Contact
                      </a>

                      <a
                        href={routeWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={handleWhatsAppLinkClick}
                        title="Send ride details on WhatsApp"
                        aria-label="Send ride details to owner on WhatsApp"
                        className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#25D366]/75 bg-[#0D0E11]/95 text-[#25D366] shadow-[0_0_24px_rgba(37,211,102,0.38),0_4px_16px_rgba(0,0,0,0.6)] hover:bg-[#25D366] hover:text-black hover:-translate-y-0.5 active:translate-y-0 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="h-6 w-6"
                          aria-hidden="true"
                        >
                          <path d="M12 2a10 10 0 0 0-8.54 15.2L2 22l4.94-1.39A10 10 0 1 0 12 2Zm5.28 14.12c-.22.62-1.27 1.18-1.76 1.25-.45.06-1.02.09-1.65-.11-.38-.12-.87-.28-1.5-.55-2.64-1.14-4.36-3.8-4.49-3.98-.13-.18-1.07-1.42-1.07-2.71s.68-1.92.92-2.18c.24-.26.52-.33.7-.33h.5c.16 0 .38-.06.59.45.22.53.75 1.83.82 1.96.07.13.11.29.02.46-.09.18-.13.29-.26.44-.13.15-.28.34-.4.46-.13.13-.27.27-.12.53.15.26.68 1.12 1.46 1.81 1 .89 1.84 1.17 2.11 1.3.26.13.42.11.57-.07.15-.18.66-.77.83-1.03.18-.26.35-.22.59-.13.24.09 1.53.72 1.79.85.26.13.44.2.5.31.07.11.07.64-.15 1.26Z" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </form>
              )}

              {/* STEP 2: MATCHING VEHICLE CATEGORIES */}
              {step === "vehicles" && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-black/65 border border-[#FACC15]/35 px-4 py-3">
                    <div className="text-sm text-white">
                      <span className="font-bold text-[#FACC15]">
                        {bookingMode} • {tripType}
                      </span>
                      : <span>{from}</span> → <span>{to}</span> •{" "}
                      <span className="text-slate-300">
                        {pickupDate} ({pickupTime}) • {passengers} Passenger(s)
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep("route")}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FDE047] hover:text-white"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      Edit Route
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="font-sans text-base sm:text-lg font-bold text-white">
                        Matching Vehicle Categories ({visibleVehicles.length})
                      </h3>
                      <p className="text-xs text-slate-300">
                        Select a proposed category to complete your ride enquiry.
                      </p>
                    </div>
                    {matchingVehicles.length < FLEET_VEHICLES.length ? (
                      <button
                        type="button"
                        onClick={() => setShowAllVehicles((prev) => !prev)}
                        className="text-xs font-semibold text-[#FDE047] underline hover:text-white"
                      >
                        {showAllVehicles
                          ? "Show matching only"
                          : "Show all categories"}
                      </button>
                    ) : null}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {visibleVehicles.map((vehicle) => {
                      const isPreselected = selectedVehicleId === vehicle.id;
                      return (
                        <div
                          key={vehicle.id}
                          className={`rounded-2xl border p-4 flex flex-col justify-between backdrop-blur-md transition-all ${isPreselected
                            ? "border-[#FACC15] bg-[#FACC15]/15 shadow-[0_0_24px_rgba(250,204,21,0.25)]"
                            : "border-[#FACC15]/30 bg-black/65 hover:border-[#FACC15]/70 hover:bg-black/80"
                            }`}
                        >
                          <div>
                            <div className="relative h-36 w-full rounded-xl bg-white/95 overflow-hidden mb-3">
                              <Image
                                src={vehicle.image}
                                alt={vehicle.name}
                                fill
                                sizes="(max-width: 768px) 100vw, 33vw"
                                className="object-contain p-1"
                              />
                            </div>
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <span className="text-xs font-bold uppercase tracking-wider text-[#FACC15]">
                                {vehicle.category}
                              </span>
                              <span className="rounded-full bg-[#FACC15]/15 border border-[#FACC15]/30 px-2.5 py-0.5 text-[11px] font-medium text-[#FDE047]">
                                {vehicle.typicalUse}
                              </span>
                            </div>
                            <h4 className="font-sans text-base font-bold text-white">
                              {vehicle.name}
                            </h4>
                            <p className="text-xs text-slate-300 mt-1">
                              {vehicle.passengers} • {vehicle.luggage} •{" "}
                              {vehicle.ac}
                            </p>
                          </div>

                          <div className="mt-4 pt-3 border-t border-[#FACC15]/20 flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-slate-200">
                              {vehicle.tariffNote}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleSelectVehicle(vehicle.id)}
                              className="rounded-full bg-gradient-to-r from-[#FDE047] to-[#FBBF24] px-4 py-2 text-xs font-extrabold text-black hover:brightness-105 transition-all"
                            >
                              Select &amp; Continue
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 3: CUSTOMER DETAILS & REVIEW ENQUIRY */}
              {step === "contact" && (
                <form
                  onSubmit={handleSubmitEnquiry}
                  noValidate
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="font-sans text-base sm:text-lg font-bold text-white">
                        Review &amp; Request Booking Enquiry
                      </h3>
                      <p className="text-xs text-slate-300">
                        Add your name and mobile number. Our team will verify
                        availability and share the final fare.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep("vehicles")}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FDE047] hover:text-white"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      Change Vehicle
                    </button>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Summary Box */}
                    <div className="lg:col-span-5 rounded-2xl bg-black/65 backdrop-blur-md border border-[#FACC15]/30 p-5 space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#FACC15]">
                        Trip Summary
                      </h4>
                      <dl className="space-y-2 text-sm">
                        <div className="flex justify-between gap-4">
                          <dt className="text-slate-300">Trip Type</dt>
                          <dd className="font-semibold text-white">{tripType}</dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-slate-300">Route</dt>
                          <dd className="font-semibold text-white text-right">
                            {from} → {to}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-slate-300">Pickup</dt>
                          <dd className="font-semibold text-white">
                            {pickupDate} at {pickupTime}
                          </dd>
                        </div>
                        {tripType === "Round Trip" && returnDate ? (
                          <div className="flex justify-between gap-4">
                            <dt className="text-slate-300">Return Date</dt>
                            <dd className="font-semibold text-white">
                              {returnDate}
                            </dd>
                          </div>
                        ) : null}
                        <div className="flex justify-between gap-4">
                          <dt className="text-slate-300">Passengers</dt>
                          <dd className="font-semibold text-white">
                            {passengers}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4 pt-2 border-t border-[#FACC15]/20">
                          <dt className="text-slate-300">Vehicle</dt>
                          <dd className="font-bold text-[#FDE047] text-right">
                            {selectedVehicle?.name ?? "Standard Category"}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-slate-300">Fare Status</dt>
                          <dd className="font-semibold text-[#FACC15] text-right">
                            Confirmed by owner on call
                          </dd>
                        </div>
                      </dl>
                    </div>

                    {/* Customer Contact Inputs */}
                    <div className="lg:col-span-7 space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="enquiry-name"
                            className="block text-xs font-bold uppercase tracking-wider text-white/95 mb-1.5"
                          >
                            Your Name *
                          </label>
                          <div className="relative">
                            <User
                              className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#FACC15]"
                              aria-hidden="true"
                            />
                            <input
                              id="enquiry-name"
                              type="text"
                              value={customerName}
                              onChange={(e) => setCustomerName(e.target.value)}
                              placeholder="Full name"
                              className={`w-full rounded-xl border bg-black/65 backdrop-blur-md pl-10 pr-3.5 py-2.5 text-sm text-white placeholder:text-slate-300/80 focus:outline-none focus:ring-2 focus:ring-[#FACC15]/50 ${errors.customerName
                                ? "border-amber-400"
                                : "border-[#FACC15]/40"
                                }`}
                              required
                            />
                          </div>
                          {errors.customerName ? (
                            <p className="mt-1 text-xs font-medium text-[#FDE047]">
                              {errors.customerName}
                            </p>
                          ) : null}
                        </div>

                        <div>
                          <label
                            htmlFor="enquiry-mobile"
                            className="block text-xs font-bold uppercase tracking-wider text-white/95 mb-1.5"
                          >
                            Mobile Number *
                          </label>
                          <div className="relative">
                            <Phone
                              className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#FACC15]"
                              aria-hidden="true"
                            />
                            <input
                              id="enquiry-mobile"
                              type="tel"
                              value={customerMobile}
                              onChange={(e) => setCustomerMobile(e.target.value)}
                              placeholder="10-digit mobile number"
                              className={`w-full rounded-xl border bg-black/65 backdrop-blur-md pl-10 pr-3.5 py-2.5 text-sm text-white placeholder:text-slate-300/80 focus:outline-none focus:ring-2 focus:ring-[#FACC15]/50 ${errors.customerMobile
                                ? "border-amber-400"
                                : "border-[#FACC15]/40"
                                }`}
                              required
                            />
                          </div>
                          {errors.customerMobile ? (
                            <p className="mt-1 text-xs font-medium text-[#FDE047]">
                              {errors.customerMobile}
                            </p>
                          ) : null}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-notes"
                          className="block text-xs font-bold uppercase tracking-wider text-white/95 mb-1.5"
                        >
                          Additional Notes (Optional)
                        </label>
                        <textarea
                          id="enquiry-notes"
                          rows={2}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Luggage details, flight number, or multiple stops"
                          className="w-full rounded-xl border border-[#FACC15]/40 bg-black/65 backdrop-blur-md px-3.5 py-2.5 text-sm text-white placeholder:text-slate-300/80 focus:outline-none focus:ring-2 focus:ring-[#FACC15]/50"
                        />
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                        <p className="text-xs text-slate-200/95">
                          This submits a ride enquiry only — not a confirmed
                          booking until Dasari Travels confirms.
                        </p>
                        <button
                          type="submit"
                          className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FDE047] via-[#FACC15] to-[#F59E0B] px-7 py-3 text-sm font-extrabold text-black shadow-[0_0_26px_rgba(250,204,21,0.45)] hover:brightness-105 hover:-translate-y-0.5 transition-all"
                        >
                          Submit Ride Enquiry
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              )}

              {/* STEP 4: CLEAR ENQUIRY CONFIRMATION */}
              {step === "confirmed" && (
                <div className="space-y-5">
                  <div className="rounded-2xl border border-[#FACC15]/45 bg-[#FACC15]/10 backdrop-blur-md p-5 sm:p-6 flex flex-col sm:flex-row items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#FDE047] to-[#F59E0B] text-black shadow-md">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div className="space-y-1.5 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center rounded-full bg-[#FACC15]/20 border border-[#FACC15]/45 px-2.5 py-0.5 text-xs font-bold text-[#FDE047]">
                          Enquiry Reference: {enquiryRef}
                        </span>
                        <span className="text-xs font-semibold text-slate-200">
                          Pending Owner Confirmation
                        </span>
                      </div>
                      <h3 className="font-sans text-lg font-extrabold text-white">
                        Your Ride Enquiry is Ready — Not Yet a Confirmed Booking
                      </h3>
                      <p className="text-sm text-slate-200 leading-relaxed">
                        Thank you,{" "}
                        <strong className="text-white">{customerName}</strong>.
                        Your ride enquiry for{" "}
                        <strong className="text-[#FDE047]">
                          {from} → {to}
                        </strong>{" "}
                        ({selectedVehicle?.name ?? "selected category"}) has been
                        prepared. Dasari Travels will confirm vehicle availability
                        and final fare before confirming your trip.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-black/70 border border-[#FACC15]/30 p-4 text-xs font-mono text-slate-100 whitespace-pre-wrap">
                    {buildEnquirySummaryText()}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                      {whatsappUrl ? (
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FDE047] to-[#FBBF24] px-6 py-2.5 text-sm font-extrabold text-black shadow-[0_0_20px_rgba(250,204,21,0.4)] hover:brightness-105 transition-all"
                        >
                          <MessageCircle
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                          Send via WhatsApp
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-2 rounded-full bg-black/60 border border-[#FACC15]/35 px-4 py-2.5 text-xs font-medium text-slate-200">
                          <MessageCircle
                            className="h-4 w-4 text-[#FACC15]"
                            aria-hidden="true"
                          />
                          WhatsApp dispatch link activates once owner WhatsApp
                          number is configured
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex items-center gap-2 rounded-full border border-[#FACC15]/35 bg-black/60 px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#FACC15]/15 transition-colors"
                      >
                        {copied ? (
                          <>
                            <Check
                              className="h-4 w-4 text-[#FDE047]"
                              aria-hidden="true"
                            />
                            Copied Enquiry
                          </>
                        ) : (
                          <>
                            <ClipboardCopy
                              className="h-4 w-4 text-[#FACC15]"
                              aria-hidden="true"
                            />
                            Copy Enquiry Details
                          </>
                        )}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="text-sm font-semibold text-[#FDE047] underline hover:text-white"
                    >
                      Start New Enquiry
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
