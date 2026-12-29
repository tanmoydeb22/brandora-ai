import React, { createContext, useCallback, useContext, useState } from "react";
import { AlertCircle, CheckCircle2, Info, X, AlertTriangle } from "lucide-react";
import { cn } from "@/utils/cn";

export type ToastVariant = "success" | "error" | "warning" | "info";

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant: ToastVariant;
}

interface ToastContextValue {
  toast: (options: Omit<ToastItem, "id">) => void;
  dismiss: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toast = useCallback(
    (options: Omit<ToastItem, "id">) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { ...options, id }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 4200);
    },
    []
  );

  const variantIcon = {
    success: <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0 mt-0.5" />,
    error: <AlertCircle className="h-4 w-4 text-[#EF4444] shrink-0 mt-0.5" />,
    warning: <AlertTriangle className="h-4 w-4 text-[#F59E0B] shrink-0 mt-0.5" />,
    info: <Info className="h-4 w-4 text-[#635BFF] shrink-0 mt-0.5" />,
  };

  return (
    <ToastContext.Provider value={{ toast, dismiss }}>
      {children}
      <div
        aria-live="polite"
        className="fixed bottom-4 right-4 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2rem)] pointer-events-none no-print"
      >
        {toasts.map((item) => (
          <div
            key={item.id}
            className={cn(
              "pointer-events-auto flex items-start gap-3 rounded-card border bg-white dark:bg-[#171329] p-3.5 shadow-card-hover transition-all",
              item.variant === "error"
                ? "border-[#EF4444]/40"
                : item.variant === "warning"
                  ? "border-[#F59E0B]/40"
                  : item.variant === "success"
                    ? "border-[#16A34A]/40"
                    : "border-[#E9E6F1] dark:border-[#2A2545]"
            )}
          >
            {variantIcon[item.variant]}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-[#242137] dark:text-white">{item.title}</p>
              {item.description && (
                <p className="text-xs text-[#77738B] dark:text-[#A5A0BD] mt-0.5 leading-relaxed">
                  {item.description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismiss(item.id)}
              aria-label="Dismiss notification"
              className="text-[#77738B] hover:text-[#242137] dark:hover:text-white p-0.5 rounded"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside ToastProvider");
  return ctx;
}
