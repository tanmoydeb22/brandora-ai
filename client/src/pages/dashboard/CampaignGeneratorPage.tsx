import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Info,
  Package,
  ScanSearch,
  SlidersHorizontal,
  Sparkles,
  UploadCloud,
} from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input, Select, Textarea } from "@/components/ui/FormControls";
import { AIStatusIndicator } from "@/components/ui/AIStatusIndicator";
import { ImageUploader } from "@/components/products/ImageUploader";
import { CampaignResultsWorkspace } from "@/components/campaign/CampaignResultsWorkspace";
import { ALL_CAMPAIGN_SECTIONS } from "@/data/previewData";
import { useWorkspaceData } from "@/hooks/useWorkspaceData";
import { aiApi } from "@/services/brandoraApi";
import { useToast } from "@/contexts/ToastContext";
import type {
  AudiencePreset,
  BrandTone,
  Campaign,
  CampaignLanguage,
  CampaignObjective,
  CampaignSectionKey,
  MarketingPlatform,
  Product,
  ProductAnalysis,
} from "@/types";
import { cn } from "@/utils/cn";
import { formatCurrency } from "@/utils/formatters";

const STEPS = [
  { id: 1, label: "Product", icon: UploadCloud },
  { id: 2, label: "AI Analysis", icon: ScanSearch },
  { id: 3, label: "Configure", icon: SlidersHorizontal },
  { id: 4, label: "Generate", icon: Sparkles },
  { id: 5, label: "Results", icon: CheckCircle2 },
] as const;

const PLATFORMS: MarketingPlatform[] = [
  "Facebook",
  "Instagram",
  "TikTok",
  "General E-commerce",
  "Multiple Platforms",
];

const OBJECTIVES: CampaignObjective[] = [
  "Product Awareness",
  "Sales Conversion",
  "Engagement",
  "New Product Launch",
  "Seasonal Campaign",
  "Brand Awareness",
];

const TONES: BrandTone[] = [
  "Professional",
  "Friendly",
  "Luxury",
  "Minimal",
  "Playful",
  "Bold",
  "Emotional",
  "Persuasive",
];

const LANGUAGES: CampaignLanguage[] = [
  "English",
  "Bangla",
  "Banglish",
  "Bilingual Bangla + English",
];

const AUDIENCES: AudiencePreset[] = [
  "General",
  "Students",
  "Young Adults",
  "Professionals",
  "Parents",
  "Fashion Enthusiasts",
  "Skincare Enthusiasts",
  "Custom Audience",
];

export function CampaignGeneratorPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { products, brand, saveCampaign, duplicateCampaign, uploadImage } = useWorkspaceData();
  const { toast } = useToast();

  const initialProductId = searchParams.get("productId") || products[0]?.id || "";
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [productMode, setProductMode] = useState<"saved" | "new">(
    products.length > 0 ? "saved" : "new"
  );
  const [selectedProductId, setSelectedProductId] = useState<string>(initialProductId);

  // New / ad-hoc product draft
  const [customProduct, setCustomProduct] = useState({
    productName: "",
    category: "Fashion",
    description: "",
    price: "",
    currency: "BDT",
    targetAudience: "",
    keyFeatures: "",
    imageUrl: "",
  });

  // Step 2 analysis state
  const [analysis, setAnalysis] = useState<ProductAnalysis | null>(null);
  const [analysisLoading, setAnalysisLoading] = useState(false);

  // Step 3 config state
  const [campaignName, setCampaignName] = useState("");
  const [platform, setPlatform] = useState<MarketingPlatform>(
    brand?.preferredPlatforms?.[0] || "Facebook"
  );
  const [objective, setObjective] = useState<CampaignObjective>("Sales Conversion");
  const [brandTone, setBrandTone] = useState<BrandTone>(brand?.brandTone || "Friendly");
  const [language, setLanguage] = useState<CampaignLanguage>(
    brand?.preferredLanguage || "Bilingual Bangla + English"
  );
  const [audiencePreset, setAudiencePreset] = useState<AudiencePreset>("Fashion Enthusiasts");
  const [customAudience, setCustomAudience] = useState("");
  const [specialOffer, setSpecialOffer] = useState("");
  const [discount, setDiscount] = useState("");
  const [campaignDuration, setCampaignDuration] = useState("7 days");
  const [additionalInstructions, setAdditionalInstructions] = useState("");
  const [selectedSections, setSelectedSections] = useState<CampaignSectionKey[]>(
    ALL_CAMPAIGN_SECTIONS.map((s) => s.key)
  );

  // Step 4 & 5 generation / results state
  const [generating, setGenerating] = useState(false);
  const [activeCampaign, setActiveCampaign] = useState<Campaign | null>(null);
  const [isSaved, setIsSaved] = useState(false);

  const activeProduct: Product | null = useMemo(() => {
    if (productMode === "saved") {
      return products.find((p) => p.id === selectedProductId) ?? null;
    }
    if (!customProduct.productName.trim()) return null;
    return {
      id: "ad-hoc-product",
      userId: "",
      brandId: brand?.id ?? null,
      productName: customProduct.productName.trim(),
      category: customProduct.category,
      description: customProduct.description.trim(),
      price: customProduct.price ? Number(customProduct.price) : null,
      currency: customProduct.currency,
      targetAudience: customProduct.targetAudience.trim(),
      keyFeatures: customProduct.keyFeatures
        .split(/\n|,/)
        .map((s) => s.trim())
        .filter(Boolean),
      imageUrl: customProduct.imageUrl,
      productUrl: "",
      additionalInformation: "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }, [productMode, products, selectedProductId, customProduct, brand?.id]);

  const effectiveAudience =
    audiencePreset === "Custom Audience"
      ? customAudience.trim() || "Custom Audience"
      : audiencePreset;

  const canProceedFromStep1 = Boolean(
    activeProduct && activeProduct.productName.trim().length >= 2
  );

  const handleGoToStep2 = () => {
    if (!canProceedFromStep1) {
      toast({
        title: "Select or describe a product first",
        description: "Choose a saved product or enter a product name to continue.",
        variant: "warning",
      });
      return;
    }
    if (!campaignName && activeProduct) {
      setCampaignName(`${activeProduct.productName} Campaign`);
    }
    setStep(2);
  };

  const handleRunLiveAnalysisCheck = async () => {
    if (!activeProduct) return;

    setAnalysisLoading(true);
    try {
      const result = await aiApi.analyzeProduct({
        productName: activeProduct.productName,
        category: activeProduct.category,
        description: activeProduct.description,
        price: activeProduct.price,
        currency: activeProduct.currency,
        targetAudience: activeProduct.targetAudience,
        keyFeatures: activeProduct.keyFeatures,
        additionalInformation: activeProduct.additionalInformation,
        image: activeProduct.imageUrl,
      });
      setAnalysis(result);
      toast({
        title: "Product analysis complete",
        description: "Review verified facts, visible observations, and AI marketing angles.",
        variant: "success",
      });
    } catch (err) {
      toast({
        title: "AI product analysis failed",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "error",
      });
    } finally {
      setAnalysisLoading(false);
    }
  };

  const toggleSectionSelection = (key: CampaignSectionKey) => {
    setSelectedSections((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const handleStartStep4 = () => {
    if (selectedSections.length === 0) {
      toast({
        title: "Select at least one content section",
        variant: "warning",
      });
      return;
    }
    setStep(4);
  };

  const handleAttemptLiveGenerate = async () => {
    if (!activeProduct) return;

    setGenerating(true);
    try {
      const content = await aiApi.generateCampaign({
        product: {
          productName: activeProduct.productName,
          category: activeProduct.category,
          description: activeProduct.description,
          price: activeProduct.price,
          currency: activeProduct.currency,
          targetAudience: activeProduct.targetAudience,
          keyFeatures: activeProduct.keyFeatures,
          additionalInformation: activeProduct.additionalInformation,
          image: activeProduct.imageUrl,
        },
        productAnalysis: analysis ?? undefined,
        brandProfile: brand ?? undefined,
        platform,
        objective,
        brandTone,
        language,
        targetAudience: effectiveAudience,
        campaignName: campaignName.trim() || `${activeProduct.productName} Campaign`,
        specialOffer: specialOffer.trim(),
        discount: discount.trim(),
        campaignDuration: campaignDuration.trim(),
        additionalInstructions: additionalInstructions.trim(),
        selectedSections,
      });

      const now = new Date().toISOString();
      setActiveCampaign({
        id: `draft-${Date.now()}`,
        userId: "",
        brandId: brand?.id ?? null,
        productId: activeProduct.id === "ad-hoc-product" ? null : activeProduct.id,
        productNameSnapshot: activeProduct.productName,
        productImageSnapshot: activeProduct.imageUrl,
        campaignName: campaignName.trim() || `${activeProduct.productName} Campaign`,
        campaignObjective: objective,
        platform,
        language,
        brandTone,
        targetAudience: effectiveAudience,
        campaignSettings: {
          specialOffer: specialOffer.trim() || undefined,
          discount: discount.trim() || undefined,
          campaignDuration: campaignDuration.trim() || undefined,
          additionalInstructions: additionalInstructions.trim() || undefined,
          selectedSections,
          editedSections: [],
        },
        productAnalysis: analysis || {
          category: activeProduct.category || "",
          productType: activeProduct.productName,
          packagingStyle: "",
          userProvidedFacts: [],
          visibleObservations: [],
          potentialAudience: [],
          marketingAngles: [],
          suggestedHighlights: [],
          analysisDisclaimer: "",
        },
        generatedContent: content,
        status: "draft",
        createdAt: now,
        updatedAt: now,
      });
      setIsSaved(false);
      setStep(5);
      toast({
        title: "Campaign generated with Gemini AI",
        description: "Review, edit any section inline, save to history, or export.",
        variant: "success",
      });
    } catch (err) {
      toast({
        title: "Campaign generation failed",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "error",
      });
    } finally {
      setGenerating(false);
    }
  };

  const handleUpdateSection = (key: CampaignSectionKey, nextValue: string | string[]) => {
    setActiveCampaign((prev) => {
      if (!prev) return prev;
      const editedSet = new Set(prev.campaignSettings.editedSections);
      editedSet.add(key);
      return {
        ...prev,
        generatedContent: {
          ...prev.generatedContent,
          [key]: nextValue,
        },
        campaignSettings: {
          ...prev.campaignSettings,
          editedSections: Array.from(editedSet),
        },
        updatedAt: new Date().toISOString(),
      };
    });
    setIsSaved(false);
  };

  const handleRegenerateSection = async (key: CampaignSectionKey, instruction: string) => {
    if (!activeCampaign || !activeProduct) return;

    try {
      const result = await aiApi.regenerateSection({
        sectionKey: key,
        refinementInstruction: instruction,
        product: {
          productName: activeProduct.productName,
          category: activeProduct.category,
          description: activeProduct.description,
          price: activeProduct.price,
          currency: activeProduct.currency,
          targetAudience: activeProduct.targetAudience,
          keyFeatures: activeProduct.keyFeatures,
          additionalInformation: activeProduct.additionalInformation,
          image: activeProduct.imageUrl,
        },
        brandProfile: brand ?? undefined,
        platform: activeCampaign.platform,
        objective: activeCampaign.campaignObjective,
        brandTone: activeCampaign.brandTone,
        language: activeCampaign.language,
        targetAudience: activeCampaign.targetAudience,
        existingContent: activeCampaign.generatedContent,
      });

      setActiveCampaign((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          generatedContent: {
            ...prev.generatedContent,
            [result.sectionKey]: result.value,
          },
          campaignSettings: {
            ...prev.campaignSettings,
            editedSections: prev.campaignSettings.editedSections.filter((s) => s !== key),
          },
          updatedAt: new Date().toISOString(),
        };
      });
      setIsSaved(false);
      toast({ title: "Section regenerated with Gemini AI", variant: "success" });
    } catch (err) {
      toast({
        title: "Section regeneration failed",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "error",
      });
    }
  };

  const handleSaveCampaign = async () => {
    if (!activeCampaign) return;
    try {
      const saved = await saveCampaign(
        {
          brandId: activeCampaign.brandId,
          productId: activeCampaign.productId,
          productNameSnapshot: activeCampaign.productNameSnapshot,
          productImageSnapshot: activeCampaign.productImageSnapshot,
          campaignName: activeCampaign.campaignName,
          campaignObjective: activeCampaign.campaignObjective,
          platform: activeCampaign.platform,
          language: activeCampaign.language,
          brandTone: activeCampaign.brandTone,
          targetAudience: activeCampaign.targetAudience,
          campaignSettings: activeCampaign.campaignSettings,
          productAnalysis: activeCampaign.productAnalysis,
          generatedContent: activeCampaign.generatedContent,
          status: "saved",
        },
        isSaved ? activeCampaign.id : undefined
      );
      setActiveCampaign(saved);
      setIsSaved(true);
      toast({
        title: "Campaign saved to history",
        description: "You can revisit, edit, duplicate, or export it anytime from Campaign History.",
        variant: "success",
      });
    } catch (err) {
      toast({
        title: "Failed to save campaign",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "error",
      });
    }
  };

  const handleDuplicate = async () => {
    if (!activeCampaign || !isSaved) {
      toast({
        title: "Save campaign first before duplicating",
        variant: "warning",
      });
      return;
    }
    try {
      const copy = await duplicateCampaign(activeCampaign.id);
      if (copy) {
        toast({ title: "Campaign duplicated", variant: "success" });
        navigate(`/app/campaigns/${copy.id}`);
      }
    } catch (err) {
      toast({
        title: "Failed to duplicate campaign",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "error",
      });
    }
  };

  const handleResetNew = () => {
    setActiveCampaign(null);
    setAnalysis(null);
    setIsSaved(false);
    setCampaignName("");
    setStep(1);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Campaign Generator"
        description="Follow Brandora AI's structured 5-step studio: select a product, review multimodal insights, configure campaign goals, generate, and edit."
        badge={<Badge variant="brand">Step {step} of 5</Badge>}
      />

      {/* Stepper */}
      <nav aria-label="Campaign creation steps" className="surface-card p-3 sm:p-4 no-print">
        <ol className="grid grid-cols-5 gap-2">
          {STEPS.map((s) => {
            const Icon = s.icon;
            const completed = step > s.id;
            const current = step === s.id;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  disabled={s.id === 5 && !activeCampaign}
                  onClick={() => {
                    if (s.id < step || (s.id === 5 && activeCampaign)) setStep(s.id);
                  }}
                  className={cn(
                    "w-full flex flex-col sm:flex-row items-center justify-center gap-1.5 rounded-control px-2 py-2 text-xs font-semibold transition-all disabled:opacity-45",
                    current
                      ? "bg-gradient-to-r from-[#635BFF] to-[#8B5CF6] text-white shadow-sm"
                      : completed
                        ? "bg-[#16A34A]/10 text-[#15803D] dark:text-[#86EFAC]"
                        : "text-[#77738B] dark:text-[#A5A0BD]"
                  )}
                >
                  {completed ? <Check className="h-3.5 w-3.5" /> : <Icon className="h-3.5 w-3.5" />}
                  <span className="hidden sm:inline">{s.label}</span>
                  <span className="sm:hidden text-[10px]">{s.id}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* STEP 1: PRODUCT SELECTION */}
      {step === 1 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 surface-card p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-[#242137] dark:text-white">
                  Step 1: Select or Upload a Product
                </h2>
                <p className="text-xs text-[#77738B] dark:text-[#A5A0BD]">
                  Choose a saved item from your library or upload a fresh product photo.
                </p>
              </div>
              <div className="inline-flex rounded-control border border-[#E9E6F1] dark:border-[#2A2545] p-1 bg-[#F8F7FC] dark:bg-[#11101C]">
                <button
                  type="button"
                  onClick={() => setProductMode("saved")}
                  className={cn(
                    "rounded px-3 py-1.5 text-xs font-semibold transition-colors",
                    productMode === "saved"
                      ? "bg-white dark:bg-[#171329] text-[#635BFF] shadow-sm"
                      : "text-[#77738B]"
                  )}
                >
                  Saved Products ({products.length})
                </button>
                <button
                  type="button"
                  onClick={() => setProductMode("new")}
                  className={cn(
                    "rounded px-3 py-1.5 text-xs font-semibold transition-colors",
                    productMode === "new"
                      ? "bg-white dark:bg-[#171329] text-[#635BFF] shadow-sm"
                      : "text-[#77738B]"
                  )}
                >
                  Upload New
                </button>
              </div>
            </div>

            {productMode === "saved" ? (
              products.length === 0 ? (
                <div className="rounded-card border border-dashed border-[#E9E6F1] dark:border-[#2A2545] p-8 text-center space-y-3">
                  <Package className="h-8 w-8 text-[#77738B] mx-auto" />
                  <p className="text-sm font-medium text-[#242137] dark:text-white">
                    No saved products yet
                  </p>
                  <Button variant="outline" size="sm" onClick={() => setProductMode("new")}>
                    Upload a Product Directly
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {products.map((prod) => {
                    const selected = prod.id === selectedProductId;
                    return (
                      <button
                        key={prod.id}
                        type="button"
                        onClick={() => setSelectedProductId(prod.id)}
                        className={cn(
                          "text-left rounded-card border p-3 flex items-center gap-3.5 transition-all",
                          selected
                            ? "border-[#635BFF] bg-[#635BFF]/5 ring-2 ring-[#635BFF]/20"
                            : "border-[#E9E6F1] dark:border-[#2A2545] hover:border-[#635BFF]/40"
                        )}
                      >
                        <img
                          src={prod.imageUrl}
                          alt={prod.productName}
                          className="h-16 w-16 rounded-control object-cover bg-[#171329] shrink-0"
                        />
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <p className="text-sm font-semibold text-[#242137] dark:text-white truncate">
                            {prod.productName}
                          </p>
                          <p className="text-xs text-[#77738B] dark:text-[#A5A0BD]">
                            {prod.category} · {formatCurrency(prod.price, prod.currency)}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )
            ) : (
              <div className="space-y-4">
                <ImageUploader
                  label="Product Photo"
                  value={customProduct.imageUrl}
                  onChange={async (url, file) => {
                    setCustomProduct((prev) => ({ ...prev, imageUrl: url }));
                    if (file) {
                      try {
                        const uploadedUrl = await uploadImage(file, "product-images");
                        setCustomProduct((prev) => ({ ...prev, imageUrl: uploadedUrl }));
                      } catch (err) {
                        toast({
                          title: "Image upload failed",
                          description: err instanceof Error ? err.message : "Using local preview instead.",
                          variant: "warning",
                        });
                      }
                    }
                  }}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Product Name *"
                    value={customProduct.productName}
                    onChange={(e) =>
                      setCustomProduct((prev) => ({ ...prev, productName: e.target.value }))
                    }
                    placeholder="e.g., Handloom Jamdani Midi Dress"
                  />
                  <Input
                    label="Category"
                    value={customProduct.category}
                    onChange={(e) =>
                      setCustomProduct((prev) => ({ ...prev, category: e.target.value }))
                    }
                    placeholder="e.g., Fashion, Skincare, Food"
                  />
                </div>
                <Textarea
                  label="Product Description"
                  rows={3}
                  value={customProduct.description}
                  onChange={(e) =>
                    setCustomProduct((prev) => ({ ...prev, description: e.target.value }))
                  }
                  placeholder="Key materials, sizing, usage, and verified selling points..."
                />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Input
                    label="Price"
                    type="number"
                    value={customProduct.price}
                    onChange={(e) =>
                      setCustomProduct((prev) => ({ ...prev, price: e.target.value }))
                    }
                    placeholder="3450"
                  />
                  <Select
                    label="Currency"
                    value={customProduct.currency}
                    onChange={(e) =>
                      setCustomProduct((prev) => ({ ...prev, currency: e.target.value }))
                    }
                    options={["BDT", "USD", "EUR", "GBP"].map((c) => ({ label: c, value: c }))}
                  />
                  <Input
                    label="Target Audience"
                    value={customProduct.targetAudience}
                    onChange={(e) =>
                      setCustomProduct((prev) => ({ ...prev, targetAudience: e.target.value }))
                    }
                    placeholder="e.g., Urban shoppers"
                  />
                </div>
                <Textarea
                  label="Key Features (one per line)"
                  rows={2}
                  value={customProduct.keyFeatures}
                  onChange={(e) =>
                    setCustomProduct((prev) => ({ ...prev, keyFeatures: e.target.value }))
                  }
                  placeholder={"Breathable weave\nAvailable in S–XL"}
                />
              </div>
            )}

            <div className="flex justify-end pt-3 border-t border-[#E9E6F1] dark:border-[#2A2545]">
              <Button
                onClick={handleGoToStep2}
                disabled={!canProceedFromStep1}
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Continue to AI Product Analysis
              </Button>
            </div>
          </div>

          {/* Selected Product Preview */}
          <div className="lg:col-span-4 surface-card overflow-hidden">
            {activeProduct ? (
              <>
                {activeProduct.imageUrl ? (
                  <img
                    src={activeProduct.imageUrl}
                    alt={activeProduct.productName}
                    className="h-52 w-full object-cover bg-[#171329]"
                  />
                ) : (
                  <div className="h-44 bg-[#171329] flex items-center justify-center text-white/40">
                    <Package className="h-10 w-10" />
                  </div>
                )}
                <div className="p-5 space-y-2.5">
                  <Badge variant="brand">{activeProduct.category}</Badge>
                  <h3 className="text-base font-semibold text-[#242137] dark:text-white">
                    {activeProduct.productName}
                  </h3>
                  <p className="text-sm font-bold text-[#635BFF]">
                    {formatCurrency(activeProduct.price, activeProduct.currency)}
                  </p>
                  {activeProduct.description && (
                    <p className="text-xs text-[#77738B] dark:text-[#A5A0BD] leading-relaxed">
                      {activeProduct.description}
                    </p>
                  )}
                </div>
              </>
            ) : (
              <div className="p-8 text-center text-xs text-[#77738B]">
                Select or enter product details to see a live preview here.
              </div>
            )}
          </div>
        </div>
      )}

      {/* STEP 2: AI PRODUCT ANALYSIS */}
      {step === 2 && (
        <div className="space-y-6">
          <div className="surface-card p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="text-base font-semibold text-[#242137] dark:text-white">
                  Step 2: AI Product Understanding
                </h2>
                <p className="text-xs text-[#77738B] dark:text-[#A5A0BD]">
                  Multimodal product analysis clearly separates verified user facts from visual
                  observations and AI marketing suggestions.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleRunLiveAnalysisCheck}
                  isLoading={analysisLoading}
                  leftIcon={<ScanSearch className="h-3.5 w-3.5" />}
                >
                  Analyze with Gemini AI
                </Button>
              </div>
            </div>

            {!analysis ? (
              <div className="rounded-card border border-dashed border-[#635BFF]/30 bg-[#F8F7FC] dark:bg-[#11101C] p-8 text-center space-y-3">
                <ScanSearch className="h-8 w-8 text-[#635BFF] mx-auto" />
                <div className="space-y-1 max-w-md mx-auto">
                  <p className="text-sm font-semibold text-[#242137] dark:text-white">
                    Ready to analyze “{activeProduct?.productName}”
                  </p>
                  <p className="text-xs text-[#77738B] dark:text-[#A5A0BD] leading-relaxed">
                    Click <strong>Analyze with Gemini AI</strong> to extract visible traits,
                    verified facts, and marketing angles — or skip straight to Campaign
                    Configuration.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-start gap-2.5 rounded-control border border-[#F59E0B]/35 bg-[#F59E0B]/10 p-3 text-xs text-[#92400E] dark:text-[#FCD34D]">
                  <Info className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{analysis.analysisDisclaimer}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="rounded-card border border-[#E9E6F1] dark:border-[#2A2545] p-4 space-y-1">
                    <p className="text-[11px] font-semibold uppercase text-[#77738B]">Category</p>
                    <p className="text-sm font-semibold text-[#242137] dark:text-white">
                      {analysis.category}
                    </p>
                  </div>
                  <div className="rounded-card border border-[#E9E6F1] dark:border-[#2A2545] p-4 space-y-1">
                    <p className="text-[11px] font-semibold uppercase text-[#77738B]">
                      Product Type
                    </p>
                    <p className="text-sm font-semibold text-[#242137] dark:text-white">
                      {analysis.productType}
                    </p>
                  </div>
                  <div className="rounded-card border border-[#E9E6F1] dark:border-[#2A2545] p-4 space-y-1">
                    <p className="text-[11px] font-semibold uppercase text-[#77738B]">
                      Packaging Style
                    </p>
                    <p className="text-sm font-semibold text-[#242137] dark:text-white">
                      {analysis.packagingStyle}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="rounded-card border border-[#16A34A]/25 bg-[#16A34A]/5 p-4 space-y-2">
                    <Badge variant="success">User-Provided Facts</Badge>
                    <ul className="space-y-1.5 text-xs text-[#242137] dark:text-[#ECEAF8] list-disc pl-4">
                      {analysis.userProvidedFacts.map((fact, idx) => (
                        <li key={idx}>{fact}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-card border border-[#635BFF]/25 bg-[#635BFF]/5 p-4 space-y-2">
                    <Badge variant="brand">Visible Observations</Badge>
                    <ul className="space-y-1.5 text-xs text-[#242137] dark:text-[#ECEAF8] list-disc pl-4">
                      {analysis.visibleObservations.map((obs, idx) => (
                        <li key={idx}>{obs}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-card border border-[#8B5CF6]/25 bg-[#8B5CF6]/5 p-4 space-y-2">
                    <Badge variant="violet">AI Marketing Angles</Badge>
                    <ul className="space-y-1.5 text-xs text-[#242137] dark:text-[#ECEAF8] list-disc pl-4">
                      {analysis.marketingAngles.map((angle, idx) => (
                        <li key={idx}>{angle}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {(analysis.potentialAudience.length > 0 || analysis.suggestedHighlights.length > 0) && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-card border border-[#E9E6F1] dark:border-[#2A2545] bg-[#F8F7FC] dark:bg-[#11101C] p-4 space-y-2">
                      <Badge variant="neutral">Suggested Audience Segments</Badge>
                      <ul className="space-y-1.5 text-xs text-[#242137] dark:text-[#ECEAF8] list-disc pl-4">
                        {analysis.potentialAudience.map((aud, idx) => (
                          <li key={idx}>{aud}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-card border border-[#D946EF]/25 bg-[#D946EF]/5 p-4 space-y-2">
                      <Badge variant="magenta">Creative Highlights</Badge>
                      <ul className="space-y-1.5 text-xs text-[#242137] dark:text-[#ECEAF8] list-disc pl-4">
                        {analysis.suggestedHighlights.map((hl, idx) => (
                          <li key={idx}>{hl}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E9E6F1] dark:border-[#2A2545]">
              <Button
                variant="outline"
                onClick={() => setStep(1)}
                leftIcon={<ArrowLeft className="h-4 w-4" />}
              >
                Edit Product Info
              </Button>
              <Button onClick={() => setStep(3)} rightIcon={<ArrowRight className="h-4 w-4" />}>
                Confirm &amp; Configure Campaign
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 3: CAMPAIGN CONFIGURATION */}
      {step === 3 && (
        <div className="surface-card p-6 space-y-6">
          <div>
            <h2 className="text-base font-semibold text-[#242137] dark:text-white">
              Step 3: Configure Your Campaign
            </h2>
            <p className="text-xs text-[#77738B] dark:text-[#A5A0BD]">
              Choose platform, objective, brand tone, language, audience, and which content
              sections to generate.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Input
              label="Campaign Name"
              value={campaignName}
              onChange={(e) => setCampaignName(e.target.value)}
              placeholder="e.g., Eid Pastel Jamdani Launch"
            />
            <Select
              label="Platform"
              value={platform}
              onChange={(e) => setPlatform(e.target.value as MarketingPlatform)}
              options={PLATFORMS.map((p) => ({ label: p, value: p }))}
            />
            <Select
              label="Campaign Objective"
              value={objective}
              onChange={(e) => setObjective(e.target.value as CampaignObjective)}
              options={OBJECTIVES.map((o) => ({ label: o, value: o }))}
            />
            <Select
              label="Brand Tone"
              value={brandTone}
              onChange={(e) => setBrandTone(e.target.value as BrandTone)}
              options={TONES.map((t) => ({ label: t, value: t }))}
            />
            <Select
              label="Language"
              value={language}
              onChange={(e) => setLanguage(e.target.value as CampaignLanguage)}
              options={LANGUAGES.map((l) => ({ label: l, value: l }))}
            />
            <Select
              label="Target Audience"
              value={audiencePreset}
              onChange={(e) => setAudiencePreset(e.target.value as AudiencePreset)}
              options={AUDIENCES.map((a) => ({ label: a, value: a }))}
            />
          </div>

          {audiencePreset === "Custom Audience" && (
            <Input
              label="Custom Audience Description"
              value={customAudience}
              onChange={(e) => setCustomAudience(e.target.value)}
              placeholder="Describe your exact buyer persona, city, age range, or interests..."
            />
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Input
              label="Special Offer (Optional)"
              value={specialOffer}
              onChange={(e) => setSpecialOffer(e.target.value)}
              placeholder="e.g., Free gift wrap on first 30 orders"
            />
            <Input
              label="Discount (Optional)"
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
              placeholder="e.g., 15% off launch week"
            />
            <Input
              label="Campaign Duration"
              value={campaignDuration}
              onChange={(e) => setCampaignDuration(e.target.value)}
              placeholder="e.g., 7 days"
            />
          </div>

          <Textarea
            label="Additional Instructions"
            rows={3}
            value={additionalInstructions}
            onChange={(e) => setAdditionalInstructions(e.target.value)}
            placeholder="Any specific angle, delivery note, or messaging rule for this campaign..."
          />

          {/* Selectable Content Sections */}
          <div className="space-y-3 pt-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-sm font-semibold text-[#242137] dark:text-white">
                Content Sections to Generate ({selectedSections.length}/{ALL_CAMPAIGN_SECTIONS.length})
              </label>
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedSections(ALL_CAMPAIGN_SECTIONS.map((s) => s.key))}
                >
                  Select All
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    setSelectedSections([
                      "campaignTitle",
                      "headlines",
                      "facebookAdCopy",
                      "instagramCaption",
                      "tagline",
                      "callToAction",
                      "hashtags",
                    ])
                  }
                >
                  Social Essentials
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {ALL_CAMPAIGN_SECTIONS.map((sec) => {
                const checked = selectedSections.includes(sec.key);
                return (
                  <button
                    key={sec.key}
                    type="button"
                    onClick={() => toggleSectionSelection(sec.key)}
                    className={cn(
                      "flex items-center gap-2 rounded-control border px-3 py-2 text-left text-xs font-medium transition-colors",
                      checked
                        ? "border-[#635BFF] bg-[#635BFF]/10 text-[#635BFF] dark:text-[#C4B5FD]"
                        : "border-[#E9E6F1] dark:border-[#2A2545] text-[#77738B] hover:border-[#635BFF]/30"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-4 w-4 shrink-0 items-center justify-center rounded border",
                        checked
                          ? "border-[#635BFF] bg-[#635BFF] text-white"
                          : "border-[#C4BFE0] dark:border-[#3E3861]"
                      )}
                    >
                      {checked && <Check className="h-3 w-3" />}
                    </span>
                    <span className="truncate">{sec.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E9E6F1] dark:border-[#2A2545]">
            <Button
              variant="outline"
              onClick={() => setStep(2)}
              leftIcon={<ArrowLeft className="h-4 w-4" />}
            >
              Back to Analysis
            </Button>
            <Button
              onClick={handleStartStep4}
              rightIcon={<Sparkles className="h-4 w-4" />}
            >
              Continue to Generation
            </Button>
          </div>
        </div>
      )}

      {/* STEP 4: AI GENERATION STAGE (Selective Dark Creative Workspace) */}
      {step === 4 && (
        <div className="rounded-hero surface-dark-creative p-6 sm:p-10 space-y-8 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              {activeProduct?.imageUrl && (
                <img
                  src={activeProduct.imageUrl}
                  alt={activeProduct.productName}
                  className="h-56 w-full rounded-feature object-cover border border-white/10"
                />
              )}
              <div className="rounded-card border border-white/10 bg-white/[0.04] p-4 space-y-2 text-xs">
                <p className="text-sm font-semibold text-white">{activeProduct?.productName}</p>
                <p className="text-[#C4BFE0]">
                  {platform} · {objective} · {language} · {brandTone}
                </p>
                <p className="text-[#A5A0BD]">
                  Audience: {effectiveAudience} · {selectedSections.length} sections selected
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col items-center text-center space-y-6">
              {generating ? (
                <AIStatusIndicator active={generating} />
              ) : (
                <>
                  <Badge variant="dark">AI Generation Stage</Badge>
                  <div className="space-y-2 max-w-lg">
                    <h2 className="text-2xl font-bold text-white">
                      Ready to Generate Your Marketing Package
                    </h2>
                    <p className="text-sm text-[#C4BFE0] leading-relaxed">
                      Brandora AI combines your product details, brand memory, and selected
                      language into a structured, editable campaign package.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <Button
                      size="lg"
                      onClick={handleAttemptLiveGenerate}
                      leftIcon={<Sparkles className="h-4 w-4" />}
                    >
                      Generate with Gemini AI
                    </Button>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="flex justify-start pt-4 border-t border-white/10">
            <Button
              variant="ghost"
              onClick={() => setStep(3)}
              className="text-[#C4BFE0] hover:text-white hover:bg-white/10"
              leftIcon={<ArrowLeft className="h-4 w-4" />}
            >
              Back to Configuration
            </Button>
          </div>
        </div>
      )}

      {/* STEP 5: RESULTS WORKSPACE */}
      {step === 5 && activeCampaign && (
        <CampaignResultsWorkspace
          campaign={activeCampaign}
          product={activeProduct}
          brand={brand}
          isSaved={isSaved}
          onUpdateSection={handleUpdateSection}
          onRegenerateSection={handleRegenerateSection}
          onSaveCampaign={handleSaveCampaign}
          onDuplicateCampaign={handleDuplicate}
          onNewCampaign={handleResetNew}
        />
      )}
    </div>
  );
}
