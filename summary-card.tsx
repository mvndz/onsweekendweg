import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type = "text", ...props }, ref) => (
  <input
    ref={ref}
    type={type}
    className={cn(
      "h-13 w-full rounded-2xl border border-rose/40 bg-white/80 px-5 py-3 text-center text-lg tracking-[0.25em] text-ink shadow-soft transition-all duration-300 placeholder:tracking-[0.25em] placeholder:text-ink/30 focus:border-mauve focus:shadow-glow focus:outline-none",
      className
    )}
    {...props}
  />
));
Input.displayName = "Input";

export { Input };
