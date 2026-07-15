"use client";

import { motion, AnimatePresence } from "framer-motion";
import { addDays, format, startOfToday } from "date-fns";
import { nl } from "date-fns/locale";
import { CalendarHeart, PlaneLanding, PlaneTakeoff } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import type { Duration } from "@/lib/trip";
import { capitalizeFirst } from "@/lib/utils";

interface CalendarPickerProps {
  duration: Duration;
  arrivalDate: Date | null;
  onSelect: (date: Date | null) => void;
}

export function CalendarPicker({
  duration,
  arrivalDate,
  onSelect,
}: CalendarPickerProps) {
  const departureDate = arrivalDate
    ? addDays(arrivalDate, duration.nights)
    : null;

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-3xl border border-rose/30 bg-white p-6 shadow-soft sm:p-8"
      >
        <Calendar
          mode="single"
          selected={arrivalDate ?? undefined}
          onSelect={(date) => onSelect(date ?? null)}
          disabled={{ before: addDays(startOfToday(), 1) }}
          defaultMonth={arrivalDate ?? undefined}
        />
      </motion.div>

      <AnimatePresence mode="wait">
        {arrivalDate && departureDate && (
          <motion.div
            key={arrivalDate.toISOString()}
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 w-full rounded-3xl bg-gradient-to-br from-blush via-white to-blush/60 p-6 shadow-soft"
          >
            <div className="grid gap-4 text-center sm:grid-cols-3">
              <div className="flex flex-col items-center gap-1.5">
                <PlaneTakeoff className="size-5 text-mauve" aria-hidden />
                <p className="text-xs font-medium uppercase tracking-wider text-ink/50">
                  Aankomst
                </p>
                <p className="font-serif text-lg text-ink">
                  {capitalizeFirst(
                    format(arrivalDate, "EEEE d MMMM", { locale: nl })
                  )}
                </p>
              </div>

              <div className="flex flex-col items-center gap-1.5">
                <CalendarHeart className="size-5 text-gold" aria-hidden />
                <p className="text-xs font-medium uppercase tracking-wider text-ink/50">
                  Samen weg
                </p>
                <p className="font-serif text-lg text-ink">
                  {duration.days} dagen
                </p>
              </div>

              <div className="flex flex-col items-center gap-1.5">
                <PlaneLanding className="size-5 text-mauve" aria-hidden />
                <p className="text-xs font-medium uppercase tracking-wider text-ink/50">
                  Vertrek
                </p>
                <p className="font-serif text-lg text-ink">
                  {capitalizeFirst(
                    format(departureDate, "EEEE d MMMM", { locale: nl })
                  )}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
