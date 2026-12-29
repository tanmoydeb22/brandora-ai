import { Globe, MapPin, MessageSquare, Sparkles, Users } from "lucide-react";
import type { BrandProfileFormValues } from "@/validations/schemas";
import { Badge } from "@/components/ui/Badge";

interface BrandIdentityPreviewProps {
  values: BrandProfileFormValues;
}

export function BrandIdentityPreview({ values }: BrandIdentityPreviewProps) {
  const {
    brandName,
    category,
    description,
    brandTone,
    brandPersonality,
    targetAudience,
    preferredLanguage,
    preferredPlatforms,
    brandColors,
    businessLocation,
    ctaStyle,
    logoUrl,
  } = values;

  return (
    <div className="rounded-feature surface-dark-creative p-6 space-y-5 shadow-xl sticky top-24">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C4B5FD]">
          <Sparkles className="h-3.5 w-3.5 text-[#D946EF]" />
          Live Brand Memory Preview
        </span>
        <Badge variant="dark">{brandTone || "Tone"}</Badge>
      </div>

      {/* Brand Header */}
      <div className="flex items-center gap-3.5">
        {logoUrl ? (
          <img
            src={logoUrl}
            alt={brandName || "Brand logo"}
            className="h-14 w-14 rounded-card object-cover border border-white/15 bg-white"
          />
        ) : (
          <div
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-card text-lg font-bold text-white shadow-md"
            style={{
              background: `linear-gradient(135deg, ${brandColors.primary}, ${brandColors.accent})`,
            }}
          >
            {(brandName || "B").slice(0, 2).toUpperCase()}
          </div>
        )}
        <div className="min-w-0">
          <h3 className="text-lg font-bold text-white truncate">
            {brandName || "Your Brand Name"}
          </h3>
          <p className="text-xs text-[#C4BFE0] truncate">{category || "Business Category"}</p>
          {businessLocation && (
            <p className="inline-flex items-center gap-1 text-[11px] text-[#A5A0BD] mt-0.5">
              <MapPin className="h-3 w-3" /> {businessLocation}
            </p>
          )}
        </div>
      </div>

      {description && (
        <p className="text-xs leading-relaxed text-[#DDD9EE] border-t border-white/10 pt-3.5">
          {description}
        </p>
      )}

      {/* Color Swatches */}
      <div className="space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A5A0BD]">
          Brand Palette
        </p>
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "Primary", hex: brandColors.primary },
            { label: "Secondary", hex: brandColors.secondary },
            { label: "Accent", hex: brandColors.accent },
          ].map((c) => (
            <div
              key={c.label}
              className="rounded-control border border-white/10 bg-white/[0.04] p-2 flex items-center gap-2"
            >
              <span
                className="h-5 w-5 rounded-full border border-white/25 shrink-0"
                style={{ backgroundColor: c.hex }}
              />
              <div className="min-w-0">
                <p className="text-[10px] text-[#A5A0BD]">{c.label}</p>
                <p className="text-[11px] font-mono text-white truncate">{c.hex}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Key Memory Attributes */}
      <div className="space-y-2.5 border-t border-white/10 pt-4 text-xs">
        <div className="flex items-start gap-2">
          <Users className="h-3.5 w-3.5 text-[#8B5CF6] shrink-0 mt-0.5" />
          <div>
            <span className="text-[#A5A0BD]">Audience: </span>
            <span className="text-white">{targetAudience || "Not specified yet"}</span>
          </div>
        </div>

        <div className="flex items-start gap-2">
          <Globe className="h-3.5 w-3.5 text-[#8B5CF6] shrink-0 mt-0.5" />
          <div>
            <span className="text-[#A5A0BD]">Language: </span>
            <span className="text-white">{preferredLanguage}</span>
          </div>
        </div>

        {brandPersonality && (
          <div className="flex items-start gap-2">
            <Sparkles className="h-3.5 w-3.5 text-[#D946EF] shrink-0 mt-0.5" />
            <div>
              <span className="text-[#A5A0BD]">Personality: </span>
              <span className="text-white">{brandPersonality}</span>
            </div>
          </div>
        )}

        {ctaStyle && (
          <div className="flex items-start gap-2">
            <MessageSquare className="h-3.5 w-3.5 text-[#16A34A] shrink-0 mt-0.5" />
            <div>
              <span className="text-[#A5A0BD]">CTA Style: </span>
              <span className="text-white">{ctaStyle}</span>
            </div>
          </div>
        )}
      </div>

      {preferredPlatforms.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
          {preferredPlatforms.map((platform) => (
            <Badge key={platform} variant="dark">
              {platform}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
