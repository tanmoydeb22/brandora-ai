import { Sparkles, Palette, Globe, CheckCircle2, Tag } from "lucide-react";
import { PREVIEW_IMAGES } from "@/data/previewData";
import { Badge } from "@/components/ui/Badge";

export function HeroWorkspaceMockup() {
  return (
    <div className="relative">
      {/* Controlled subtle gradient aura behind panel */}
      <div
        aria-hidden="true"
        className="absolute -inset-3 rounded-[24px] bg-gradient-to-tr from-[#635BFF]/20 via-[#8B5CF6]/15 to-[#D946EF]/20 blur-2xl"
      />

      <div className="relative rounded-hero surface-dark-creative p-5 sm:p-6 shadow-2xl overflow-hidden">
        {/* Top window chrome */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5 mb-5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#16A34A]/80" />
            <span className="ml-2 text-xs font-medium text-[#C4BFE0]">
              Brandora AI · Campaign Workspace Preview
            </span>
          </div>
          <Badge variant="dark" className="text-[11px]">
            <Sparkles className="h-3 w-3 text-[#D946EF]" />
            Sample Output
          </Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
          {/* Left: Product + Brand Identity */}
          <div className="sm:col-span-5 space-y-3">
            <div className="overflow-hidden rounded-card border border-white/10 bg-[#11101C]">
              <img
                src={PREVIEW_IMAGES.jamdaniDress}
                alt="Sample Pastel Violet Handloom Jamdani Midi Dress"
                className="aspect-[16/9] w-full object-cover"
              />
              <div className="p-3 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-white truncate">
                    Pastel Jamdani Midi Dress
                  </p>
                  <span className="text-[11px] font-semibold text-[#C4B5FD]">৳3,450</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-[#D8D4EC]">
                    Handloom Fashion
                  </span>
                  <span className="rounded-full bg-[#635BFF]/25 px-2 py-0.5 text-[10px] text-[#C4B5FD]">
                    Visible: Pastel Motif
                  </span>
                </div>
              </div>
            </div>

            {/* Brand Memory Card */}
            <div className="rounded-card border border-white/10 bg-white/[0.04] p-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white">
                  <Palette className="h-3.5 w-3.5 text-[#8B5CF6]" />
                  Brand Memory Active
                </span>
                <div className="flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#635BFF]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#8B5CF6]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#D946EF]" />
                </div>
              </div>
              <p className="text-[11px] text-[#B8B3CF]">
                Noor & Loom Studio · Friendly Tone · Bangla + English
              </p>
            </div>
          </div>

          {/* Right: AI Analysis + Generated Campaign Copy */}
          <div className="sm:col-span-7 space-y-3">
            {/* AI Analysis Pill */}
            <div className="rounded-card border border-[#8B5CF6]/30 bg-[#635BFF]/10 p-3 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#C4B5FD]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" />
                AI Product Understanding
              </div>
              <p className="text-[11px] leading-relaxed text-[#E4E1F4]">
                Category: Festive Daywear · Angles: Breathable heritage weave, modern ready-to-wear
                silhouette, fast Dhaka delivery.
              </p>
            </div>

            {/* Headline Card */}
            <div className="rounded-card border border-white/10 bg-white/[0.05] p-3.5 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#A5A0BD]">
                  Generated Headline
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] text-[#D946EF]">
                  <Globe className="h-3 w-3" /> Bilingual
                </span>
              </div>
              <p className="text-sm font-semibold text-white leading-snug">
                ঐতিহ্যের ছোঁয়ায় আধুনিক এলিগেন্স — Effortless Festive Grace
              </p>
            </div>

            {/* Social Caption Preview */}
            <div className="rounded-card border border-white/10 bg-white/[0.05] p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#A5A0BD]">
                  Facebook & Instagram Caption
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] text-[#16A34A]">
                  <Tag className="h-3 w-3" /> Ready to Edit
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[#DDD9EE]">
                Soft pastel tones meet timeless Jamdani craft. Designed with breathable weave and
                soft inner lining for all-day festive comfort — ৳3,450 (Sizes S–XL). Inbox us to
                reserve your size today!
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {["#NoorAndLoom", "#JamdaniMidi", "#DhakaBoutique"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-white/10 px-2 py-0.5 text-[10px] text-[#C4B5FD]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
