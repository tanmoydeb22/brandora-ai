import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  Layers,
  Zap,
  CheckCircle2,
  UploadCloud,
  ScanSearch,
  SlidersHorizontal,
  Sparkles,
  Brain,
  Share2,
  Languages,
  History,
  PenLine,
  Download,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { HeroWorkspaceMockup } from "@/components/landing/HeroWorkspaceMockup";
import { LandingCampaignPreview } from "@/components/landing/LandingCampaignPreview";
import { LANDING_USE_CASES } from "@/data/previewData";

const VALUE_PROPS = [
  {
    icon: Clock,
    title: "Save Marketing Time",
    description:
      "Move from product photo to full multi-platform campaign drafts in minutes instead of hours of blank-page writing.",
  },
  {
    icon: Layers,
    title: "Maintain Brand Consistency",
    description:
      "Save your tone, target audience, language, and CTA style once so every product launch sounds unmistakably like you.",
  },
  {
    icon: Zap,
    title: "Generate Content Faster",
    description:
      "Produce ad copy, captions, hooks, product descriptions, hashtags, and creative briefs together in one structured run.",
  },
  {
    icon: CheckCircle2,
    title: "Simplify Campaign Creation",
    description:
      "No prompt engineering required — follow a guided workspace built specifically for online sellers and brand builders.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    icon: UploadCloud,
    title: "Upload Your Product",
    description:
      "Add your product image, price, key features, and target buyers — or pick an existing item from your product library.",
    visualLabel: "JPEG / PNG / WebP · Up to 5 MB",
  },
  {
    step: "02",
    icon: ScanSearch,
    title: "Let AI Understand It",
    description:
      "Multimodal analysis identifies category, visual characteristics, packaging style, and marketing angles without inventing facts.",
    visualLabel: "Facts vs. Suggestions Separated",
  },
  {
    step: "03",
    icon: SlidersHorizontal,
    title: "Customize Your Campaign",
    description:
      "Choose Facebook, Instagram, TikTok, or multi-platform; pick objective, brand tone, and English, Bangla, Banglish, or Bilingual.",
    visualLabel: "Brand Memory Applied Automatically",
  },
  {
    step: "04",
    icon: Sparkles,
    title: "Generate Ready-to-Use Content",
    description:
      "Review 16 structured sections, edit inline, regenerate individual blocks, save to campaign history, and export to TXT or PDF.",
    visualLabel: "Edit · Save · Export PDF/TXT",
  },
];

const FEATURES = [
  {
    icon: ScanSearch,
    title: "AI Product Understanding",
    description:
      "Combines your product image and verified specs into clear visual insights and practical positioning angles.",
  },
  {
    icon: Sparkles,
    title: "Smart Campaign Generation",
    description:
      "Generates headlines, hooks, ad copy, captions, taglines, CTAs, creative briefs, and short video scripts in one pass.",
  },
  {
    icon: Brain,
    title: "Persistent Brand Memory",
    description:
      "Store your brand identity, color palette, audience, and preferred CTA style to shape every future campaign automatically.",
  },
  {
    icon: Share2,
    title: "Multi-Platform Content",
    description:
      "Tailor structure and pacing for Facebook ads, Instagram carousels, TikTok hooks, and e-commerce product pages.",
  },
  {
    icon: Languages,
    title: "Bangla & English Support",
    description:
      "Craft natural copy in English, Bangla, Banglish, or Bilingual Bangla + English for local and international audiences.",
  },
  {
    icon: History,
    title: "Campaign History",
    description:
      "Search, filter by platform or product, revisit, duplicate, and refine past campaigns from one centralized library.",
  },
  {
    icon: PenLine,
    title: "Inline Content Editing",
    description:
      "Edit any generated section directly or regenerate just one block without losing the rest of your campaign.",
  },
  {
    icon: Download,
    title: "Export & Sharing",
    description:
      "Copy individual sections in one click, copy the entire package, print cleanly, or export formatted TXT and PDF briefs.",
  },
];

export function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7FC] dark:bg-[#11101C]">
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden pt-14 pb-20 lg:pt-20 lg:pb-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="lg:col-span-6 space-y-6"
              >
                <Badge variant="brand" className="px-3 py-1">
                  <Sparkles className="h-3.5 w-3.5" />
                  Give Your Brand a Creative Aura
                </Badge>

                <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#242137] dark:text-white leading-[1.1]">
                  Turn Your Products Into{" "}
                  <span className="text-gradient-brand">Powerful Marketing Campaigns.</span>
                </h1>

                <p className="text-base sm:text-lg text-[#77738B] dark:text-[#B5B0CE] leading-relaxed max-w-xl">
                  Upload a product image, define your brand, and let Brandora AI create professional
                  marketing content in seconds.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <Link to="/signup">
                    <Button size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
                      Create Your First Campaign
                    </Button>
                  </Link>
                  <a href="#features">
                    <Button variant="outline" size="lg">
                      Explore Features
                    </Button>
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-[#77738B] dark:text-[#A5A0BD]">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" />
                    Bangla, English & Banglish ready
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" />
                    Structured 16-section campaigns
                  </span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="lg:col-span-6"
              >
                <HeroWorkspaceMockup />
              </motion.div>
            </div>
          </div>
        </section>

        {/* TRUST / VALUE PROPOSITION SECTION */}
        <section className="py-16 border-y border-[#E9E6F1] dark:border-[#2A2545] bg-white dark:bg-[#171329]/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {VALUE_PROPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-card border border-[#E9E6F1] dark:border-[#2A2545] bg-[#F8F7FC] dark:bg-[#171329] p-5 space-y-2.5"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-control bg-[#635BFF]/10 text-[#635BFF] dark:text-[#A8A3FF]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-sm font-semibold text-[#242137] dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#77738B] dark:text-[#A5A0BD]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
              <Badge variant="violet">Structured Marketing Workflow</Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#242137] dark:text-white">
                From Product to Powerful Campaign — In Four Guided Steps
              </h2>
              <p className="text-sm sm:text-base text-[#77738B] dark:text-[#A5A0BD]">
                Skip blank prompt boxes. Brandora AI guides every product drop through a repeatable,
                brand-consistent marketing pipeline.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {HOW_IT_WORKS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="surface-card p-6 flex flex-col justify-between hover:shadow-card-hover transition-shadow"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-card bg-gradient-to-br from-[#635BFF]/15 to-[#8B5CF6]/15 text-[#635BFF] dark:text-[#A8A3FF]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-bold tracking-widest text-[#8B5CF6]">
                          STEP {item.step}
                        </span>
                      </div>
                      <h3 className="text-base font-semibold text-[#242137] dark:text-white">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#77738B] dark:text-[#A5A0BD]">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#E9E6F1] dark:border-[#2A2545]">
                      <span className="text-xs font-medium text-[#635BFF] dark:text-[#A8A3FF]">
                        {item.visualLabel}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section
          id="features"
          className="py-20 lg:py-24 bg-white dark:bg-[#171329]/40 border-y border-[#E9E6F1] dark:border-[#2A2545]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
              <Badge variant="brand">Built for Real Sellers</Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#242137] dark:text-white">
                Everything You Need in a Modern Marketing Workspace
              </h2>
              <p className="text-sm sm:text-base text-[#77738B] dark:text-[#A5A0BD]">
                More than a chat box — Brandora AI connects persistent brand memory, reusable
                product catalogs, and editable multi-platform campaign packages.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="rounded-feature border border-[#E9E6F1] dark:border-[#2A2545] bg-[#F8F7FC] dark:bg-[#171329] p-6 space-y-3 hover:border-[#635BFF]/40 transition-colors"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-control bg-white dark:bg-[#11101C] border border-[#E9E6F1] dark:border-[#2A2545] text-[#635BFF] dark:text-[#A8A3FF] shadow-sm">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-semibold text-[#242137] dark:text-white">
                      {feature.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#77738B] dark:text-[#A5A0BD]">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CAMPAIGN PREVIEW SECTION */}
        <section id="campaign-preview" className="py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
              <Badge variant="magenta">Interactive Campaign Preview</Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#242137] dark:text-white">
                See What a Complete Campaign Package Looks Like
              </h2>
              <p className="text-sm sm:text-base text-[#77738B] dark:text-[#A5A0BD]">
                Explore a realistic sample campaign for a Bangladeshi boutique fashion brand —
                complete with bilingual ad copy, Instagram captions, taglines, and visual direction.
              </p>
            </div>

            <LandingCampaignPreview />
          </div>
        </section>

        {/* USE CASES */}
        <section
          id="use-cases"
          className="py-20 lg:py-24 bg-white dark:bg-[#171329]/40 border-y border-[#E9E6F1] dark:border-[#2A2545]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
              <Badge variant="brand">Tailored Across Categories</Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#242137] dark:text-white">
                Built for Growing Online Businesses & Creators
              </h2>
              <p className="text-sm sm:text-base text-[#77738B] dark:text-[#A5A0BD]">
                From Dhaka Facebook boutiques to international e-commerce brands, Brandora AI adapts
                tone, language, and format to every product niche.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {LANDING_USE_CASES.map((item) => (
                <div
                  key={item.category}
                  className="surface-card overflow-hidden flex flex-col hover:shadow-card-hover transition-shadow"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#171329]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute top-3 left-3">
                      <Badge variant="dark">{item.category}</Badge>
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-1.5">
                      <h3 className="text-base font-semibold text-[#242137] dark:text-white">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#77738B] dark:text-[#A5A0BD] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <div className="pt-2">
                      <Badge variant="brand">{item.sampleTag}</Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT + FINAL CTA */}
        <section id="about" className="py-20 lg:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-hero surface-dark-creative p-8 sm:p-14 text-center space-y-6 shadow-2xl relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-56 w-96 rounded-full bg-gradient-to-r from-[#635BFF]/30 via-[#8B5CF6]/25 to-[#D946EF]/30 blur-3xl"
              />
              <div className="relative space-y-4">
                <Badge variant="dark">Brand + Aura</Badge>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                  Your Next Great Campaign Starts Here.
                </h2>
                <p className="text-sm sm:text-base text-[#C4BFE0] max-w-2xl mx-auto leading-relaxed">
                  Let Brandora AI turn your product ideas into powerful marketing content — crafted
                  with your brand identity, ready to edit, save, and launch across every channel.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3.5 pt-3">
                  <Link to="/signup">
                    <Button size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
                      Start Creating
                    </Button>
                  </Link>
                  <Link to="/signin">
                    <Button
                      variant="outline"
                      size="lg"
                      className="bg-white/5 text-white border-white/20 hover:bg-white/15 hover:text-white"
                    >
                      Sign In
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
