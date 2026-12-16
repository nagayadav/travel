"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  Calendar,
  CheckCircle2,
  ClipboardCopy,
  Clock,
  Info,
  MapPin,
  MessageCircle,
  Search,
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
  type TripType,
  useBookingPrefill,
} from "./BookingContext";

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

  const handleSearchVehicles = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateRoute()) return;

    // Ensure any pre-selected vehicle still accommodates the passengers, otherwise clear
    if (
      selectedVehicle &&
      passengerCount > selectedVehicle.maxPassengers &&
      !showAllVehicles
    ) {
      setSelectedVehicleId("");
    }
    setStep("vehicles");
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
      `Trip Type: ${tripType}`,
      `From: ${from}`,
      `To: ${to}`,
      `Pickup: ${pickupDate} at ${pickupTime}`,
      ...(tripType === "Round Trip" && returnDate
        ? [`Return Date: ${returnDate}`]
        : []),
      `Passengers: ${passengers}`,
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

  const whatsappUrl = SITE_CONFIG.contact.whatsappNumber
    ? `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
        buildEnquirySummaryText()
      )}`
    : "";

  return (
    <section
      id="book-ride"
      aria-labelledby="book-ride-heading"
      className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-10 sm:-mt-14"
    >
      <div className="rounded-2xl bg-white border border-slate-200/90 shadow-[0_24px_60px_rgba(16,28,48,0.12)] overflow-hidden">
        {/* Card Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 bg-surface px-5 sm:px-8 py-4">
          <div>
            <h2
              id="book-ride-heading"
              className="font-sans text-lg sm:text-xl font-extrabold text-navy"
            >
              Book a Ride Enquiry
            </h2>
            <p className="text-xs sm:text-sm text-slate-muted">
              Enter your journey details to view matching vehicles and request
              availability &amp; final fare.
            </p>
          </div>

          {/* Step Indicator */}
          <div className="flex items-center gap-2 text-xs font-semibold">
            <span
              className={`rounded-full px-2.5 py-1 ${
                step === "route"
                  ? "bg-navy text-white"
                  : "bg-emerald-50 text-emerald-700"
              }`}
            >
              1. Route
            </span>
            <span className="text-slate-300">→</span>
            <span
              className={`rounded-full px-2.5 py-1 ${
                step === "vehicles"
                  ? "bg-navy text-white"
                  : step === "contact" || step === "confirmed"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-slate-100 text-slate-500"
              }`}
            >
              2. Vehicle
            </span>
            <span className="text-slate-300">→</span>
            <span
              className={`rounded-full px-2.5 py-1 ${
                step === "contact"
                  ? "bg-navy text-white"
                  : step === "confirmed"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-slate-100 text-slate-500"
              }`}
            >
              3. Enquiry
            </span>
          </div>
        </div>

        <div className="p-5 sm:p-8">
          {/* Selected Vehicle Banner if user clicked "Book This Car" */}
          {selectedVehicle && step === "route" ? (
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm">
              <div className="flex items-center gap-2.5 text-navy">
                <Sparkles className="h-4 w-4 text-amber-600 shrink-0" aria-hidden="true" />
                <span>
                  Selected vehicle:{" "}
                  <strong className="font-bold">{selectedVehicle.name}</strong>{" "}
                  ({selectedVehicle.passengers})
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedVehicleId("")}
                className="text-xs font-semibold text-navy underline hover:text-amber-700"
              >
                Change later
              </button>
            </div>
          ) : null}

          {/* STEP 1: ROUTE ENTRY */}
          {step === "route" && (
            <form onSubmit={handleSearchVehicles} noValidate className="space-y-5">
              {/* Trip Type Tabs */}
              <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Trip type">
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
                      className={`rounded-xl px-4 py-2 text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-navy ${
                        active
                          ? "bg-navy text-white shadow-sm"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-navy"
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>

              {/* Form Fields Grid — stacks vertically on mobile, 12-col on desktop */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                {/* From */}
                <div className="md:col-span-3">
                  <label
                    htmlFor="booking-from"
                    className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5"
                  >
                    From / Pickup
                  </label>
                  <div className="relative">
                    <MapPin
                      className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      id="booking-from"
                      type="text"
                      value={from}
                      onChange={(e) => setFrom(e.target.value)}
                      placeholder="Pickup address or landmark"
                      className={`w-full rounded-xl border bg-white pl-10 pr-3.5 py-2.5 text-sm text-navy placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-gold ${
                        errors.from ? "border-red-500" : "border-slate-200"
                      }`}
                      required
                    />
                  </div>
                  {errors.from ? (
                    <p className="mt-1 text-xs text-red-600">{errors.from}</p>
                  ) : null}
                </div>

                {/* To */}
                <div className="md:col-span-3">
                  <label
                    htmlFor="booking-to"
                    className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5"
                  >
                    {tripType === "Local" ? "Local Area / Plan" : "To / Destination"}
                  </label>
                  <div className="relative">
                    <MapPin
                      className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-amber-500"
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
                      className={`w-full rounded-xl border bg-white pl-10 pr-3.5 py-2.5 text-sm text-navy placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-gold ${
                        errors.to ? "border-red-500" : "border-slate-200"
                      }`}
                      required
                    />
                  </div>
                  {errors.to ? (
                    <p className="mt-1 text-xs text-red-600">{errors.to}</p>
                  ) : null}
                </div>

                {/* Pickup Date */}
                <div className={tripType === "Round Trip" ? "md:col-span-2" : "md:col-span-2"}>
                  <label
                    htmlFor="booking-pickup-date"
                    className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5"
                  >
                    Pickup Date
                  </label>
                  <div className="relative">
                    <Calendar
                      className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      id="booking-pickup-date"
                      type="date"
                      value={pickupDate}
                      onChange={(e) => setPickupDate(e.target.value)}
                      className={`w-full rounded-xl border bg-white pl-9 pr-2.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-gold ${
                        errors.pickupDate ? "border-red-500" : "border-slate-200"
                      }`}
                      required
                    />
                  </div>
                  {errors.pickupDate ? (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.pickupDate}
                    </p>
                  ) : null}
                </div>

                {/* Pickup Time */}
                <div className="md:col-span-2">
                  <label
                    htmlFor="booking-pickup-time"
                    className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5"
                  >
                    Pickup Time
                  </label>
                  <div className="relative">
                    <Clock
                      className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      id="booking-pickup-time"
                      type="time"
                      value={pickupTime}
                      onChange={(e) => setPickupTime(e.target.value)}
                      className={`w-full rounded-xl border bg-white pl-9 pr-2.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-gold ${
                        errors.pickupTime ? "border-red-500" : "border-slate-200"
                      }`}
                      required
                    />
                  </div>
                  {errors.pickupTime ? (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.pickupTime}
                    </p>
                  ) : null}
                </div>

                {/* Return Date (Round Trip only) OR Passengers */}
                {tripType === "Round Trip" ? (
                  <div className="md:col-span-2">
                    <label
                      htmlFor="booking-return-date"
                      className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5"
                    >
                      Return Date
                    </label>
                    <div className="relative">
                      <Calendar
                        className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-slate-400"
                        aria-hidden="true"
                      />
                      <input
                        id="booking-return-date"
                        type="date"
                        value={returnDate}
                        min={pickupDate || undefined}
                        onChange={(e) => setReturnDate(e.target.value)}
                        className={`w-full rounded-xl border bg-white pl-9 pr-2.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-gold ${
                          errors.returnDate
                            ? "border-red-500"
                            : "border-slate-200"
                        }`}
                        required
                      />
                    </div>
                    {errors.returnDate ? (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.returnDate}
                      </p>
                    ) : null}
                  </div>
                ) : (
                  <div className="md:col-span-2">
                    <label
                      htmlFor="booking-passengers"
                      className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5"
                    >
                      Passengers
                    </label>
                    <div className="relative">
                      <Users
                        className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-slate-400"
                        aria-hidden="true"
                      />
                      <select
                        id="booking-passengers"
                        value={passengers}
                        onChange={(e) => setPassengers(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-gold"
                      >
                        {Array.from({ length: 17 }, (_, i) => i + 1).map(
                          (count) => (
                            <option key={count} value={String(count)}>
                              {count} {count === 1 ? "Passenger" : "Passengers"}
                            </option>
                          )
                        )}
                      </select>
                    </div>
                  </div>
                )}
              </div>

              {/* Second row when Round Trip is active for Passengers + Search Button */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-end justify-between gap-4 pt-1">
                {tripType === "Round Trip" ? (
                  <div className="w-full sm:w-56">
                    <label
                      htmlFor="booking-passengers-rt"
                      className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5"
                    >
                      Passengers
                    </label>
                    <div className="relative">
                      <Users
                        className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-slate-400"
                        aria-hidden="true"
                      />
                      <select
                        id="booking-passengers-rt"
                        value={passengers}
                        onChange={(e) => setPassengers(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-gold"
                      >
                        {Array.from({ length: 17 }, (_, i) => i + 1).map(
                          (count) => (
                            <option key={count} value={String(count)}>
                              {count} {count === 1 ? "Passenger" : "Passengers"}
                            </option>
                          )
                        )}
                      </select>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-slate-muted flex items-center gap-1.5">
                    <Info className="h-3.5 w-3.5 text-navy/70 shrink-0" aria-hidden="true" />
                    Enquiry only — Dasari Travels confirms vehicle availability and final fare.
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-7 py-3 text-sm sm:text-base font-bold text-navy shadow-md hover:bg-gold-hover transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-navy"
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                  Search Vehicles
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: MATCHING VEHICLE CATEGORIES */}
          {step === "vehicles" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-surface border border-slate-200/80 px-4 py-3">
                <div className="text-sm text-navy">
                  <span className="font-bold">{tripType}</span>:{" "}
                  <span>{from}</span> → <span>{to}</span> •{" "}
                  <span className="text-slate-muted">
                    {pickupDate} ({pickupTime}) • {passengers} Passenger(s)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setStep("route")}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-navy hover:text-amber-700"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Edit Route
                </button>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-sans text-base sm:text-lg font-bold text-navy">
                    Matching Vehicle Categories ({visibleVehicles.length})
                  </h3>
                  <p className="text-xs text-slate-muted">
                    Select a proposed category to complete your ride enquiry.
                  </p>
                </div>
                {matchingVehicles.length < FLEET_VEHICLES.length ? (
                  <button
                    type="button"
                    onClick={() => setShowAllVehicles((prev) => !prev)}
                    className="text-xs font-semibold text-navy underline hover:text-amber-700"
                  >
                    {showAllVehicles ? "Show matching only" : "Show all categories"}
                  </button>
                ) : null}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {visibleVehicles.map((vehicle) => {
                  const isPreselected = selectedVehicleId === vehicle.id;
                  return (
                    <div
                      key={vehicle.id}
                      className={`rounded-2xl border p-4 flex flex-col justify-between transition-all ${
                        isPreselected
                          ? "border-gold bg-gold/5 shadow-md"
                          : "border-slate-200 bg-white hover:border-navy/40 hover:shadow-sm"
                      }`}
                    >
                      <div>
                        <div className="relative h-36 w-full rounded-xl bg-white overflow-hidden mb-3">
                          <Image
                            src={vehicle.image}
                            alt={vehicle.name}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-contain p-1"
                          />
                        </div>
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
                            {vehicle.category}
                          </span>
                          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                            {vehicle.typicalUse}
                          </span>
                        </div>
                        <h4 className="font-sans text-base font-bold text-navy">
                          {vehicle.name}
                        </h4>
                        <p className="text-xs text-slate-muted mt-1">
                          {vehicle.passengers} • {vehicle.luggage} • {vehicle.ac}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-slate-500">
                          {vehicle.tariffNote}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleSelectVehicle(vehicle.id)}
                          className="rounded-xl bg-navy px-4 py-2 text-xs font-bold text-white hover:bg-navy-light transition-colors"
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
            <form onSubmit={handleSubmitEnquiry} noValidate className="space-y-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-sans text-base sm:text-lg font-bold text-navy">
                    Review &amp; Request Booking Enquiry
                  </h3>
                  <p className="text-xs text-slate-muted">
                    Add your name and mobile number. Our team will verify
                    availability and share the final fare.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep("vehicles")}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-navy hover:text-amber-700"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Change Vehicle
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Summary Box */}
                <div className="lg:col-span-5 rounded-2xl bg-surface border border-slate-200 p-5 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Trip Summary
                  </h4>
                  <dl className="space-y-2 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">Trip Type</dt>
                      <dd className="font-semibold text-navy">{tripType}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">Route</dt>
                      <dd className="font-semibold text-navy text-right">
                        {from} → {to}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">Pickup</dt>
                      <dd className="font-semibold text-navy">
                        {pickupDate} at {pickupTime}
                      </dd>
                    </div>
                    {tripType === "Round Trip" && returnDate ? (
                      <div className="flex justify-between gap-4">
                        <dt className="text-slate-500">Return Date</dt>
                        <dd className="font-semibold text-navy">{returnDate}</dd>
                      </div>
                    ) : null}
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">Passengers</dt>
                      <dd className="font-semibold text-navy">{passengers}</dd>
                    </div>
                    <div className="flex justify-between gap-4 pt-2 border-t border-slate-200">
                      <dt className="text-slate-500">Vehicle</dt>
                      <dd className="font-bold text-navy text-right">
                        {selectedVehicle?.name ?? "Standard Category"}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">Fare Status</dt>
                      <dd className="font-semibold text-amber-700 text-right">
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
                        className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5"
                      >
                        Your Name *
                      </label>
                      <div className="relative">
                        <User
                          className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400"
                          aria-hidden="true"
                        />
                        <input
                          id="enquiry-name"
                          type="text"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="Full name"
                          className={`w-full rounded-xl border bg-white pl-10 pr-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-gold ${
                            errors.customerName
                              ? "border-red-500"
                              : "border-slate-200"
                          }`}
                          required
                        />
                      </div>
                      {errors.customerName ? (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.customerName}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-mobile"
                        className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5"
                      >
                        Mobile Number *
                      </label>
                      <div className="relative">
                        <Phone
                          className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400"
                          aria-hidden="true"
                        />
                        <input
                          id="enquiry-mobile"
                          type="tel"
                          value={customerMobile}
                          onChange={(e) => setCustomerMobile(e.target.value)}
                          placeholder="10-digit mobile number"
                          className={`w-full rounded-xl border bg-white pl-10 pr-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-gold ${
                            errors.customerMobile
                              ? "border-red-500"
                              : "border-slate-200"
                          }`}
                          required
                        />
                      </div>
                      {errors.customerMobile ? (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.customerMobile}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-notes"
                      className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5"
                    >
                      Additional Notes (Optional)
                    </label>
                    <textarea
                      id="enquiry-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Luggage details, flight number, or multiple stops"
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-gold"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                    <p className="text-xs text-slate-muted">
                      This submits a ride enquiry only — not a confirmed
                      booking until Dasari Travels confirms.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-6 py-3 text-sm font-bold text-navy shadow-md hover:bg-gold-hover transition-all"
                    >
                      Submit Ride Enquiry
                    </button>
                  </div>
                </div>
              </div>
            </form>
          )}

          {/* STEP 4: CLEAR ENQUIRY CONFIRMATION (NOT A FALSE CONFIRMED BOOKING) */}
          {step === "confirmed" && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 sm:p-6 flex flex-col sm:flex-row items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-gold">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center rounded-full bg-navy px-2.5 py-0.5 text-xs font-bold text-gold">
                      Enquiry Reference: {enquiryRef}
                    </span>
                    <span className="text-xs font-semibold text-amber-800">
                      Pending Owner Confirmation
                    </span>
                  </div>
                  <h3 className="font-sans text-lg font-extrabold text-navy">
                    Your Ride Enquiry is Ready — Not Yet a Confirmed Booking
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Thank you, <strong>{customerName}</strong>. Your ride
                    enquiry for{" "}
                    <strong>
                      {from} → {to}
                    </strong>{" "}
                    ({selectedVehicle?.name ?? "selected category"}) has been
                    prepared. Dasari Travels will confirm vehicle availability
                    and final fare before confirming your trip.
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-surface border border-slate-200 p-4 text-xs font-mono text-slate-700 whitespace-pre-wrap">
                {buildEnquirySummaryText()}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  {whatsappUrl ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gold px-5 py-2.5 text-sm font-bold text-navy hover:bg-gold-hover transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Send via WhatsApp
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-xl bg-slate-100 border border-slate-200 px-4 py-2.5 text-xs font-medium text-slate-600">
                      <MessageCircle className="h-4 w-4 text-amber-600" aria-hidden="true" />
                      WhatsApp dispatch link activates once owner WhatsApp number is configured
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-navy hover:bg-slate-50 transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                        Copied Enquiry
                      </>
                    ) : (
                      <>
                        <ClipboardCopy className="h-4 w-4" aria-hidden="true" />
                        Copy Enquiry Details
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="text-sm font-semibold text-navy underline hover:text-amber-700"
                >
                  Start New Enquiry
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
