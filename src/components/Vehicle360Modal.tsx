"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  Check,
  MoveHorizontal,
  RotateCcw,
  Snowflake,
  Users,
  X,
} from "lucide-react";
import type { VehicleItem } from "@/config/site";

interface Vehicle360ModalProps {
  vehicle: VehicleItem | null;
  onClose: () => void;
  onBookVehicle: (vehicle: VehicleItem, mode?: "ride" | "rent") => void;
}

export function Vehicle360Modal({
  vehicle,
  onClose,
  onBookVehicle,
}: Vehicle360ModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const [angle, setAngle] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const angleStart = useRef<number>(0);

  useEffect(() => {
    if (!vehicle) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") setAngle((prev) => prev - 15);
      if (e.key === "ArrowRight") setAngle((prev) => prev + 15);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [vehicle, onClose]);

  if (!vehicle) return null;

  const normalizedAngle = ((Math.round(angle) % 360) + 360) % 360;
  // Constrain 3D visual tilt while tracking full 0-360° turntable angle
  const visualRotateY = Math.sin((angle * Math.PI) / 180) * 26;
  const visualScale = 1 + Math.cos((angle * Math.PI) / 180) * 0.03;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartX.current = e.clientX;
    angleStart.current = angle;
    setDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || dragStartX.current === null || prefersReducedMotion) return;
    const delta = e.clientX - dragStartX.current;
    setAngle(angleStart.current + delta * 0.65);
  };

  const handlePointerUp = () => {
    dragStartX.current = null;
    setDragging(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="vehicle-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl rounded-3xl bg-[#0B0B0E] text-white shadow-[0_24px_80px_rgba(0,0,0,0.95),0_0_40px_rgba(250,204,21,0.2)] overflow-hidden border border-[#FACC15]/70 max-h-[90vh] overflow-y-auto"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#FACC15]/25 px-5 sm:px-7 py-4 bg-[#101116]">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#FACC15]">
              {vehicle.category} • {vehicle.typicalUse}
            </span>
            <h3
              id="vehicle-modal-title"
              className="font-sans text-lg sm:text-xl font-extrabold text-white"
            >
              {vehicle.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close vehicle details"
            className="rounded-xl border border-white/15 bg-black/60 p-2 text-neutral-300 hover:border-[#FACC15]/70 hover:text-[#FACC15] transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 sm:p-7">
          {/* Interactive 360-Degree Studio Stage */}
          <div className="lg:col-span-7 flex flex-col">
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              style={{ perspective: "1100px" }}
              className={`relative rounded-2xl border border-[#FACC15]/40 bg-[#060709] overflow-hidden select-none p-4 sm:p-6 shadow-[inset_0_0_32px_rgba(250,204,21,0.1)] ${
                prefersReducedMotion
                  ? ""
                  : dragging
                    ? "cursor-grabbing"
                    : "cursor-grab"
              }`}
            >
              {/* Turntable angle badge */}
              <div className="flex items-center justify-between text-xs text-neutral-400 mb-2">
                <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                  <MoveHorizontal className="h-3.5 w-3.5 text-[#FACC15]" aria-hidden="true" />
                  {prefersReducedMotion
                    ? "Studio Three-Quarter View"
                    : "Drag horizontally for 360° studio view"}
                </span>
                <span className="rounded-full border border-[#FACC15]/35 bg-[#FACC15]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#FDE047]">
                  {normalizedAngle}°
                </span>
              </div>

              <div className="relative h-56 sm:h-72 w-full flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 top-6 bottom-6 rounded-full opacity-80 blur-2xl"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(250, 204, 21, 0.25) 0%, transparent 72%)",
                  }}
                />
                <div
                  style={
                    prefersReducedMotion
                      ? undefined
                      : {
                          transform: `rotateY(${visualRotateY}deg) scale(${visualScale})`,
                          transition: dragging ? "none" : "transform 0.25s ease-out",
                        }
                  }
                  className="relative w-full h-full"
                >
                  <Image
                    src={vehicle.image}
                    alt={`${vehicle.name} studio showcase`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-contain pointer-events-none mix-blend-lighten [mask-image:radial-gradient(ellipse_92%_86%_at_50%_50%,#000_58%,transparent_96%)]"
                  />
                </div>
              </div>

              {/* Studio Turntable Controls */}
              <div className="mt-2 flex items-center justify-between gap-4 border-t border-white/10 pt-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setAngle((prev) => prev - 30)}
                    className="rounded-lg border border-[#FACC15]/40 bg-black/60 px-2.5 py-1 text-xs font-semibold text-white hover:border-[#FACC15] hover:text-[#FDE047] transition-colors"
                  >
                    Rotate -30°
                  </button>
                  <button
                    type="button"
                    onClick={() => setAngle((prev) => prev + 30)}
                    className="rounded-lg border border-[#FACC15]/40 bg-black/60 px-2.5 py-1 text-xs font-semibold text-white hover:border-[#FACC15] hover:text-[#FDE047] transition-colors"
                  >
                    Rotate +30°
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setAngle(0)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-300 hover:text-[#FACC15] transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset
                </button>
              </div>
            </div>
          </div>

          {/* Vehicle Specs & Booking Action */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <p className="text-sm text-neutral-300 leading-relaxed">
                {vehicle.description}
              </p>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-xl bg-black/70 border border-[#FACC15]/30 p-3 flex items-center gap-2.5">
                  <Users className="h-4 w-4 text-[#FACC15] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-neutral-400">Seating</p>
                    <p className="font-bold text-white">{vehicle.passengers}</p>
                  </div>
                </div>

                <div className="rounded-xl bg-black/70 border border-[#FACC15]/30 p-3 flex items-center gap-2.5">
                  <Briefcase className="h-4 w-4 text-[#FACC15] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-neutral-400">Luggage</p>
                    <p className="font-bold text-white">{vehicle.luggage}</p>
                  </div>
                </div>

                <div className="rounded-xl bg-black/70 border border-[#FACC15]/30 p-3 flex items-center gap-2.5 col-span-2">
                  <Snowflake className="h-4 w-4 text-[#FACC15] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-neutral-400">Cabin Climate &amp; Comfort</p>
                    <p className="font-bold text-white">{vehicle.ac}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#FACC15]">
                  Key Highlights
                </h4>
                <ul className="space-y-1.5">
                  {vehicle.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-neutral-200"
                    >
                      <Check
                        className="h-4 w-4 text-[#FACC15] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-3">
              <div className="grid grid-cols-2 gap-2.5 rounded-xl border border-[#FACC15]/35 bg-black/60 p-3 text-center">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                    Ride Booking
                  </span>
                  <p className="mt-0.5 text-base font-extrabold text-[#FACC15]">
                    {vehicle.rateValue}
                    <span className="text-xs font-semibold text-white">
                      {" "}
                      {vehicle.rateUnit}
                    </span>
                  </p>
                </div>
                <div className="border-l border-white/15">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                    Car Rent
                  </span>
                  <p className="mt-0.5 text-base font-extrabold text-[#FACC15]">
                    {vehicle.rentValue ?? "₹2,999"}
                    <span className="text-xs font-semibold text-white">
                      {" "}
                      {vehicle.rentUnit ?? "/day"}
                    </span>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => onBookVehicle(vehicle, "ride")}
                  className="rounded-full bg-gradient-to-b from-[#FEF08A] via-[#FACC15] to-[#EAB308] px-4 py-2.5 text-sm font-extrabold text-black shadow-[0_4px_18px_rgba(250,204,21,0.4)] hover:brightness-105 transition-all"
                >
                  Book a Ride
                </button>
                <button
                  type="button"
                  onClick={() => onBookVehicle(vehicle, "rent")}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#FACC15]/80 bg-black/80 px-4 py-2.5 text-sm font-bold text-white hover:bg-[#FACC15] hover:text-black transition-all"
                >
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  Rent Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
