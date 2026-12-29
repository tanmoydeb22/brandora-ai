import { Link, useNavigate } from "react-router-dom";
import {
  Sparkles,
  Package,
  Palette,
  History,
  ArrowRight,
  Plus,
  Calendar,
  Layers,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/Feedback";
import { useAuth } from "@/contexts/AuthContext";
import { useWorkspaceData } from "@/hooks/useWorkspaceData";
import { Skeleton } from "@/components/ui/Feedback";
import { formatCurrency, formatDate } from "@/utils/formatters";

export function OverviewPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { brand, products, campaigns, isLoading } = useWorkspaceData();

  const firstName = (user?.fullName || user?.email?.split("@")[0] || "Creator").split(" ")[0];

  const isBrandNewWorkspace = products.length === 0 && campaigns.length === 0;

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <section className="rounded-feature surface-dark-creative p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gradient-to-br from-[#635BFF]/30 via-[#8B5CF6]/20 to-[#D946EF]/25 blur-3xl"
        />
        <div className="relative space-y-2 max-w-xl">
          <div className="flex items-center gap-2">
            <Badge variant="dark">
              {brand ? `Active Brand: ${brand.brandName}` : "Brand Profile Pending"}
            </Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Welcome back, {firstName}
          </h1>
          <p className="text-sm text-[#C4BFE0] leading-relaxed">
            Turn your product photos and saved brand preferences into polished, multi-platform
            campaigns ready to edit and export.
          </p>
        </div>

        <div className="relative flex flex-wrap gap-3 shrink-0">
          <Link to="/app/generator">
            <Button size="lg" leftIcon={<Sparkles className="h-4 w-4" />}>
              Create Campaign
            </Button>
          </Link>
        </div>
      </section>

      {/* Real / Preview Usage Summary */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          {
            label: "Saved Products",
            value: products.length,
            helper: "Reusable in Campaign Generator",
            icon: Package,
            accent: "text-[#635BFF] bg-[#635BFF]/10",
          },
          {
            label: "Saved Campaigns",
            value: campaigns.length,
            helper: "Editable & export-ready packages",
            icon: History,
            accent: "text-[#8B5CF6] bg-[#8B5CF6]/10",
          },
          {
            label: "Brand Identity",
            value: brand ? "Configured" : "Not Set",
            helper: brand ? `${brand.brandTone} · ${brand.preferredLanguage}` : "Set up brand memory",
            icon: Palette,
            accent: "text-[#D946EF] bg-[#D946EF]/10",
          },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="surface-card p-5 flex items-start justify-between gap-3">
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#77738B] dark:text-[#A5A0BD]">
                  {stat.label}
                </p>
                <p className="text-2xl font-bold text-[#242137] dark:text-white">{stat.value}</p>
                <p className="text-xs text-[#77738B] dark:text-[#A5A0BD]">{stat.helper}</p>
              </div>
              <div className={`flex h-10 w-10 items-center justify-center rounded-control ${stat.accent}`}>
                <Icon className="h-5 w-5" />
              </div>
            </div>
          );
        })}
      </section>

      {/* Quick Action Cards */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-[#77738B] dark:text-[#A5A0BD]">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              title: "Generate Campaign",
              description: "Upload or pick a product and produce a full 16-section marketing package.",
              icon: Sparkles,
              to: "/app/generator",
              cta: "Launch Studio",
            },
            {
              title: "Add Product",
              description: "Save product images, pricing, and verified features for reusable campaigns.",
              icon: Plus,
              to: "/app/products",
              cta: "Manage Products",
            },
            {
              title: "Edit Brand Profile",
              description: "Update brand colors, tone, target audience, and preferred Bangla/English style.",
              icon: Palette,
              to: "/app/brand",
              cta: "Open Brand Memory",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.title}
                to={card.to}
                className="surface-card p-5 flex flex-col justify-between gap-4 hover:border-[#635BFF]/40 hover:shadow-card-hover transition-all group"
              >
                <div className="space-y-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-control bg-gradient-to-br from-[#635BFF]/12 to-[#8B5CF6]/12 text-[#635BFF] dark:text-[#C4B5FD]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-[#242137] dark:text-white">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#77738B] dark:text-[#A5A0BD] leading-relaxed">
                    {card.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#635BFF] group-hover:translate-x-0.5 transition-transform">
                  {card.cta} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {isLoading ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-3">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
          </div>
          <div className="lg:col-span-5">
            <Skeleton className="h-52 w-full" />
          </div>
        </div>
      ) : isBrandNewWorkspace ? (
        <EmptyState
          icon={<Layers className="h-7 w-7" />}
          title="Welcome to Your Brandora AI Workspace"
          description="Start by saving your brand profile or uploading your first product image. Brandora AI will guide you step-by-step into a ready-to-use marketing campaign."
          action={
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link to="/app/generator">
                <Button leftIcon={<Sparkles className="h-4 w-4" />}>
                  Create Your First Campaign
                </Button>
              </Link>
              <Link to="/app/brand">
                <Button variant="outline">Configure Brand Profile</Button>
              </Link>
            </div>
          }
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Recent Campaigns */}
          <section className="lg:col-span-7 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#242137] dark:text-white">
                Recent Campaigns
              </h2>
              <Link
                to="/app/campaigns"
                className="text-xs font-semibold text-[#635BFF] hover:underline"
              >
                View all
              </Link>
            </div>

            {campaigns.length === 0 ? (
              <EmptyState
                icon={<History className="h-6 w-6" />}
                title="No campaigns saved yet"
                description="Generate and save your first campaign to access it here."
                action={
                  <Link to="/app/generator">
                    <Button size="sm">Create Campaign</Button>
                  </Link>
                }
              />
            ) : (
              <div className="space-y-3">
                {campaigns.slice(0, 4).map((camp) => (
                  <div
                    key={camp.id}
                    className="surface-card p-4 flex flex-col sm:flex-row sm:items-center gap-4 hover:shadow-card-hover transition-shadow"
                  >
                    <div className="h-16 w-16 rounded-control overflow-hidden bg-[#171329] shrink-0">
                      {camp.productImageSnapshot ? (
                        <img
                          src={camp.productImageSnapshot}
                          alt={camp.campaignName}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="h-full w-full flex items-center justify-center text-white/40">
                          <Sparkles className="h-5 w-5" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-semibold text-[#242137] dark:text-white truncate">
                          {camp.campaignName}
                        </h3>
                        <Badge variant="brand">{camp.platform}</Badge>
                      </div>
                      <p className="text-xs text-[#77738B] dark:text-[#A5A0BD] truncate">
                        {camp.productNameSnapshot || "Custom product"} · {camp.language}
                      </p>
                      <p className="inline-flex items-center gap-1 text-[11px] text-[#77738B]">
                        <Calendar className="h-3 w-3" /> {formatDate(camp.createdAt)}
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => navigate(`/app/campaigns/${camp.id}`)}
                    >
                      View Campaign
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Product Library Preview */}
          <section className="lg:col-span-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#242137] dark:text-white">
                Product Library
              </h2>
              <Link
                to="/app/products"
                className="text-xs font-semibold text-[#635BFF] hover:underline"
              >
                Manage library
              </Link>
            </div>

            {products.length === 0 ? (
              <EmptyState
                icon={<Package className="h-6 w-6" />}
                title="No products added yet"
                description="Add products once and reuse them across seasonal campaigns."
                action={
                  <Link to="/app/products">
                    <Button size="sm">Add Product</Button>
                  </Link>
                }
              />
            ) : (
              <div className="surface-card divide-y divide-[#E9E6F1] dark:divide-[#2A2545]">
                {products.slice(0, 4).map((product) => (
                  <div key={product.id} className="p-3.5 flex items-center gap-3">
                    <img
                      src={product.imageUrl}
                      alt={product.productName}
                      className="h-12 w-12 rounded-control object-cover bg-[#171329] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#242137] dark:text-white truncate">
                        {product.productName}
                      </p>
                      <p className="text-xs text-[#77738B] dark:text-[#A5A0BD]">
                        {product.category} · {formatCurrency(product.price, product.currency)}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => navigate(`/app/generator?productId=${product.id}`)}
                    >
                      Use
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
