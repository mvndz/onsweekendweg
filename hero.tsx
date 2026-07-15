"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { EXTRAS } from "@/lib/trip";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

interface ExtrasSelectorProps {
  selected: string[];
  notes: string;
  onToggle: (extraId: string) => void;
  onNotesChange: (notes: string) => void;
}

export function ExtrasSelector({
  selected,
  notes,
  onToggle,
  onNotesChange,
}: ExtrasSelectorProps) {
  return (
    <div className="mx-auto max-w-3xl">
      <div
        role="group"
        aria-label="Kies extra's voor onze reis"
        className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
      >
        {EXTRAS.map((extra, index) => {
          const isSelected = selected.includes(extra.id);

          return (
            <motion.button
              key={extra.id}
              type="button"
              role="checkbox"
              aria-checked={isSelected}
              onClick={() => onToggle(extra.id)}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.5,
                delay: index * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.96 }}
              className={cn(
                "relative flex flex-col items-center gap-2 rounded-2xl border bg-white px-3 py-5 transition-all duration-300",
                isSelected
                  ? "border-gold bg-gradient-to-br from-blush/70 to-white shadow-glow"
                  : "border-rose/30 shadow-soft hover:border-mauve/50 hover:shadow-lifted"
              )}
            >
              <motion.span
                initial={false}
                animate={{
                  scale: isSelected ? 1 : 0,
                  opacity: isSelected ? 1 : 0,
                }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="absolute -right-1.5 -top-1.5 flex size-6 items-center justify-center rounded-full bg-gold text-white shadow-soft"
                aria-hidden
              >
                <Check className="size-3.5" strokeWidth={3} />
              </motion.span>

              <span className="text-3xl" aria-hidden>
                {extra.emoji}
              </span>
              <span
                className={cn(
                  "text-center text-xs font-medium leading-snug transition-colors",
                  isSelected ? "text-mauve" : "text-ink/70"
                )}
              >
                {extra.label}
              </span>
            </motion.button>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="mt-10"
      >
        <label
          htmlFor="trip-notes"
          className="mb-3 block text-center font-serif text-xl text-ink"
        >
          Heb je nog wensen of ideeën? <span aria-hidden>❤️</span>
        </label>
        <Textarea
          id="trip-notes"
          value={notes}
          onChange={(event) => onNotesChange(event.target.value)}
          placeholder="Is er iets wat je altijd al samen hebt willen doen?"
          maxLength={2000}
        />
      </motion.div>
    </div>
  );
}
