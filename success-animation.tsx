"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

interface Particle {
  id: number;
  left: number;
  size: number;
  delay: number;
  duration: number;
  drift: number;
  golden: boolean;
}

/**
 * Deterministische pseudo-random generator (mulberry32), zodat server en
 * client exact dezelfde deeltjes renderen — geen hydration-mismatch.
 */
function mulberry32(seed: number) {
  let state = seed;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function generateParticles(count: number): Particle[] {
  const random = mulberry32(20260715);
  return Array.from({ length: count }, (_, id) => ({
    id,
    left: random() * 100,
    size: 3 + random() * 5,
    delay: random() * 12,
    duration: 14 + random() * 14,
    drift: -30 + random() * 60,
    golden: random() > 0.55,
  }));
}

/** Subtiel zwevende licht-deeltjes voor de hero. */
export function FloatingParticles({ count = 22 }: { count?: number }) {
  const particles = useMemo(() => generateParticles(count), [count]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: `${particle.left}%`,
            width: particle.size,
            height: particle.size,
            background: particle.golden
              ? "radial-gradient(circle, rgba(212,175,55,0.9), rgba(212,175,55,0))"
              : "radial-gradient(circle, rgba(255,255,255,0.95), rgba(255,255,255,0))",
            boxShadow: particle.golden
              ? "0 0 8px rgba(212,175,55,0.6)"
              : "0 0 6px rgba(255,255,255,0.5)",
          }}
          initial={{ y: "105vh", opacity: 0 }}
          animate={{
            y: "-10vh",
            x: [0, particle.drift, 0],
            opacity: [0, 0.9, 0.9, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "linear",
            x: {
              duration: particle.duration / 2,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            },
          }}
        />
      ))}
    </div>
  );
}
