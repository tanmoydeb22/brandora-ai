import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { cn } from "@/utils/cn";

const DEFAULT_MESSAGES = [
  "Analyzing your product...",
  "Understanding your brand...",
  "Creating campaign ideas...",
  "Writing platform-specific content...",
  "Preparing your marketing package...",
];

interface AIStatusIndicatorProps {
  active: boolean;
  messages?: string[];
  className?: string;
}

/**
 * Displays honest, real loading state with meaningful rotating status labels.
 * Never displays fake percentage progress bars.
 */
export function AIStatusIndicator({
  active,
  messages = DEFAULT_MESSAGES,
  className,
}: AIStatusIndicatorProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!active) {
      setIndex(0);
      return;
    }
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [active, messages.length]);

  if (!active) return null;

  return (
    <div className={cn("flex flex-col items-center text-center gap-4", className)}>
      <div className="relative flex h-16 w-16 items-center justify-center">
        <span className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#635BFF] via-[#8B5CF6] to-[#D946EF] opacity-30 animate-ping" />
        <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-[#635BFF] via-[#8B5CF6] to-[#D946EF] text-white shadow-aura">
          <Sparkles className="h-6 w-6 animate-pulse" />
        </span>
      </div>
      <div className="space-y-1">
        <p className="text-base font-semibold text-white">{messages[index]}</p>
        <p className="text-xs text-[#C4BFE0]">
          Waiting for response — no simulated progress percentages.
        </p>
      </div>
    </div>
  );
}
