"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { STEP_LABELS } from "@/lib/trip";
import { cn } from "@/lib/utils";

interface ProgressStepsProps {
  currentStep: number;
}

export function ProgressSteps({ currentStep }: ProgressStepsProps) {
  return (
    <nav aria-label="Voortgang" className="mx-auto w-full max-w-3xl px-6">
      <ol className="flex items-start justify-between">
        {STEP_LABELS.map((label, index) => {
          const isDone = index < currentStep;
          const isActive = index === currentStep;

          return (
            <li
              key={label}
              className="relative flex flex-1 flex-col items-center"
              aria-current={isActive ? "step" : undefined}
            >
              {index > 0 && (
                <div
                  className="absolute right-1/2 top-5 -z-10 h-0.5 w-full bg-rose/30"
                  aria-hidden
                >
                  <motion.div
                    className="h-full bg-gradient-to-r from-mauve to-gold"
                    initial={false}
                    animate={{ scaleX: isDone || isActive ? 1 : 0 }}
                    style={{ transformOrigin: "left" }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              )}

              <motion.div
                initial={false}
                animate={{
                  scale: isActive ? 1.12 : 1,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className={cn(
                  "flex size-10 items-center justify-center rounded-full border text-sm font-semibold transition-all duration-500",
                  isDone &&
                    "border-transparent bg-gradient-to-br from-mauve to-rose text-white shadow-soft",
                  isActive &&
                    "border-gold bg-white text-mauve shadow-glow",
                  !isDone &&
                    !isActive &&
                    "border-rose/40 bg-white/70 text-ink/35"
                )}
              >
                {isDone ? (
                  <Check className="size-5" aria-hidden />
                ) : (
                  index + 1
                )}
              </motion.div>

              <span
                className={cn(
                  "mt-2.5 hidden text-xs font-medium tracking-wide transition-colors duration-300 sm:block",
                  isActive ? "text-mauve" : isDone ? "text-ink/70" : "text-ink/35"
                )}
              >
                {label}
              </span>
            </li>
          );
        })}
      </ol>

      {/* Actieve staplabel op mobiel */}
      <p className="mt-3 text-center text-sm font-medium text-mauve sm:hidden">
        {STEP_LABELS[currentStep]}
      </p>
    </nav>
  );
}
