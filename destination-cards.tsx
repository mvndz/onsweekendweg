"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SummaryCard } from "@/components/summary-card";
import type { TripSelection } from "@/lib/trip";

const GOLD_COLORS = ["#d4af37", "#f5e6b8", "#e8cc6a"];
const ROSE_COLORS = ["#e8b4b8", "#c08497", "#f7e8e6"];

interface SuccessAnimationProps {
  selection: TripSelection;
}

export function SuccessAnimation({ selection }: SuccessAnimationProps) {
  const [showCard, setShowCard] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const hasCelebrated = useRef(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // De succeskaart verschijnt altijd, ook als confetti niet beschikbaar is.
    const reveal = setTimeout(
      () => setShowCard(true),
      prefersReducedMotion ? 0 : 2800
    );

    // De viering zelf vuurt precies één keer (StrictMode-proof). De
    // confetti-timers worden bewust niet opgeruimd: ze tekenen op een
    // globale canvas en zijn na een paar seconden klaar.
    if (!prefersReducedMotion && !hasCelebrated.current) {
      hasCelebrated.current = true;

      try {
        const heart = confetti.shapeFromText({ text: "❤️", scalar: 2 });
        const sparkle = confetti.shapeFromText({ text: "✨", scalar: 2 });

        // Openingssalvo: confetti vanuit beide zijkanten
        confetti({
          particleCount: 90,
          angle: 60,
          spread: 65,
          origin: { x: 0, y: 0.65 },
          colors: [...GOLD_COLORS, ...ROSE_COLORS],
        });
        confetti({
          particleCount: 90,
          angle: 120,
          spread: 65,
          origin: { x: 1, y: 0.65 },
          colors: [...GOLD_COLORS, ...ROSE_COLORS],
        });

        // Zwevende hartjes
        setTimeout(() => {
          confetti({
            particleCount: 24,
            spread: 100,
            origin: { x: 0.5, y: 0.6 },
            shapes: [heart],
            scalar: 2,
            gravity: 0.45,
            drift: 0.2,
            ticks: 260,
          });
        }, 350);

        // Sparkles
        setTimeout(() => {
          confetti({
            particleCount: 30,
            spread: 130,
            origin: { x: 0.5, y: 0.45 },
            shapes: [sparkle],
            scalar: 1.6,
            gravity: 0.35,
            ticks: 240,
          });
        }, 700);

        // Gouden lichtdeeltjes die zacht neerdwarrelen
        setTimeout(() => {
          confetti({
            particleCount: 70,
            spread: 160,
            startVelocity: 22,
            origin: { x: 0.5, y: 0.25 },
            colors: GOLD_COLORS,
            scalar: 0.8,
            gravity: 0.4,
            ticks: 320,
          });
        }, 1000);

        // Kleine vuurwerk-bursts op willekeurige plekken
        [1400, 1750, 2100, 2450].forEach((delay, index) => {
          setTimeout(() => {
            confetti({
              particleCount: 45,
              spread: 360,
              startVelocity: 28,
              origin: {
                x: 0.2 + Math.random() * 0.6,
                y: 0.25 + Math.random() * 0.3,
              },
              colors: index % 2 === 0 ? GOLD_COLORS : ROSE_COLORS,
              scalar: 0.9,
              ticks: 200,
            });
          }, delay);
        });
      } catch {
        // Confetti is puur decoratief; een fout mag de ervaring nooit breken.
      }
    }

    return () => clearTimeout(reveal);
  }, []);

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-6 py-20">
      <AnimatePresence>
        {showCard && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-xl"
          >
            <div className="overflow-hidden rounded-3xl bg-white text-center shadow-lifted">
              <div className="bg-gradient-to-br from-mauve via-rose to-gold px-8 py-12">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 16,
                    delay: 0.3,
                  }}
                  className="mx-auto flex size-20 items-center justify-center rounded-full bg-white/25 backdrop-blur-sm"
                >
                  <Heart
                    className="size-10 fill-white text-white animate-float"
                    aria-hidden
                  />
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="mt-6 font-serif text-3xl text-white sm:text-4xl"
                >
                  Onze reis is officieel gepland{" "}
                  <span aria-hidden>❤️</span>
                </motion.h2>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="px-8 py-10 sm:px-12"
              >
                <p className="text-lg leading-relaxed text-ink/75">
                  &ldquo;Ik kan niet wachten om samen nieuwe herinneringen te
                  maken. Dankjewel dat je dit avontuur samen met mij wilt
                  beleven. Ik hou van je ❤️&rdquo;
                </p>

                <Button
                  variant="outline"
                  className="mt-8"
                  onClick={() => setShowSummary((visible) => !visible)}
                  aria-expanded={showSummary}
                >
                  Bekijk onze keuze nog één keer
                </Button>
              </motion.div>
            </div>

            <AnimatePresence>
              {showSummary && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: "auto", marginTop: 32 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <SummaryCard selection={selection} readOnly />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
