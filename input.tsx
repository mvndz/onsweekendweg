import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-300 disabled:pointer-events-none disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mauve active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-r from-mauve via-rose to-mauve bg-[length:200%_auto] text-white shadow-lifted hover:bg-right hover:shadow-glow",
        gold: "bg-gradient-to-r from-gold via-[#e8cc6a] to-gold bg-[length:200%_auto] text-white shadow-lifted hover:bg-right hover:shadow-glow",
        ghost:
          "bg-transparent text-mauve hover:bg-blush/60 border border-transparent hover:border-rose/40",
        outline:
          "border border-rose/50 bg-white/60 text-ink backdrop-blur-sm hover:border-mauve hover:bg-blush/40",
      },
      size: {
        default: "h-12 px-8 text-base",
        lg: "h-14 px-10 text-lg",
        sm: "h-10 px-5 text-sm",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
);
Button.displayName = "Button";

export { Button, buttonVariants };
