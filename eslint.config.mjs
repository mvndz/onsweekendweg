"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { FloatingParticles } from "@/components/floating-particles";
import { VoucherCard } from "@/components/voucher-card";
import { IMAGES } from "@/lib/images";

interface HeroProps {
  onUnlock: (code: string) => void;
}

export function Hero({ onUnlock }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-dvh items-center justify-center overflow-hidden"
      aria-label="Welkom"
    >
      {/* Romantische achtergrond met lichte parallax */}
      <motion.div
        className="absolute inset-[-12%] bg-gradient-to-br from-mauve via-rose to-[#9a6b7d]"
        style={{ y: backgroundY }}
      >
        <Image
          src={IMAGES.hero}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/45 via-ink/30 to-ink/60" />
      </motion.div>

      {/* Zachte glow-effecten */}
      <div
        className="absolute -left-32 top-1/4 size-96 rounded-full bg-rose/30 blur-[120px] animate-glow-pulse"
        aria-hidden
      />
      <div
        className="absolute -right-32 bottom-1/4 size-96 rounded-full bg-gold/20 blur-[120px] animate-glow-pulse"
        style={{ animationDelay: "2s" }}
        aria-hidden
      />

      <FloatingParticles />

      <motion.div
        className="relative z-10 flex w-full flex-col items-center px-6 py-20 text-center"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 text-sm font-medium uppercase tracking-[0.4em] text-blush/90"
        >
          Een cadeau, alleen voor jou
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-5xl leading-tight text-white drop-shadow-lg sm:text-6xl lg:text-7xl"
        >
          Happy Birthday{" "}
          <span className="whitespace-nowrap">
            Noëmi <span aria-hidden>❤️</span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl"
        >
          &ldquo;Vandaag krijg je geen gewoon cadeau, maar een avontuur dat we
          samen gaan beleven. Jij mag bepalen waar onze reis begint.&rdquo;
        </motion.p>

        <div className="mt-12 flex w-full justify-center">
          <VoucherCard onUnlock={onUnlock} />
        </div>
      </motion.div>
    </section>
  );
}
