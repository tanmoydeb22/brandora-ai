import React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/utils/cn";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      disabled,
      leftIcon,
      rightIcon,
      children,
      type = "button",
      ...props
    },
    ref
  ) => {
    const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
      primary:
        "bg-gradient-to-r from-[#635BFF] to-[#8B5CF6] text-white shadow-aura hover:brightness-105 active:brightness-95 border border-transparent",
      secondary:
        "bg-[#171329] text-white hover:bg-[#241E40] dark:bg-white dark:text-[#171329] dark:hover:bg-[#F3F2FA] border border-transparent",
      outline:
        "bg-white dark:bg-[#171329] text-[#242137] dark:text-white border border-[#E9E6F1] dark:border-[#2A2545] hover:border-[#635BFF]/50 hover:bg-[#F8F7FC] dark:hover:bg-[#211B3B]",
      ghost:
        "bg-transparent text-[#242137] dark:text-[#E8E6F5] hover:bg-[#635BFF]/10 hover:text-[#635BFF] dark:hover:text-white border border-transparent",
      danger:
        "bg-[#EF4444] text-white hover:bg-[#DC2626] border border-transparent shadow-sm",
    };

    const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
      sm: "h-9 px-3.5 text-xs font-medium rounded-control gap-1.5",
      md: "h-10 px-4 text-sm font-semibold rounded-control gap-2",
      lg: "h-12 px-6 text-sm font-semibold rounded-[10px] gap-2",
    };

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || isLoading}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#11101C] disabled:opacity-55 disabled:cursor-not-allowed",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {isLoading ? <Loader2 className="h-4 w-4 animate-spin shrink-0" /> : leftIcon}
        {children}
        {!isLoading && rightIcon}
      </button>
    );
  }
);

Button.displayName = "Button";
