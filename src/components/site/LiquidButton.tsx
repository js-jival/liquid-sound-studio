import type { ButtonHTMLAttributes } from "react";
export function liquidClass(variant: "primary" | "glass" = "primary") {
  return `btn-liquid inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-transform active:scale-95 disabled:opacity-50 ${
    variant === "primary" ? "bg-gradient-primary text-primary-foreground shadow-glow" : "glass text-foreground"}`;
}
export function LiquidButton({ variant, className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "glass" }) {
  return <button {...props} className={`${liquidClass(variant)} ${className}`} />;
}
