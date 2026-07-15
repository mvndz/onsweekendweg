@import "tailwindcss";

@theme {
  --color-rose: #e8b4b8;
  --color-blush: #f7e8e6;
  --color-mauve: #c08497;
  --color-gold: #d4af37;
  --color-cream: #fcfaf9;
  --color-ink: #2d2d2d;

  --font-sans: var(--font-inter), ui-sans-serif, system-ui, sans-serif;
  --font-serif: var(--font-playfair), ui-serif, Georgia, serif;

  --shadow-soft: 0 8px 30px rgba(45, 45, 45, 0.08);
  --shadow-lifted: 0 20px 60px rgba(45, 45, 45, 0.12);
  --shadow-glow: 0 0 40px rgba(212, 175, 55, 0.25);

  --animate-float: float 7s ease-in-out infinite;
  --animate-float-slow: float 11s ease-in-out infinite;
  --animate-shimmer: shimmer 3s linear infinite;
  --animate-glow-pulse: glow-pulse 4s ease-in-out infinite;

  @keyframes float {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-14px);
    }
  }

  @keyframes shimmer {
    0% {
      background-position: -200% center;
    }
    100% {
      background-position: 200% center;
    }
  }

  @keyframes glow-pulse {
    0%,
    100% {
      opacity: 0.5;
    }
    50% {
      opacity: 1;
    }
  }
}

html {
  scroll-behavior: smooth;
}

::selection {
  background: rgba(232, 180, 184, 0.45);
  color: #2d2d2d;
}

body {
  text-rendering: optimizeLegibility;
}

/* Elegant focus ring for keyboard navigation */
:focus-visible {
  outline: 2px solid #c08497;
  outline-offset: 3px;
  border-radius: 4px;
}

/* Glassmorphism helper */
.glass {
  background: rgba(255, 255, 255, 0.65);
  backdrop-filter: blur(20px) saturate(1.4);
  -webkit-backdrop-filter: blur(20px) saturate(1.4);
  border: 1px solid rgba(255, 255, 255, 0.7);
}

.glass-dark {
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(18px) saturate(1.3);
  -webkit-backdrop-filter: blur(18px) saturate(1.3);
  border: 1px solid rgba(255, 255, 255, 0.25);
}

/* Gold shimmer text */
.text-shimmer {
  background: linear-gradient(
    110deg,
    #d4af37 20%,
    #f5e6b8 40%,
    #d4af37 60%
  );
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: shimmer 3.5s linear infinite;
}

/* Respect reduced motion */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  html {
    scroll-behavior: auto;
  }
}
