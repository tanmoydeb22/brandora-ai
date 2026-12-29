import React from "react";
import { cn } from "@/utils/cn";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "brand" | "violet" | "magenta" | "success" | "warning" | "error" | "neutral" | "dark";
}

export function Badge({ className, variant = "neutral", ...props }: BadgeProps) {
  const styles: Record<NonNullable<BadgeProps["variant"]>, string> = {
    brand: "bg-[#635BFF]/10 text-[#635BFF] border-[#635BFF]/20 dark:bg-[#635BFF]/20 dark:text-[#A8A3FF]",
    violet: "bg-[#8B5CF6]/10 text-[#7C3AED] border-[#8B5CF6]/20 dark:bg-[#8B5CF6]/20 dark:text-[#C4B5FD]",
    magenta: "bg-[#D946EF]/10 text-[#C026D3] border-[#D946EF]/20 dark:bg-[#D946EF]/20 dark:text-[#F0ABFC]",
    success: "bg-[#16A34A]/10 text-[#15803D] border-[#16A34A]/20 dark:bg-[#16A34A]/20 dark:text-[#86EFAC]",
    warning: "bg-[#F59E0B]/10 text-[#B45309] border-[#F59E0B]/25 dark:bg-[#F59E0B]/20 dark:text-[#FCD34D]",
    error: "bg-[#EF4444]/10 text-[#DC2626] border-[#EF4444]/20 dark:bg-[#EF4444]/20 dark:text-[#FCA5A5]",
    neutral:
      "bg-[#F3F1FA] text-[#5B5670] border-[#E9E6F1] dark:bg-[#231E3D] dark:text-[#C4BFE0] dark:border-[#2F2A4D]",
    dark: "bg-white/10 text-white/90 border-white/15",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        styles[variant],
        className
      )}
      {...props}
    />
  );
}
