import type { Campaign, CampaignContent, Product } from "@/types";
import { formatCurrency, formatDate } from "./formatters";

export function formatCampaignAsText(campaign: Campaign, product?: Product | null): string {
  const c = campaign.generatedContent;
  const lines: string[] = [
    "================================================================",
    "BRANDORA AI — MARKETING CAMPAIGN PACKAGE",
    "Give Your Brand a Creative Aura",
    "================================================================",
    "",
    `Campaign Name: ${campaign.campaignName}`,
    `Campaign Title: ${c.campaignTitle}`,
    `Objective: ${campaign.campaignObjective}`,
    `Platform: ${campaign.platform}`,
    `Language: ${campaign.language}`,
    `Brand Tone: ${campaign.brandTone}`,
    `Target Audience: ${campaign.targetAudience}`,
    `Created: ${formatDate(campaign.createdAt)}`,
  ];

  if (product) {
    lines.push(
      "",
      "--- PRODUCT INFORMATION ---",
      `Product: ${product.productName}`,
      `Category: ${product.category}`,
      `Price: ${formatCurrency(product.price, product.currency)}`,
      product.description ? `Description: ${product.description}` : ""
    );
  }

  const pushSection = (heading: string, value: string | string[]) => {
    if (!value || (Array.isArray(value) && value.length === 0)) return;
    lines.push("", `--- ${heading.toUpperCase()} ---`);
    if (Array.isArray(value)) {
      value.forEach((item, idx) => lines.push(`${idx + 1}. ${item}`));
    } else {
      lines.push(value);
    }
  };

  pushSection("Product Summary", c.productSummary);
  pushSection("Marketing Headlines", c.headlines);
  pushSection("Advertising Hooks", c.hooks);
  pushSection("Facebook Ad Copy", c.facebookAdCopy);
  pushSection("Instagram Caption", c.instagramCaption);
  pushSection("Short Promotional Caption", c.shortCaption);
  pushSection("Product Description", c.productDescription);
  pushSection("Marketing Tagline", c.tagline);
  pushSection("Call to Action (CTA)", c.callToAction);
  pushSection("Creative Brief", c.creativeBrief);
  pushSection("Visual Design Direction", c.visualDirection);
  pushSection("Hashtags", c.hashtags.join(" "));
  pushSection("Audience Suggestions", c.audienceSuggestions);
  pushSection("Video Ad Script", c.videoAdScript);

  return lines.filter((l) => l !== undefined).join("\n");
}

export function downloadCampaignTxt(campaign: Campaign, product?: Product | null): void {
  const text = formatCampaignAsText(campaign, product);
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const safeName = (campaign.campaignName || "brandora-campaign")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  link.href = url;
  link.download = `${safeName || "brandora-campaign"}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export async function downloadCampaignPdf(
  campaign: Campaign,
  product?: Product | null
): Promise<void> {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 44;
  const maxWidth = pageWidth - margin * 2;
  let y = margin;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - margin) {
      doc.addPage();
      y = margin;
    }
  };

  // Brandora AI Header Banner
  doc.setFillColor(23, 19, 41); // #171329
  doc.roundedRect(margin, y, maxWidth, 68, 8, 8, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("BRANDORA AI", margin + 18, y + 28);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(196, 191, 224);
  doc.text("Give Your Brand a Creative Aura — Marketing Campaign Package", margin + 18, y + 48);
  y += 88;

  // Campaign Title & Meta
  doc.setTextColor(36, 33, 55);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  const titleLines = doc.splitTextToSize(
    campaign.generatedContent.campaignTitle || campaign.campaignName,
    maxWidth
  );
  doc.text(titleLines, margin, y);
  y += titleLines.length * 22 + 6;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(119, 115, 139);
  const metaText = [
    `Objective: ${campaign.campaignObjective}`,
    `Platform: ${campaign.platform}`,
    `Language: ${campaign.language}`,
    `Tone: ${campaign.brandTone}`,
    `Date: ${formatDate(campaign.createdAt)}`,
  ].join("   |   ");
  const metaLines = doc.splitTextToSize(metaText, maxWidth);
  doc.text(metaLines, margin, y);
  y += metaLines.length * 14 + 10;

  if (product) {
    ensureSpace(54);
    doc.setFillColor(248, 247, 252);
    doc.setDrawColor(233, 230, 241);
    doc.roundedRect(margin, y, maxWidth, 46, 6, 6, "FD");
    doc.setTextColor(36, 33, 55);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text(
      `Product: ${product.productName} (${product.category || "General"}) — ${formatCurrency(product.price, product.currency)}`,
      margin + 12,
      y + 20
    );
    doc.setFont("helvetica", "normal");
    doc.setTextColor(119, 115, 139);
    const prodDesc = doc.splitTextToSize(product.description || "No product description.", maxWidth - 24);
    doc.text(prodDesc[0] ?? "", margin + 12, y + 36);
    y += 62;
  }

  const c: CampaignContent = campaign.generatedContent;
  const sections: Array<{ label: string; value: string | string[] }> = [
    { label: "Product Summary", value: c.productSummary },
    { label: "Marketing Headlines", value: c.headlines },
    { label: "Advertising Hooks", value: c.hooks },
    { label: "Facebook Ad Copy", value: c.facebookAdCopy },
    { label: "Instagram Caption", value: c.instagramCaption },
    { label: "Short Promotional Caption", value: c.shortCaption },
    { label: "Product Description", value: c.productDescription },
    { label: "Marketing Tagline", value: c.tagline },
    { label: "Call to Action", value: c.callToAction },
    { label: "Creative Brief", value: c.creativeBrief },
    { label: "Visual Design Direction", value: c.visualDirection },
    { label: "Hashtags", value: c.hashtags.join(" ") },
    { label: "Audience Suggestions", value: c.audienceSuggestions },
    { label: "Video Ad Script", value: c.videoAdScript },
  ];

  sections.forEach(({ label, value }) => {
    if (!value || (Array.isArray(value) && value.length === 0)) return;

    ensureSpace(44);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(99, 91, 255);
    doc.text(label.toUpperCase(), margin, y);
    y += 15;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(36, 33, 55);

    const bodyText = Array.isArray(value)
      ? value.map((v, i) => `${i + 1}. ${v}`).join("\n")
      : value;
    const wrapped = doc.splitTextToSize(bodyText, maxWidth);

    wrapped.forEach((line: string) => {
      ensureSpace(15);
      doc.text(line, margin, y);
      y += 14;
    });

    y += 10;
  });

  const safeName = (campaign.campaignName || "brandora-campaign")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  doc.save(`${safeName || "brandora-campaign"}.pdf`);
}
