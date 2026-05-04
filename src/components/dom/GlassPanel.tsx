import { cn } from "@/lib/utils";
import { forwardRef, HTMLAttributes } from "react";

interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "strong";
  glow?: "none" | "primary" | "cyan";
}

export const GlassPanel = forwardRef<HTMLDivElement, GlassPanelProps>(
  ({ className, variant = "default", glow = "none", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-2xl",
          variant === "strong" ? "glass-strong" : "glass",
          glow === "primary" && "glow-primary",
          glow === "cyan" && "glow-cyan",
          className,
        )}
        {...props}
      />
    );
  },
);
GlassPanel.displayName = "GlassPanel";
