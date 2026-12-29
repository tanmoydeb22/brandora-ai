import { cn } from "@/utils/cn";

interface BrandLogoProps {
  className?: string;
  showWordmark?: boolean;
  inverted?: boolean;
  size?: "sm" | "md" | "lg";
}

export function BrandLogo({
  className,
  showWordmark = true,
  inverted = false,
  size = "md",
}: BrandLogoProps) {
  const iconSizes = {
    sm: "h-7 w-7",
    md: "h-8 w-8",
    lg: "h-10 w-10",
  };
  const textSizes = {
    sm: "text-base",
    md: "text-lg",
    lg: "text-xl",
  };

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <span
        className={cn(
          "relative inline-flex items-center justify-center rounded-[10px] bg-gradient-to-br from-[#635BFF] via-[#8B5CF6] to-[#D946EF] shadow-aura shrink-0",
          iconSizes[size]
        )}
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-[62%] w-[62%]"
          aria-hidden="true"
        >
          <path
            d="M16 3.5L18.9 11.4L26.8 14.3L18.9 17.2L16 25.1L13.1 17.2L5.2 14.3L13.1 11.4L16 3.5Z"
            fill="white"
          />
          <circle cx="24.5" cy="7.5" r="2.2" fill="white" fillOpacity="0.85" />
          <circle cx="8" cy="24" r="1.6" fill="white" fillOpacity="0.65" />
        </svg>
      </span>
      {showWordmark && (
        <span className="flex items-baseline gap-1 font-bold tracking-tight">
          <span
            className={cn(
              textSizes[size],
              inverted ? "text-white" : "text-[#242137] dark:text-white"
            )}
          >
            Brandora
          </span>
          <span
            className={cn(
              textSizes[size],
              "bg-gradient-to-r from-[#635BFF] to-[#D946EF] bg-clip-text text-transparent"
            )}
          >
            AI
          </span>
        </span>
      )}
    </span>
  );
}
