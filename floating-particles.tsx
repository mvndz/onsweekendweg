"use client";

import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { DURATIONS, type Duration } from "@/lib/trip";
import { cn } from "@/lib/utils";

interface DurationSelectorProps {
  selected: Duration | null;
  onSelect: (duration: Duration) => void;
}

export function DurationSelector({ selected, onSelect }: DurationSelectorProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Kies de verblijfsduur"
      className="mx-auto grid max-w-2xl gap-6 sm:grid-cols-2"
    >
      {DURATIONS.map((duration, index) => {
        const isSelected = selected?.id === duration.id;

        return (
          <motion.button
            key={duration.id}
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={() => onSelect(duration)}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: index * 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -6 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
              "relative overflow-hidden rounded-3xl border bg-white p-8 text-center transition-all duration-500",
              isSelected
                ? "border-gold shadow-glow ring-1 ring-gold"
                : "border-rose/30 shadow-soft hover:border-mauve/50 hover:shadow-lifted"
            )}
          >
            <motion.div
              initial={false}
              animate={{ opacity: isSelected ? 1 : 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 bg-gradient-to-br from-blush/80 via-white to-blush/50"
              aria-hidden
            />

            <div className="relative">
              <motion.span
                initial={false}
                animate={{ scale: isSelected ? 1.15 : 1 }}
                transition={{ type: "spring", stiffness: 320, damping: 18 }}
                className="inline-block text-4xl"
                aria-hidden
              >
                ❤️
              </motion.span>

              <h3 className="mt-4 font-serif text-2xl text-ink">
                {duration.label}
              </h3>
              <p className="mt-1 text-sm text-ink/60">{duration.sublabel}</p>

              <div className="mt-5 flex items-center justify-center gap-5 text-xs font-medium text-ink/50">
                <span className="flex items-center gap-1.5">
                  <Moon className="size-4 text-mauve" aria-hidden />
                  {duration.nights} nachten
                </span>
                <span className="flex items-center gap-1.5">
                  <Sun className="size-4 text-gold" aria-hidden />
                  {duration.days} dagen
                </span>
              </div>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
