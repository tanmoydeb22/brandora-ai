import { useState } from "react";
import { Check, Copy, Pencil, RefreshCw, Save, Sparkles, X } from "lucide-react";
import type { CampaignSectionKey } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { copyToClipboard } from "@/utils/clipboard";
import { useToast } from "@/contexts/ToastContext";

interface GeneratedContentCardProps {
  sectionKey: CampaignSectionKey;
  title: string;
  value: string | string[];
  isEdited: boolean;
  isSamplePreview?: boolean;
  onSaveEdit: (sectionKey: CampaignSectionKey, nextValue: string | string[]) => void;
  onRegenerateRequest: (sectionKey: CampaignSectionKey, instruction: string) => Promise<void>;
}

export function GeneratedContentCard({
  sectionKey,
  title,
  value,
  isEdited,
  isSamplePreview = false,
  onSaveEdit,
  onRegenerateRequest,
}: GeneratedContentCardProps) {
  const { toast } = useToast();
  const isArray = Array.isArray(value);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<string>(isArray ? value.join("\n") : value);
  const [copied, setCopied] = useState(false);
  const [regenOpen, setRegenOpen] = useState(false);
  const [regenPrompt, setRegenPrompt] = useState("");
  const [regenLoading, setRegenLoading] = useState(false);

  const formattedPlainText = isArray
    ? sectionKey === "hashtags"
      ? value.join(" ")
      : value.map((item, idx) => `${idx + 1}. ${item}`).join("\n")
    : value;

  const handleCopy = async () => {
    const ok = await copyToClipboard(formattedPlainText);
    if (ok) {
      setCopied(true);
      toast({ title: `Copied ${title}`, variant: "success" });
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleStartEdit = () => {
    setDraft(isArray ? value.join("\n") : value);
    setEditing(true);
  };

  const handleSave = () => {
    const nextValue = isArray
      ? draft
          .split(/\n/)
          .map((line) => line.trim())
          .filter(Boolean)
      : draft.trim();
    onSaveEdit(sectionKey, nextValue);
    setEditing(false);
    toast({ title: `Updated ${title}`, variant: "success" });
  };

  const handleRegenerate = async () => {
    setRegenLoading(true);
    try {
      await onRegenerateRequest(sectionKey, regenPrompt.trim());
      setRegenOpen(false);
      setRegenPrompt("");
    } finally {
      setRegenLoading(false);
    }
  };

  return (
    <article className="surface-card p-5 space-y-3.5 print-break-avoid">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-sm font-semibold text-[#242137] dark:text-white">{title}</h3>
          {isEdited ? (
            <Badge variant="success">Edited</Badge>
          ) : isSamplePreview ? (
            <Badge variant="warning">Sample Preview</Badge>
          ) : (
            <Badge variant="brand">
              <Sparkles className="h-3 w-3" />
              AI Generated
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-1.5 no-print">
          {!editing && (
            <>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCopy}
                leftIcon={
                  copied ? (
                    <Check className="h-3.5 w-3.5 text-[#16A34A]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )
                }
              >
                {copied ? "Copied" : "Copy"}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleStartEdit}
                leftIcon={<Pencil className="h-3.5 w-3.5" />}
              >
                Edit
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setRegenOpen((prev) => !prev)}
                leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
              >
                Regenerate
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Inline Regeneration Bar */}
      {regenOpen && (
        <div className="rounded-control border border-[#635BFF]/25 bg-[#F8F7FC] dark:bg-[#11101C] p-3 space-y-2.5 no-print">
          <p className="text-xs font-medium text-[#242137] dark:text-white">
            Refine this section only (optional instruction):
          </p>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={regenPrompt}
              onChange={(e) => setRegenPrompt(e.target.value)}
              placeholder="e.g., Make it shorter, add urgency, or lean warmer in Bangla..."
              className="flex-1 h-9 rounded-control border border-[#E9E6F1] dark:border-[#2A2545] bg-white dark:bg-[#171329] px-3 text-xs text-[#242137] dark:text-white focus:outline-none focus:border-[#635BFF]"
            />
            <div className="flex items-center gap-1.5">
              <Button size="sm" onClick={handleRegenerate} isLoading={regenLoading}>
                Run Regenerate
              </Button>
              <Button variant="outline" size="sm" onClick={() => setRegenOpen(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Body Content / Inline Editor */}
      {editing ? (
        <div className="space-y-3">
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={isArray ? Math.max(4, value.length + 1) : 5}
            className="w-full rounded-control border border-[#635BFF] bg-[#F8F7FC] dark:bg-[#11101C] p-3 text-sm text-[#242137] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#635BFF]/25"
          />
          {isArray && (
            <p className="text-[11px] text-[#77738B]">Put each item on its own line.</p>
          )}
          <div className="flex items-center justify-end gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setEditing(false)}
              leftIcon={<X className="h-3.5 w-3.5" />}
            >
              Cancel
            </Button>
            <Button size="sm" onClick={handleSave} leftIcon={<Save className="h-3.5 w-3.5" />}>
              Save Section
            </Button>
          </div>
        </div>
      ) : isArray ? (
        sectionKey === "hashtags" ? (
          <div className="flex flex-wrap gap-2">
            {value.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-[#635BFF]/10 dark:bg-[#635BFF]/20 px-3 py-1 text-xs font-medium text-[#635BFF] dark:text-[#C4B5FD]"
              >
                {tag}
              </span>
            ))}
          </div>
        ) : (
          <ul className="space-y-2">
            {value.map((item, idx) => (
              <li
                key={`${sectionKey}-${idx}`}
                className="flex items-start gap-2.5 rounded-control bg-[#F8F7FC] dark:bg-[#11101C] px-3.5 py-2.5 text-sm text-[#242137] dark:text-[#ECEAF8] leading-relaxed"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#635BFF]/15 text-[11px] font-bold text-[#635BFF] dark:text-[#C4B5FD] mt-0.5">
                  {idx + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )
      ) : (
        <p className="text-sm leading-relaxed text-[#242137] dark:text-[#ECEAF8] whitespace-pre-line">
          {value}
        </p>
      )}
    </article>
  );
}
