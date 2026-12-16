"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { BookingProvider } from "./BookingContext";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <BookingProvider>{children}</BookingProvider>
    </MotionConfig>
  );
}
