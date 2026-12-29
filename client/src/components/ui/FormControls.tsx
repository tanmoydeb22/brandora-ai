import React from "react";
import { cn } from "@/utils/cn";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  rightSlot?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, helperText, error, rightSlot, id, ...props }, ref) => {
    const inputId = id || props.name;
    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-[#242137] dark:text-[#ECEAF8]"
          >
            {label}
          </label>
        )}
        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            className={cn(
              "w-full h-10 rounded-control border bg-white dark:bg-[#11101C] px-3.5 text-sm text-[#242137] dark:text-white placeholder:text-[#77738B]/80 transition-colors focus:outline-none focus:ring-2 focus:ring-[#635BFF]/25 focus:border-[#635BFF]",
              error
                ? "border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/20"
                : "border-[#E9E6F1] dark:border-[#2A2545]",
              rightSlot && "pr-10",
              className
            )}
            {...props}
          />
          {rightSlot && (
            <div className="absolute inset-y-0 right-2.5 flex items-center">{rightSlot}</div>
          )}
        </div>
        {error ? (
          <p className="text-xs text-[#EF4444]">{error}</p>
        ) : helperText ? (
          <p className="text-xs text-[#77738B] dark:text-[#A5A0BD]">{helperText}</p>
        ) : null}
      </div>
    );
  }
);
Input.displayName = "Input";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, helperText, error, id, rows = 4, ...props }, ref) => {
    const inputId = id || props.name;
    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-[#242137] dark:text-[#ECEAF8]"
          >
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={inputId}
          rows={rows}
          className={cn(
            "w-full rounded-control border bg-white dark:bg-[#11101C] px-3.5 py-2.5 text-sm text-[#242137] dark:text-white placeholder:text-[#77738B]/80 transition-colors focus:outline-none focus:ring-2 focus:ring-[#635BFF]/25 focus:border-[#635BFF] resize-y",
            error
              ? "border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/20"
              : "border-[#E9E6F1] dark:border-[#2A2545]",
            className
          )}
          {...props}
        />
        {error ? (
          <p className="text-xs text-[#EF4444]">{error}</p>
        ) : helperText ? (
          <p className="text-xs text-[#77738B] dark:text-[#A5A0BD]">{helperText}</p>
        ) : null}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";

export interface SelectOption {
  label: string;
  value: string;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  helperText?: string;
  error?: string;
  options: SelectOption[];
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, helperText, error, options, id, ...props }, ref) => {
    const inputId = id || props.name;
    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-[#242137] dark:text-[#ECEAF8]"
          >
            {label}
          </label>
        )}
        <select
          ref={ref}
          id={inputId}
          className={cn(
            "w-full h-10 rounded-control border bg-white dark:bg-[#11101C] px-3 text-sm text-[#242137] dark:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#635BFF]/25 focus:border-[#635BFF]",
            error
              ? "border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/20"
              : "border-[#E9E6F1] dark:border-[#2A2545]",
            className
          )}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {error ? (
          <p className="text-xs text-[#EF4444]">{error}</p>
        ) : helperText ? (
          <p className="text-xs text-[#77738B] dark:text-[#A5A0BD]">{helperText}</p>
        ) : null}
      </div>
    );
  }
);
Select.displayName = "Select";
