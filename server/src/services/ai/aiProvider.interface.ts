import type {
  AnalyzeProductInput,
  CampaignContentDTO,
  CampaignSectionKey,
  GenerateCampaignInput,
  ProductAnalysisDTO,
  RegenerateSectionInput,
} from "../../validators/domain.validators.js";

export interface RegeneratedSectionResult {
  sectionKey: CampaignSectionKey;
  value: string | string[];
}

export interface AIProvider {
  readonly providerName: string;
  readonly modelName: string;
  analyzeProduct(input: AnalyzeProductInput): Promise<ProductAnalysisDTO>;
  generateCampaign(input: GenerateCampaignInput): Promise<CampaignContentDTO>;
  regenerateSection(input: RegenerateSectionInput): Promise<RegeneratedSectionResult>;
}
