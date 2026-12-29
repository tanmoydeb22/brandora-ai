import React from "react";
import { cn } from "@/utils/cn";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-control bg-[#ECE9F6] dark:bg-[#231E3D]",
        className
      )}
    />
  );
}

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "surface-card flex flex-col items-center justify-center text-center px-6 py-14",
        className
      )}
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-feature bg-gradient-to-br from-[#635BFF]/15 via-[#8B5CF6]/15 to-[#D946EF]/15 text-[#635BFF] dark:text-[#A8A3FF] mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-[#242137] dark:text-white">{title}</h3>
      <p className="text-sm text-[#77738B] dark:text-[#A5A0BD] max-w-md mt-1.5 leading-relaxed">
        {description}
      </p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
