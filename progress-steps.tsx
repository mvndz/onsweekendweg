"use client";

import { motion, AnimatePresence } from "framer-motion";
import { addDays, format } from "date-fns";
import { nl } from "date-fns/locale";
import {
  CalendarHeart,
  Heart,
  Loader2,
  MapPin,
  MessageCircleHeart,
  Moon,
  Sparkles,
} from "lucide-react";
import { EXTRAS, type TripSelection } from "@/lib/trip";
import { Button } from "@/components/ui/button";
import { capitalizeFirst } from "@/lib/utils";

interface SummaryCardProps {
  selection: TripSelection;
  onConfirm?: () => void;
  isSaving?: boolean;
  saveError?: string | null;
  readOnly?: boolean;
}

export function SummaryCard({
  selection,
  onConfirm,
  isSaving = false,
  saveError = null,
  readOnly = false,
}: SummaryCardProps) {
  const { destination, duration, arrivalDate, extras, notes } = selection;

  if (!destination || !duration || !arrivalDate) {
    return null;
  }

  const departureDate = addDays(arrivalDate, duration.nights);
  const selectedExtras = EXTRAS.filter((extra) => extras.includes(extra.id));

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto w-full max-w-2xl"
    >
      <div className="overflow-hidden rounded-3xl bg-white shadow-lifted">
        <div className="bg-gradient-to-r from-mauve via-rose to-mauve px-8 py-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-white/85">
            Onze reis in het kort
          </p>
          <h3 className="mt-1.5 font-serif text-3xl text-white">
            {destination.flag} {destination.name}
          </h3>
        </div>

        <dl className="divide-y divide-blush px-8">
          <SummaryRow
            icon={<MapPin className="size-5 text-mauve" aria-hidden />}
            label="Bestemming"
          >
            {destination.name} — &ldquo;{destination.tagline}&rdquo;
          </SummaryRow>

          <SummaryRow
            icon={<Moon className="size-5 text-mauve" aria-hidden />}
            label="Verblijfsduur"
          >
            {duration.label} ({duration.days} dagen)
          </SummaryRow>

          <SummaryRow
            icon={<CalendarHeart className="size-5 text-mauve" aria-hidden />}
            label="Aankomst"
          >
            {capitalizeFirst(
              format(arrivalDate, "EEEE d MMMM yyyy", { locale: nl })
            )}
          </SummaryRow>

          <SummaryRow
            icon={<CalendarHeart className="size-5 text-gold" aria-hidden />}
            label="Vertrek"
          >
            {capitalizeFirst(
              format(departureDate, "EEEE d MMMM yyyy", { locale: nl })
            )}
          </SummaryRow>

          <SummaryRow
            icon={<Sparkles className="size-5 text-gold" aria-hidden />}
            label="Extra's"
          >
            {selectedExtras.length > 0 ? (
              <span className="flex flex-wrap gap-2">
                {selectedExtras.map((extra) => (
                  <span
                    key={extra.id}
                    className="inline-flex items-center gap-1.5 rounded-full bg-blush px-3 py-1 text-sm text-ink/80"
                  >
                    <span aria-hidden>{extra.emoji}</span>
                    {extra.label}
                  </span>
                ))}
              </span>
            ) : (
              <span className="text-ink/50">
                Geen extra&apos;s — gewoon samen zijn is genoeg
              </span>
            )}
          </SummaryRow>

          <SummaryRow
            icon={
              <MessageCircleHeart className="size-5 text-mauve" aria-hidden />
            }
            label="Opmerkingen"
          >
            {notes.trim() ? (
              <span className="italic">&ldquo;{notes.trim()}&rdquo;</span>
            ) : (
              <span className="text-ink/50">Geen opmerkingen</span>
            )}
          </SummaryRow>
        </dl>

        {!readOnly && (
          <div className="px-8 pb-8 pt-2">
            <AnimatePresence>
              {saveError && (
                <motion.p
                  role="alert"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-4 overflow-hidden rounded-2xl bg-rose/15 px-5 py-3 text-center text-sm text-mauve"
                >
                  {saveError}
                </motion.p>
              )}
            </AnimatePresence>

            <Button
              variant="primary"
              size="lg"
              className="w-full"
              onClick={onConfirm}
              disabled={isSaving}
              aria-busy={isSaving}
            >
              {isSaving ? (
                <>
                  <Loader2 className="size-5 animate-spin" aria-hidden />
                  Een momentje…
                </>
              ) : (
                <>
                  <Heart className="size-5 fill-current" aria-hidden />
                  Bevestig onze reis
                </>
              )}
            </Button>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function SummaryRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4 py-5">
      <div className="mt-0.5 shrink-0">{icon}</div>
      <div className="min-w-0">
        <dt className="text-xs font-semibold uppercase tracking-wider text-ink/45">
          {label}
        </dt>
        <dd className="mt-1 text-base leading-relaxed text-ink">{children}</dd>
      </div>
    </div>
  );
}
