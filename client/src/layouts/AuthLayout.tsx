import React from "react";
import { Link } from "react-router-dom";
import { Sparkles, ShieldCheck, Layers, Languages } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Badge } from "@/components/ui/Badge";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#F8F7FC] dark:bg-[#11101C]">
      {/* Left Brand Showcase (Desktop) */}
      <div className="hidden lg:flex lg:col-span-5 surface-dark-creative p-10 flex-col justify-between relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-gradient-to-tr from-[#635BFF]/30 via-[#8B5CF6]/25 to-[#D946EF]/30 blur-3xl"
        />

        <div className="relative flex items-center justify-between">
          <Link to="/">
            <BrandLogo inverted />
          </Link>
          <Badge variant="dark">Marketing Copilot</Badge>
        </div>

        <div className="relative space-y-8 my-auto py-10">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#C4B5FD]">
              Give Your Brand a Creative Aura
            </p>
            <h2 className="text-3xl font-bold leading-tight text-white">
              Structured campaigns built around your real products and brand voice.
            </h2>
            <p className="text-sm text-[#B8B3CF] leading-relaxed">
              Save your brand identity once, upload product images, and produce editable
              multi-platform campaigns in English, Bangla, or Banglish.
            </p>
          </div>

          <div className="space-y-3.5">
            {[
              {
                icon: Layers,
                title: "Persistent Brand Memory",
                text: "Consistent tone, audience, and CTA style across every product.",
              },
              {
                icon: Languages,
                title: "Bangla, English & Banglish",
                text: "Tailored for local online sellers and international storefronts.",
              },
              {
                icon: ShieldCheck,
                title: "Private & Row-Level Secured",
                text: "Your brand data, products, and campaigns stay private to your account.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-card border border-white/10 bg-white/[0.04] p-3.5"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-control bg-[#635BFF]/20 text-[#C4B5FD]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">{item.title}</p>
                    <p className="text-xs text-[#B8B3CF] mt-0.5">{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative flex items-center gap-2 text-xs text-[#A5A0BD]">
          <Sparkles className="h-3.5 w-3.5 text-[#D946EF]" />
          <span>From Product to Powerful Campaign — In Seconds.</span>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="lg:col-span-7 flex flex-col justify-center px-4 py-10 sm:px-8 lg:px-14">
        <div className="mx-auto w-full max-w-md space-y-6">
          <div className="flex items-center justify-between lg:hidden">
            <Link to="/">
              <BrandLogo />
            </Link>
          </div>

          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#242137] dark:text-white">
              {title}
            </h1>
            <p className="text-sm text-[#77738B] dark:text-[#A5A0BD]">{subtitle}</p>
          </div>

          <div className="surface-card p-6 sm:p-7">{children}</div>
        </div>
      </div>
    </div>
  );
}
