"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

export type BookingServiceMode = "Ride Booking" | "Car Rent";

export type TripType = "One Way" | "Round Trip" | "Local" | "Airport";

export interface BookingPrefill {
  bookingMode?: BookingServiceMode;
  tripType?: TripType;
  from?: string;
  to?: string;
  passengers?: string;
  selectedVehicleId?: string;
}

interface BookingContextValue {
  prefill: BookingPrefill | null;
  prefillVersion: number;
  triggerBookingPrefill: (data: BookingPrefill) => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [prefill, setPrefill] = useState<BookingPrefill | null>(null);
  const [prefillVersion, setPrefillVersion] = useState(0);

  const triggerBookingPrefill = useCallback((data: BookingPrefill) => {
    setPrefill(data);
    setPrefillVersion((v) => v + 1);
  }, []);

  return (
    <BookingContext.Provider
      value={{ prefill, prefillVersion, triggerBookingPrefill }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBookingPrefill() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBookingPrefill must be used within BookingProvider");
  }
  return ctx;
}
