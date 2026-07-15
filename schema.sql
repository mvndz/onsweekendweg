"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { addDays, format } from "date-fns";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  EMPTY_SELECTION,
  STEP_LABELS,
  type TripSelection,
} from "@/lib/trip";
import { saveTripRequest } from "@/lib/supabase-service";
import { ProgressSteps } from "@/components/progress-steps";
import { DestinationCards } from "@/components/destination-cards";
import { DurationSelector } from "@/components/duration-selector";
import { CalendarPicker } from "@/components/calendar-picker";
import { ExtrasSelector } from "@/components/extras-selector";
import { SummaryCard } from "@/components/summary-card";
import { Button } from "@/components/ui/button";

const STEP_TITLES = [
  "Kies onze bestemming",
  "Hoe lang blijven we?",
  "Wanneer vertrekken we?",
  "Wat maken we extra bijzonder?",
  "Klopt alles, lief?",
] as const;

const STEP_SUBTITLES = [
  "Waar begint ons avontuur? Kies de stad die jouw hart sneller laat kloppen.",
  "Twee of drie nachten samen — elke dag met jou is een cadeau.",
  "Kies de aankomstdatum, dan reken ik meteen uit wanneer we weer thuis zijn.",
  "Kies alles waar je blij van wordt. Meerdere keuzes mogen natuurlijk.",
  "Kijk alles nog even rustig na en bevestig onze reis.",
] as const;

interface TripPlannerProps {
  voucherCode: string;
  onComplete: (selection: TripSelection) => void;
}

export function TripPlanner({ voucherCode, onComplete }: TripPlannerProps) {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [selection, setSelection] = useState<TripSelection>(EMPTY_SELECTION);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const canContinue =
    (step === 0 && selection.destination !== null) ||
    (step === 1 && selection.duration !== null) ||
    (step === 2 && selection.arrivalDate !== null) ||
    step === 3;

  const goTo = (nextStep: number) => {
    setDirection(nextStep > step ? 1 : -1);
    setStep(nextStep);
    setSaveError(null);
  };

  const toggleExtra = (extraId: string) => {
    setSelection((current) => ({
      ...current,
      extras: current.extras.includes(extraId)
        ? current.extras.filter((id) => id !== extraId)
        : [...current.extras, extraId],
    }));
  };

  const handleConfirm = async () => {
    const { destination, duration, arrivalDate, extras, notes } = selection;
    if (!destination || !duration || !arrivalDate || isSaving) return;

    setIsSaving(true);
    setSaveError(null);

    const result = await saveTripRequest({
      voucher_code: voucherCode,
      destination: destination.name,
      duration: `${duration.label} (${duration.days} dagen)`,
      arrival_date: format(arrivalDate, "yyyy-MM-dd"),
      departure_date: format(addDays(arrivalDate, duration.nights), "yyyy-MM-dd"),
      extras,
      notes: notes.trim(),
    });

    setIsSaving(false);

    if (result.success) {
      onComplete(selection);
    } else {
      setSaveError(result.error ?? "Er ging iets mis. Probeer het opnieuw.");
    }
  };

  return (
    <div className="min-h-dvh bg-gradient-to-b from-cream via-blush/40 to-cream pb-24 pt-16">
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <ProgressSteps currentStep={step} />
      </motion.div>

      <div className="mx-auto mt-14 w-full max-w-5xl px-6">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.section
            key={step}
            custom={direction}
            initial={{ opacity: 0, x: direction * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -60 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            aria-label={STEP_LABELS[step]}
          >
            <header className="mb-10 text-center">
              <h2 className="font-serif text-3xl text-ink sm:text-4xl">
                {STEP_TITLES[step]}
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-ink/60">
                {STEP_SUBTITLES[step]}
              </p>
            </header>

            {step === 0 && (
              <DestinationCards
                selected={selection.destination}
                onSelect={(destination) =>
                  setSelection((current) => ({ ...current, destination }))
                }
              />
            )}

            {step === 1 && (
              <DurationSelector
                selected={selection.duration}
                onSelect={(duration) =>
                  setSelection((current) => ({ ...current, duration }))
                }
              />
            )}

            {step === 2 && selection.duration && (
              <CalendarPicker
                duration={selection.duration}
                arrivalDate={selection.arrivalDate}
                onSelect={(arrivalDate) =>
                  setSelection((current) => ({ ...current, arrivalDate }))
                }
              />
            )}

            {step === 3 && (
              <ExtrasSelector
                selected={selection.extras}
                notes={selection.notes}
                onToggle={toggleExtra}
                onNotesChange={(notes) =>
                  setSelection((current) => ({ ...current, notes }))
                }
              />
            )}

            {step === 4 && (
              <SummaryCard
                selection={selection}
                onConfirm={handleConfirm}
                isSaving={isSaving}
                saveError={saveError}
              />
            )}
          </motion.section>
        </AnimatePresence>

        <div className="mt-14 flex items-center justify-between">
          <div>
            {step > 0 && (
              <Button variant="ghost" onClick={() => goTo(step - 1)}>
                <ArrowLeft className="size-4" aria-hidden />
                Terug
              </Button>
            )}
          </div>

          <div>
            {step < 4 && (
              <Button
                variant="primary"
                onClick={() => goTo(step + 1)}
                disabled={!canContinue}
              >
                Verder
                <ArrowRight className="size-4" aria-hidden />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
