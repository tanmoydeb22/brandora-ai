import { useState } from "react";
import {
  Check,
  Copy,
  Download,
  FileText,
  Printer,
  Save,
  CopyPlus,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Palette,
  Package,
} from "lucide-react";
import type { BrandProfile, Campaign, CampaignSectionKey, Product } from "@/types";
import { ALL_CAMPAIGN_SECTIONS } from "@/data/previewData";
import { GeneratedContentCard } from "@/components/campaign/GeneratedContentCard";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { copyToClipboard } from "@/utils/clipboard";
import {
  downloadCampaignPdf,
  downloadCampaignTxt,
  formatCampaignAsText,
} from "@/utils/exportCampaign";
import { formatCurrency } from "@/utils/formatters";
import { useToast } from "@/contexts/ToastContext";
import { cn } from "@/utils/cn";

type SectionTab = "All" | "Core" | "Social & Ads" | "Creative & Strategy";

interface CampaignResultsWorkspaceProps {
  campaign: Campaign;
  product?: Product | null;
  brand?: BrandProfile | null;
  isSaved: boolean;
  onUpdateSection: (key: CampaignSectionKey, nextValue: string | string[]) => void;
  onRegenerateSection: (key: CampaignSectionKey, instruction: string) => Promise<void>;
  onSaveCampaign: () => void;
  onDuplicateCampaign?: () => void;
  onNewCampaign?: () => void;
}

export function CampaignResultsWorkspace({
  campaign,
  product,
  brand,
  isSaved,
  onUpdateSection,
  onRegenerateSection,
  onSaveCampaign,
  onDuplicateCampaign,
  onNewCampaign,
}: CampaignResultsWorkspaceProps) {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<SectionTab>("All");
  const [copiedAll, setCopiedAll] = useState(false);
  const [mobileContextOpen, setMobileContextOpen] = useState(false);

  const selectedSet = new Set(campaign.campaignSettings.selectedSections);
  const visibleSections = ALL_CAMPAIGN_SECTIONS.filter((sec) => {
    const isSelected = selectedSet.size === 0 || selectedSet.has(sec.key);
    const matchesTab = activeTab === "All" || sec.group === activeTab;
    return isSelected && matchesTab;
  });

  const handleCopyAll = async () => {
    const ok = await copyToClipboard(formatCampaignAsText(campaign, product));
    if (ok) {
      setCopiedAll(true);
      toast({ title: "Entire campaign copied to clipboard", variant: "success" });
      window.setTimeout(() => setCopiedAll(false), 2000);
    }
  };

  const handleDownloadTxt = () => {
    downloadCampaignTxt(campaign, product);
    toast({ title: "Downloaded campaign TXT file", variant: "success" });
  };

  const handleDownloadPdf = async () => {
    await downloadCampaignPdf(campaign, product);
    toast({ title: "Downloaded branded Brandora AI PDF", variant: "success" });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Top Action Toolbar */}
      <div className="surface-card p-4 sm:p-5 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 no-print">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg sm:text-xl font-bold text-[#242137] dark:text-white truncate">
              {campaign.campaignName}
            </h2>
            {isSaved ? (
              <Badge variant="success">Saved Campaign</Badge>
            ) : (
              <Badge variant="warning">Unsaved Draft</Badge>
            )}
          </div>
          <p className="text-xs text-[#77738B] dark:text-[#A5A0BD]">
            {campaign.platform} · {campaign.campaignObjective} · {campaign.language} ·{" "}
            {campaign.brandTone} Tone
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button onClick={onSaveCampaign} size="sm" leftIcon={<Save className="h-3.5 w-3.5" />}>
            {isSaved ? "Save Updates" : "Save Campaign"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopyAll}
            leftIcon={
              copiedAll ? (
                <Check className="h-3.5 w-3.5 text-[#16A34A]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )
            }
          >
            {copiedAll ? "Copied All" : "Copy All"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleDownloadTxt}
            leftIcon={<FileText className="h-3.5 w-3.5" />}
          >
            TXT
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleDownloadPdf}
            leftIcon={<Download className="h-3.5 w-3.5" />}
          >
            PDF
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handlePrint}
            leftIcon={<Printer className="h-3.5 w-3.5" />}
          >
            Print
          </Button>
          {onDuplicateCampaign && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onDuplicateCampaign}
              leftIcon={<CopyPlus className="h-3.5 w-3.5" />}
            >
              Duplicate
            </Button>
          )}
          {onNewCampaign && (
            <Button
              variant="secondary"
              size="sm"
              onClick={onNewCampaign}
              leftIcon={<Sparkles className="h-3.5 w-3.5" />}
            >
              New Campaign
            </Button>
          )}
        </div>
      </div>

      {/* Main Workspace Layout: Left Context Panel + Main Editable Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Mobile Collapsible Context Toggle */}
        <div className="lg:hidden no-print">
          <button
            type="button"
            onClick={() => setMobileContextOpen((prev) => !prev)}
            className="w-full surface-card px-4 py-3 flex items-center justify-between text-sm font-semibold text-[#242137] dark:text-white"
          >
            <span>Product, Settings &amp; Brand Context</span>
            {mobileContextOpen ? (
              <ChevronUp className="h-4 w-4 text-[#77738B]" />
            ) : (
              <ChevronDown className="h-4 w-4 text-[#77738B]" />
            )}
          </button>
        </div>

        {/* Left Panel */}
        <aside
          className={cn(
            "lg:col-span-4 space-y-4 lg:sticky lg:top-24",
            mobileContextOpen ? "block" : "hidden lg:block"
          )}
        >
          {/* Product Card */}
          <div className="surface-card overflow-hidden">
            {campaign.productImageSnapshot || product?.imageUrl ? (
              <img
                src={campaign.productImageSnapshot || product?.imageUrl}
                alt={campaign.productNameSnapshot || product?.productName || "Product"}
                className="h-48 w-full object-cover bg-[#171329]"
              />
            ) : (
              <div className="h-36 bg-[#171329] flex items-center justify-center text-white/40">
                <Package className="h-8 w-8" />
              </div>
            )}
            <div className="p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[#242137] dark:text-white">
                  {product?.productName || campaign.productNameSnapshot || "Selected Product"}
                </h3>
                {product && (
                  <span className="text-xs font-semibold text-[#635BFF]">
                    {formatCurrency(product.price, product.currency)}
                  </span>
                )}
              </div>
              {product?.description && (
                <p className="text-xs text-[#77738B] dark:text-[#A5A0BD] leading-relaxed">
                  {product.description}
                </p>
              )}
            </div>
          </div>

          {/* Campaign Settings Summary */}
          <div className="surface-card p-4 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#77738B]">
              Campaign Settings
            </h4>
            <dl className="grid grid-cols-2 gap-y-2.5 gap-x-3 text-xs">
              <div>
                <dt className="text-[#77738B]">Platform</dt>
                <dd className="font-medium text-[#242137] dark:text-white">{campaign.platform}</dd>
              </div>
              <div>
                <dt className="text-[#77738B]">Objective</dt>
                <dd className="font-medium text-[#242137] dark:text-white">
                  {campaign.campaignObjective}
                </dd>
              </div>
              <div>
                <dt className="text-[#77738B]">Tone</dt>
                <dd className="font-medium text-[#242137] dark:text-white">{campaign.brandTone}</dd>
              </div>
              <div>
                <dt className="text-[#77738B]">Language</dt>
                <dd className="font-medium text-[#242137] dark:text-white">{campaign.language}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-[#77738B]">Target Audience</dt>
                <dd className="font-medium text-[#242137] dark:text-white">
                  {campaign.targetAudience}
                </dd>
              </div>
              {campaign.campaignSettings.specialOffer && (
                <div className="col-span-2">
                  <dt className="text-[#77738B]">Special Offer</dt>
                  <dd className="font-medium text-[#635BFF]">
                    {campaign.campaignSettings.specialOffer}
                  </dd>
                </div>
              )}
            </dl>
          </div>

          {/* Brand Summary */}
          {brand && (
            <div className="rounded-card surface-dark-creative p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#C4B5FD]">
                <Palette className="h-3.5 w-3.5 text-[#D946EF]" />
                Brand Memory Applied
              </div>
              <p className="text-sm font-semibold text-white">{brand.brandName}</p>
              <p className="text-xs text-[#C4BFE0] leading-relaxed">
                {brand.brandTone} · {brand.preferredLanguage}
                {brand.businessLocation ? ` · ${brand.businessLocation}` : ""}
              </p>
              {brand.ctaStyle && (
                <p className="text-[11px] text-[#A5A0BD]">CTA Style: {brand.ctaStyle}</p>
              )}
            </div>
          )}
        </aside>

        {/* Main Editable Content Panel */}
        <div className="lg:col-span-8 space-y-4 min-w-0">
          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 no-print">
            {(["All", "Core", "Social & Ads", "Creative & Strategy"] as SectionTab[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all",
                  activeTab === tab
                    ? "bg-gradient-to-r from-[#635BFF] to-[#8B5CF6] text-white shadow-sm"
                    : "bg-white dark:bg-[#171329] text-[#77738B] dark:text-[#B5B0CE] border border-[#E9E6F1] dark:border-[#2A2545] hover:border-[#635BFF]/40"
                )}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {visibleSections.map((sec) => (
              <GeneratedContentCard
                key={sec.key}
                sectionKey={sec.key}
                title={sec.label}
                value={campaign.generatedContent[sec.key]}
                isEdited={campaign.campaignSettings.editedSections.includes(sec.key)}
                isSamplePreview={campaign.campaignSettings.isSamplePreview}
                onSaveEdit={onUpdateSection}
                onRegenerateRequest={onRegenerateSection}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
