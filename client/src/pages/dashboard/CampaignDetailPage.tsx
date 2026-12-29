import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, History } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/Feedback";
import { CampaignResultsWorkspace } from "@/components/campaign/CampaignResultsWorkspace";
import { useWorkspaceData } from "@/hooks/useWorkspaceData";
import { aiApi } from "@/services/brandoraApi";
import { useToast } from "@/contexts/ToastContext";
import type { CampaignSectionKey } from "@/types";

export function CampaignDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { campaigns, products, brand, saveCampaign, duplicateCampaign } = useWorkspaceData();
  const { toast } = useToast();

  const campaign = campaigns.find((c) => c.id === id);

  if (!campaign) {
    return (
      <EmptyState
        icon={<History className="h-7 w-7" />}
        title="Campaign not found"
        description="This campaign may have been deleted or does not exist in your current workspace."
        action={
          <Link to="/app/campaigns">
            <Button variant="outline" leftIcon={<ArrowLeft className="h-4 w-4" />}>
              Back to Campaign History
            </Button>
          </Link>
        }
      />
    );
  }

  const product = products.find((p) => p.id === campaign.productId) ?? null;

  const handleUpdateSection = async (key: CampaignSectionKey, nextValue: string | string[]) => {
    const editedSet = new Set(campaign.campaignSettings.editedSections);
    editedSet.add(key);
    try {
      await saveCampaign(
        {
          ...campaign,
          generatedContent: {
            ...campaign.generatedContent,
            [key]: nextValue,
          },
          campaignSettings: {
            ...campaign.campaignSettings,
            editedSections: Array.from(editedSet),
          },
        },
        campaign.id
      );
    } catch (err) {
      toast({
        title: "Failed to save section edit",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "error",
      });
    }
  };

  const handleRegenerateSection = async (key: CampaignSectionKey, instruction: string) => {
    try {
      const result = await aiApi.regenerateSection({
        sectionKey: key,
        refinementInstruction: instruction,
        product: {
          productName: product?.productName || campaign.productNameSnapshot || campaign.campaignName,
          category: product?.category || "",
          description: product?.description || "",
          price: product?.price ?? null,
          currency: product?.currency || "BDT",
          targetAudience: product?.targetAudience || campaign.targetAudience,
          keyFeatures: product?.keyFeatures || [],
          additionalInformation: product?.additionalInformation || "",
          image: product?.imageUrl || campaign.productImageSnapshot || "",
        },
        brandProfile: brand ?? undefined,
        platform: campaign.platform,
        objective: campaign.campaignObjective,
        brandTone: campaign.brandTone,
        language: campaign.language,
        targetAudience: campaign.targetAudience,
        existingContent: campaign.generatedContent,
      });

      await saveCampaign(
        {
          ...campaign,
          generatedContent: {
            ...campaign.generatedContent,
            [result.sectionKey]: result.value,
          },
          campaignSettings: {
            ...campaign.campaignSettings,
            editedSections: campaign.campaignSettings.editedSections.filter((s) => s !== key),
          },
        },
        campaign.id
      );
      toast({ title: "Section regenerated & saved", variant: "success" });
    } catch (err) {
      toast({
        title: "Section regeneration failed",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "error",
      });
    }
  };

  const handleDuplicate = async () => {
    try {
      const copy = await duplicateCampaign(campaign.id);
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

  return (
    <div className="space-y-4">
      <div className="no-print">
        <Link
          to="/app/campaigns"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#77738B] hover:text-[#635BFF]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Campaign History
        </Link>
      </div>

      <CampaignResultsWorkspace
        campaign={campaign}
        product={product}
        brand={brand}
        isSaved
        onUpdateSection={handleUpdateSection}
        onRegenerateSection={handleRegenerateSection}
        onSaveCampaign={() => toast({ title: "Campaign changes saved", variant: "success" })}
        onDuplicateCampaign={handleDuplicate}
        onNewCampaign={() => navigate("/app/generator")}
      />
    </div>
  );
}
