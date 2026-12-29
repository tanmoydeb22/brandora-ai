import React, { useRef, useState } from "react";
import { UploadCloud, X, RefreshCw, Image as ImageIcon, AlertCircle } from "lucide-react";
import { cn } from "@/utils/cn";
import { Button } from "@/components/ui/Button";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

interface ImageUploaderProps {
  label?: string;
  value?: string;
  onChange: (previewDataUrl: string, file: File | null) => void;
  maxSizeMb?: number;
  helperText?: string;
  aspect?: "square" | "wide";
  uploadProgress?: number | null;
}

export function ImageUploader({
  label = "Product Image",
  value,
  onChange,
  maxSizeMb = 5,
  helperText,
  aspect = "wide",
  uploadProgress = null,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [localProgress, setLocalProgress] = useState<number | null>(null);

  const validateAndReadFile = (file: File) => {
    setError(null);
    if (!ALLOWED_TYPES.includes(file.type)) {
      setError("Unsupported file type. Please upload a JPEG, PNG, or WebP image.");
      return;
    }
    const maxBytes = maxSizeMb * 1024 * 1024;
    if (file.size > maxBytes) {
      setError(`Image exceeds the ${maxSizeMb} MB size limit. Please choose a smaller file.`);
      return;
    }

    const reader = new FileReader();
    reader.onprogress = (event) => {
      if (event.lengthComputable) {
        setLocalProgress(Math.round((event.loaded / event.total) * 100));
      }
    };
    reader.onloadend = () => {
      setLocalProgress(null);
      if (typeof reader.result === "string") {
        onChange(reader.result, file);
      }
    };
    reader.onerror = () => {
      setLocalProgress(null);
      setError("Could not read the selected image. Please try another file.");
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) validateAndReadFile(file);
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) validateAndReadFile(file);
  };

  const activeProgress = uploadProgress ?? localProgress;

  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-sm font-medium text-[#242137] dark:text-[#ECEAF8]">
          {label}
        </label>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={ALLOWED_TYPES.join(",")}
        onChange={handleFileChange}
        className="hidden"
      />

      {value ? (
        <div className="relative overflow-hidden rounded-card border border-[#E9E6F1] dark:border-[#2A2545] bg-[#171329]">
          <img
            src={value}
            alt={label}
            className={cn(
              "w-full object-cover",
              aspect === "square" ? "h-44" : "h-52"
            )}
          />

          {activeProgress !== null && (
            <div className="absolute inset-0 bg-[#11101C]/75 flex flex-col items-center justify-center gap-2 px-6">
              <div className="w-full max-w-xs h-1.5 rounded-full bg-white/20 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#635BFF] to-[#D946EF] transition-all"
                  style={{ width: `${activeProgress}%` }}
                />
              </div>
              <span className="text-xs font-medium text-white">
                Processing image ({activeProgress}%)
              </span>
            </div>
          )}

          <div className="flex items-center justify-between gap-2 bg-white dark:bg-[#171329] px-3 py-2.5 border-t border-[#E9E6F1] dark:border-[#2A2545]">
            <span className="inline-flex items-center gap-1.5 text-xs text-[#77738B] dark:text-[#A5A0BD]">
              <ImageIcon className="h-3.5 w-3.5 text-[#635BFF]" />
              Image ready
            </span>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => inputRef.current?.click()}
                leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
              >
                Replace
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setError(null);
                  onChange("", null);
                }}
                leftIcon={<X className="h-3.5 w-3.5 text-[#EF4444]" />}
                className="text-[#EF4444] hover:text-[#EF4444] hover:bg-[#EF4444]/10"
              >
                Remove
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          className={cn(
            "flex flex-col items-center justify-center text-center rounded-card border-2 border-dashed px-5 py-8 cursor-pointer transition-all",
            isDragging
              ? "border-[#635BFF] bg-[#635BFF]/5"
              : "border-[#E9E6F1] dark:border-[#2A2545] bg-[#F8F7FC] dark:bg-[#11101C] hover:border-[#635BFF]/50"
          )}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#635BFF]/10 text-[#635BFF] dark:text-[#A8A3FF] mb-3">
            <UploadCloud className="h-5 w-5" />
          </div>
          <p className="text-sm font-medium text-[#242137] dark:text-white">
            Drag &amp; drop an image here, or <span className="text-[#635BFF]">browse</span>
          </p>
          <p className="text-xs text-[#77738B] dark:text-[#A5A0BD] mt-1">
            JPEG, PNG, or WebP · Max {maxSizeMb} MB
          </p>
        </div>
      )}

      {error ? (
        <p className="flex items-center gap-1.5 text-xs text-[#EF4444]">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          {error}
        </p>
      ) : helperText ? (
        <p className="text-xs text-[#77738B] dark:text-[#A5A0BD]">{helperText}</p>
      ) : null}
    </div>
  );
}
