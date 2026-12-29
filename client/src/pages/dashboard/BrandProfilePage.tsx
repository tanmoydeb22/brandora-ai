import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save, Check } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Input, Select, Textarea } from "@/components/ui/FormControls";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ImageUploader } from "@/components/products/ImageUploader";
import { BrandIdentityPreview } from "@/components/brand/BrandIdentityPreview";
import { brandProfileSchema, type BrandProfileFormValues } from "@/validations/schemas";
import { useWorkspaceData } from "@/hooks/useWorkspaceData";
import { useToast } from "@/contexts/ToastContext";
import type { BrandTone, CampaignLanguage, MarketingPlatform } from "@/types";
import { cn } from "@/utils/cn";

const BRAND_TONES: BrandTone[] = [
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

const PLATFORMS: MarketingPlatform[] = [
  "Facebook",
  "Instagram",
  "TikTok",
  "General E-commerce",
  "Multiple Platforms",
];

export function BrandProfilePage() {
  const { brand, saveBrand, uploadImage } = useWorkspaceData();
  const { toast } = useToast();
  const [logoFile, setLogoFile] = useState<File | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<BrandProfileFormValues>({
    resolver: zodResolver(brandProfileSchema),
    defaultValues: {
      brandName: brand?.brandName ?? "",
      description: brand?.description ?? "",
      category: brand?.category ?? "Fashion & Apparel",
      website: brand?.website ?? "",
      logoUrl: brand?.logoUrl ?? "",
      targetAudience: brand?.targetAudience ?? "",
      brandTone: brand?.brandTone ?? "Friendly",
      brandPersonality: brand?.brandPersonality ?? "",
      preferredLanguage: brand?.preferredLanguage ?? "Bilingual Bangla + English",
      preferredPlatforms: brand?.preferredPlatforms ?? ["Facebook", "Instagram"],
      brandColors: brand?.brandColors ?? {
        primary: "#635BFF",
        secondary: "#171329",
        accent: "#D946EF",
      },
      businessLocation: brand?.businessLocation ?? "",
      ctaStyle: brand?.ctaStyle ?? "",
      additionalInstructions: brand?.additionalInstructions ?? "",
    },
  });

  useEffect(() => {
    if (!brand) return;
    reset({
      brandName: brand.brandName,
      description: brand.description,
      category: brand.category,
      website: brand.website,
      logoUrl: brand.logoUrl,
      targetAudience: brand.targetAudience,
      brandTone: brand.brandTone,
      brandPersonality: brand.brandPersonality,
      preferredLanguage: brand.preferredLanguage,
      preferredPlatforms: brand.preferredPlatforms,
      brandColors: brand.brandColors,
      businessLocation: brand.businessLocation,
      ctaStyle: brand.ctaStyle,
      additionalInstructions: brand.additionalInstructions,
    });
  }, [brand, reset]);

  const watchedValues = watch();

  const togglePlatform = (platform: MarketingPlatform) => {
    const current = watchedValues.preferredPlatforms || [];
    const next = current.includes(platform)
      ? current.filter((p) => p !== platform)
      : [...current, platform];
    setValue("preferredPlatforms", next, { shouldDirty: true });
  };

  const onSubmit = async (values: BrandProfileFormValues) => {
    try {
      let finalLogoUrl = values.logoUrl || "";
      if (logoFile) {
        finalLogoUrl = await uploadImage(logoFile, "brand-logos");
        setLogoFile(null);
      }
      const nextValues = { ...values, logoUrl: finalLogoUrl };
      await saveBrand(nextValues);
      reset(nextValues);
      toast({
        title: "Brand profile saved",
        description: "Your brand memory will automatically shape future campaign generation.",
        variant: "success",
      });
    } catch (err) {
      toast({
        title: "Failed to save brand profile",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "error",
      });
    }
  };

  return (
    <div>
      <PageHeader
        title="Brand Profile"
        description="Define your persistent brand identity once. Brandora AI applies your tone, audience, language, and CTA preferences to every campaign."
        badge={brand ? <Badge variant="success">Brand Memory Active</Badge> : <Badge variant="warning">Unsaved</Badge>}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Sections */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="lg:col-span-8 space-y-6"
          noValidate
        >
          {/* Business Information */}
          <section className="surface-card p-6 space-y-5">
            <div>
              <h2 className="text-base font-semibold text-[#242137] dark:text-white">
                Business Identity
              </h2>
              <p className="text-xs text-[#77738B] dark:text-[#A5A0BD]">
                Core information and visual identity used across generated copy and briefs.
              </p>
            </div>

            <ImageUploader
              label="Brand Logo"
              value={watchedValues.logoUrl}
              onChange={(url, file) => {
                setLogoFile(file);
                setValue("logoUrl", url, { shouldDirty: true });
              }}
              aspect="square"
              helperText="Optional logo used in brand preview and exported PDF headers."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Brand Name *"
                placeholder="e.g., Noor & Loom Studio"
                error={errors.brandName?.message}
                {...register("brandName")}
              />
              <Input
                label="Business Category *"
                placeholder="e.g., Fashion & Apparel"
                error={errors.category?.message}
                {...register("category")}
              />
            </div>

            <Textarea
              label="Brand Description"
              rows={3}
              placeholder="Summarize what your business offers and what sets you apart..."
              error={errors.description?.message}
              {...register("description")}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Business Location"
                placeholder="e.g., Dhaka, Bangladesh"
                error={errors.businessLocation?.message}
                {...register("businessLocation")}
              />
              <Input
                label="Website or Store URL"
                placeholder="https://yourbrand.com"
                error={errors.website?.message}
                {...register("website")}
              />
            </div>

            {/* Brand Colors */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#242137] dark:text-[#ECEAF8]">
                Brand Colors
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(["primary", "secondary", "accent"] as const).map((slot) => (
                  <div
                    key={slot}
                    className="flex items-center gap-2.5 rounded-control border border-[#E9E6F1] dark:border-[#2A2545] bg-[#F8F7FC] dark:bg-[#11101C] px-3 py-2"
                  >
                    <input
                      type="color"
                      value={watchedValues.brandColors[slot]}
                      onChange={(e) =>
                        setValue(`brandColors.${slot}`, e.target.value, { shouldDirty: true })
                      }
                      aria-label={`Choose ${slot} brand color`}
                      className="h-7 w-7 cursor-pointer rounded border-0 bg-transparent p-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] capitalize text-[#77738B]">{slot}</p>
                      <input
                        type="text"
                        className="w-full bg-transparent text-xs font-mono text-[#242137] dark:text-white focus:outline-none"
                        {...register(`brandColors.${slot}`)}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Voice, Language & Audience */}
          <section className="surface-card p-6 space-y-5">
            <div>
              <h2 className="text-base font-semibold text-[#242137] dark:text-white">
                Brand Personality &amp; Audience
              </h2>
              <p className="text-xs text-[#77738B] dark:text-[#A5A0BD]">
                Controls how Brandora AI speaks to your buyers across channels.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select
                label="Brand Tone"
                options={BRAND_TONES.map((t) => ({ label: t, value: t }))}
                {...register("brandTone")}
              />
              <Select
                label="Preferred Language"
                options={LANGUAGES.map((l) => ({ label: l, value: l }))}
                {...register("preferredLanguage")}
              />
            </div>

            <Input
              label="Brand Personality Keywords"
              placeholder="e.g., Warm, modern, cultured, trustworthy"
              error={errors.brandPersonality?.message}
              {...register("brandPersonality")}
            />

            <Textarea
              label="Target Audience *"
              rows={2}
              placeholder="Describe your ideal customers, age group, location, and buying habits..."
              error={errors.targetAudience?.message}
              {...register("targetAudience")}
            />

            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#242137] dark:text-[#ECEAF8]">
                Preferred Marketing Platforms
              </label>
              <div className="flex flex-wrap gap-2">
                {PLATFORMS.map((platform) => {
                  const selected = watchedValues.preferredPlatforms.includes(platform);
                  return (
                    <button
                      key={platform}
                      type="button"
                      onClick={() => togglePlatform(platform)}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                        selected
                          ? "border-[#635BFF] bg-[#635BFF]/10 text-[#635BFF] dark:text-[#C4B5FD]"
                          : "border-[#E9E6F1] dark:border-[#2A2545] text-[#77738B] hover:border-[#635BFF]/40"
                      )}
                    >
                      {selected && <Check className="h-3.5 w-3.5" />}
                      {platform}
                    </button>
                  );
                })}
              </div>
            </div>

            <Input
              label="Preferred CTA Style"
              placeholder="e.g., Direct Inbox to Order / Shop Link in Bio"
              error={errors.ctaStyle?.message}
              {...register("ctaStyle")}
            />

            <Textarea
              label="Additional AI Guardrails & Instructions"
              rows={3}
              placeholder="e.g., Keep Bangla conversational. Never invent ingredients or delivery guarantees."
              error={errors.additionalInstructions?.message}
              {...register("additionalInstructions")}
            />

            <div className="flex items-center justify-between pt-3 border-t border-[#E9E6F1] dark:border-[#2A2545]">
              <p className="text-xs text-[#77738B]">
                {isDirty ? "You have unsaved changes." : "All brand profile changes saved."}
              </p>
              <Button type="submit" isLoading={isSubmitting} leftIcon={<Save className="h-4 w-4" />}>
                Save Brand Profile
              </Button>
            </div>
          </section>
        </form>

        {/* Live Preview Panel */}
        <div className="lg:col-span-4">
          <BrandIdentityPreview values={watchedValues} />
        </div>
      </div>
    </div>
  );
}
