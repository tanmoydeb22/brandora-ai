import { useState } from "react";
import { Copy, Check, Sparkles } from "lucide-react";
import { PREVIEW_CAMPAIGN_CONTENT, PREVIEW_IMAGES } from "@/data/previewData";
import { copyToClipboard } from "@/utils/clipboard";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/utils/cn";

type PreviewTab = "facebook" | "instagram" | "brief";

export function LandingCampaignPreview() {
  const [activeTab, setActiveTab] = useState<PreviewTab>("facebook");
  const [copied, setCopied] = useState(false);

  const tabData: Record<PreviewTab, { label: string; title: string; body: string }> = {
    facebook: {
      label: "Facebook Ad Copy",
      title: "Facebook Conversion Ad (Bilingual Bangla + English)",
      body: PREVIEW_CAMPAIGN_CONTENT.facebookAdCopy,
    },
    instagram: {
      label: "Instagram Caption",
      title: "Instagram Feed & Carousel Caption",
      body: `${PREVIEW_CAMPAIGN_CONTENT.instagramCaption}\n\n${PREVIEW_CAMPAIGN_CONTENT.hashtags.join(" ")}`,
    },
    brief: {
      label: "Creative Brief",
      title: "Creative Brief & Visual Direction",
      body: `${PREVIEW_CAMPAIGN_CONTENT.creativeBrief}\n\nVisual Direction:\n${PREVIEW_CAMPAIGN_CONTENT.visualDirection}`,
    },
  };

  const handleCopy = async () => {
    const ok = await copyToClipboard(tabData[activeTab].body);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="rounded-hero surface-dark-creative p-5 sm:p-8 shadow-2xl">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left: Product Summary */}
        <div className="lg:w-80 shrink-0 space-y-4">
          <div className="overflow-hidden rounded-feature border border-white/10 bg-[#11101C]">
            <img
              src={PREVIEW_IMAGES.jamdaniDress}
              alt="Sample Product Preview"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
          <div className="rounded-card border border-white/10 bg-white/[0.04] p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <Badge variant="dark">Visual Preview</Badge>
              <span className="text-xs font-semibold text-[#C4B5FD]">৳3,450 BDT</span>
            </div>
            <h4 className="text-sm font-semibold text-white">
              Pastel Violet Handloom Jamdani Midi Dress
            </h4>
            <p className="text-xs text-[#B8B3CF] leading-relaxed">
              Objective: Sales Conversion · Tone: Friendly · Language: Bilingual Bangla + English
            </p>
            <div className="pt-2 border-t border-white/10">
              <span className="text-[11px] uppercase tracking-wider text-[#A5A0BD]">Tagline</span>
              <p className="text-sm font-semibold text-[#F0ABFC] mt-0.5">
                “{PREVIEW_CAMPAIGN_CONTENT.tagline}”
              </p>
            </div>
          </div>
        </div>

        {/* Right: Interactive Campaign Output */}
        <div className="flex-1 min-w-0 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C4B5FD] mb-1">
                <Sparkles className="h-3.5 w-3.5 text-[#D946EF]" />
                Generated Campaign Headline
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight">
                {PREVIEW_CAMPAIGN_CONTENT.campaignTitle}
              </h3>
            </div>
          </div>

          {/* Headlines Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {PREVIEW_CAMPAIGN_CONTENT.headlines.slice(0, 2).map((headline) => (
              <div
                key={headline}
                className="rounded-card border border-white/10 bg-white/[0.05] p-3.5"
              >
                <span className="text-[10px] uppercase tracking-wider text-[#A5A0BD]">
                  Ad Headline
                </span>
                <p className="text-sm font-medium text-white mt-1 leading-snug">{headline}</p>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="rounded-feature border border-white/10 bg-[#11101C]/80 overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
              <div className="flex flex-wrap gap-1.5">
                {(Object.keys(tabData) as PreviewTab[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveTab(key)}
                    className={cn(
                      "rounded-control px-3 py-1.5 text-xs font-medium transition-colors",
                      activeTab === key
                        ? "bg-gradient-to-r from-[#635BFF] to-[#8B5CF6] text-white"
                        : "text-[#B8B3CF] hover:bg-white/10 hover:text-white"
                    )}
                  >
                    {tabData[key].label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-control border border-white/15 px-2.5 py-1 text-xs font-medium text-[#DDD9EE] hover:bg-white/10 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#16A34A]" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" /> Copy Sample
                  </>
                )}
              </button>
            </div>
            <div className="p-5 space-y-2">
              <p className="text-xs font-semibold text-[#C4B5FD]">{tabData[activeTab].title}</p>
              <p className="text-sm leading-relaxed text-[#E7E4F5] whitespace-pre-line">
                {tabData[activeTab].body}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
