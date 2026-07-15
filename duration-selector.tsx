import * as React from "react";
import { cn } from "@/lib/utils";

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "min-h-32 w-full resize-y rounded-2xl border border-rose/40 bg-white/80 px-5 py-4 text-base text-ink shadow-soft transition-all duration-300 placeholder:text-ink/35 focus:border-mauve focus:shadow-glow focus:outline-none",
      className
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";

export { Textarea };
