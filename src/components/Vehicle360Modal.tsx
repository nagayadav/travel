"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Briefcase,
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
  onBookVehicle: (vehicle: VehicleItem) => void;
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl rounded-2xl bg-white shadow-2xl overflow-hidden border border-slate-200 max-h-[90vh] overflow-y-auto"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-5 sm:px-7 py-4 bg-surface">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              {vehicle.category} • {vehicle.typicalUse}
            </span>
            <h3
              id="vehicle-modal-title"
              className="font-sans text-lg sm:text-xl font-extrabold text-navy"
            >
              {vehicle.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close vehicle details"
            className="rounded-xl p-2 text-slate-500 hover:bg-slate-200/70 hover:text-navy transition-colors"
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
              className={`relative rounded-2xl border border-amber-400/25 bg-[#090909] overflow-hidden select-none p-4 sm:p-6 ${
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
                  <MoveHorizontal className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                  {prefersReducedMotion
                    ? "Studio Three-Quarter View"
                    : "Drag horizontally for 360° studio view"}
                </span>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-amber-300">
                  {normalizedAngle}°
                </span>
              </div>

              <div className="relative h-56 sm:h-72 w-full flex items-center justify-center">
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
                    className="object-contain pointer-events-none"
                  />
                </div>
              </div>

              {/* Studio Turntable Ring Graphic */}
              <div className="mt-2 flex items-center justify-between gap-4 border-t border-slate-100 pt-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setAngle((prev) => prev - 30)}
                    className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-navy hover:bg-slate-50"
                  >
                    Rotate -30°
                  </button>
                  <button
                    type="button"
                    onClick={() => setAngle((prev) => prev + 30)}
                    className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-navy hover:bg-slate-50"
                  >
                    Rotate +30°
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setAngle(0)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-navy"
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
              <p className="text-sm text-slate-600 leading-relaxed">
                {vehicle.description}
              </p>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-xl bg-surface border border-slate-200/80 p-3 flex items-center gap-2.5">
                  <Users className="h-4 w-4 text-navy shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-slate-400">Seating</p>
                    <p className="font-bold text-navy">{vehicle.passengers}</p>
                  </div>
                </div>

                <div className="rounded-xl bg-surface border border-slate-200/80 p-3 flex items-center gap-2.5">
                  <Briefcase className="h-4 w-4 text-navy shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-slate-400">Luggage</p>
                    <p className="font-bold text-navy">{vehicle.luggage}</p>
                  </div>
                </div>

                <div className="rounded-xl bg-surface border border-slate-200/80 p-3 flex items-center gap-2.5 col-span-2">
                  <Snowflake className="h-4 w-4 text-navy shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-slate-400">Cabin Climate &amp; Comfort</p>
                    <p className="font-bold text-navy">{vehicle.ac}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Key Highlights
                </h4>
                <ul className="space-y-1.5">
                  {vehicle.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <Check
                        className="h-4 w-4 text-amber-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">Indicative Tariff</span>
                <span className="font-bold text-amber-700">
                  {vehicle.tariffNote}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onBookVehicle(vehicle)}
                className="w-full rounded-xl bg-gold px-5 py-3 text-sm font-bold text-navy shadow-md hover:bg-gold-hover transition-colors"
              >
                Book This Car
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
