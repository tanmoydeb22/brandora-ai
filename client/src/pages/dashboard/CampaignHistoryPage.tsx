import { useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  Search,
  Sparkles,
  CopyPlus,
  Trash2,
  Download,
  Calendar,
  History,
  ExternalLink,
  LayoutGrid,
  List,
} from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Select } from "@/components/ui/FormControls";
import { EmptyState } from "@/components/ui/Feedback";
import { ConfirmationDialog } from "@/components/ui/Modal";
import { useWorkspaceData } from "@/hooks/useWorkspaceData";
import { useToast } from "@/contexts/ToastContext";
import { downloadCampaignPdf } from "@/utils/exportCampaign";
import { formatDate } from "@/utils/formatters";
import type { Campaign } from "@/types";

export function CampaignHistoryPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { campaigns, products, duplicateCampaign, deleteCampaign } = useWorkspaceData();
  const { toast } = useToast();

  const [search, setSearch] = useState(searchParams.get("q") || "");
  const [platformFilter, setPlatformFilter] = useState("all");
  const [productFilter, setProductFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [deleting, setDeleting] = useState<Campaign | null>(null);

  const filteredCampaigns = useMemo(() => {
    const now = Date.now();
    return campaigns
      .filter((c) => {
        const q = search.trim().toLowerCase();
        const matchesSearch =
          !q ||
          c.campaignName.toLowerCase().includes(q) ||
          (c.productNameSnapshot || "").toLowerCase().includes(q) ||
          c.campaignObjective.toLowerCase().includes(q);
        const matchesPlatform = platformFilter === "all" || c.platform === platformFilter;
        const matchesProduct = productFilter === "all" || c.productId === productFilter;

        let matchesDate = true;
        if (dateFilter !== "all") {
          const days = Number(dateFilter);
          const created = new Date(c.createdAt).getTime();
          matchesDate = now - created <= days * 24 * 60 * 60 * 1000;
        }
        return matchesSearch && matchesPlatform && matchesProduct && matchesDate;
      })
      .sort((a, b) =>
        sortBy === "oldest"
          ? a.createdAt.localeCompare(b.createdAt)
          : b.createdAt.localeCompare(a.createdAt)
      );
  }, [campaigns, search, platformFilter, productFilter, dateFilter, sortBy]);

  const handleDuplicate = async (id: string) => {
    try {
      const copy = await duplicateCampaign(id);
      if (copy) {
        toast({ title: "Campaign duplicated", variant: "success" });
      }
    } catch (err) {
      toast({
        title: "Failed to duplicate campaign",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "error",
      });
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleting) return;
    try {
      await deleteCampaign(deleting.id);
      toast({ title: "Campaign deleted", variant: "info" });
      setDeleting(null);
    } catch (err) {
      toast({
        title: "Failed to delete campaign",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "error",
      });
    }
  };

  const renderCards = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {filteredCampaigns.map((camp) => {
        const linkedProduct = products.find((p) => p.id === camp.productId) ?? null;
        return (
          <article
            key={camp.id}
            className="surface-card overflow-hidden flex flex-col hover:shadow-card-hover transition-shadow"
          >
            <div className="p-5 flex items-start gap-4">
              <div className="h-20 w-20 rounded-card overflow-hidden bg-[#171329] shrink-0">
                {camp.productImageSnapshot ? (
                  <img
                    src={camp.productImageSnapshot}
                    alt={camp.campaignName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center text-white/40">
                    <Sparkles className="h-6 w-6" />
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge variant="brand">{camp.platform}</Badge>
                  <Badge variant="neutral">{camp.language}</Badge>
                </div>
                <h3 className="text-base font-semibold text-[#242137] dark:text-white truncate">
                  {camp.campaignName}
                </h3>
                <p className="text-xs text-[#77738B] dark:text-[#A5A0BD] truncate">
                  {camp.productNameSnapshot || linkedProduct?.productName || "Custom Product"} ·{" "}
                  {camp.campaignObjective}
                </p>
                <p className="inline-flex items-center gap-1 text-[11px] text-[#77738B]">
                  <Calendar className="h-3 w-3" /> {formatDate(camp.createdAt)}
                </p>
              </div>
            </div>

            <div className="px-5 py-3 bg-[#F8F7FC] dark:bg-[#11101C]/70 border-t border-[#E9E6F1] dark:border-[#2A2545] flex flex-wrap items-center justify-between gap-2">
              <Button
                size="sm"
                onClick={() => navigate(`/app/campaigns/${camp.id}`)}
                leftIcon={<ExternalLink className="h-3.5 w-3.5" />}
              >
                Open &amp; Edit
              </Button>
              <div className="flex items-center gap-1.5">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={async () => {
                    await downloadCampaignPdf(camp, linkedProduct);
                    toast({ title: "Downloaded campaign PDF", variant: "success" });
                  }}
                  title="Export PDF"
                  aria-label="Export PDF"
                >
                  <Download className="h-3.5 w-3.5" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDuplicate(camp.id)}
                  title="Duplicate campaign"
                  aria-label="Duplicate campaign"
                >
                  <CopyPlus className="h-3.5 w-3.5" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setDeleting(camp)}
                  title="Delete campaign"
                  aria-label="Delete campaign"
                  className="hover:border-[#EF4444]/50 hover:text-[#EF4444]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Campaign History"
        description="Search, filter, edit, duplicate, and export all saved marketing campaigns."
        actions={
          <div className="flex items-center gap-2">
            <div className="hidden lg:inline-flex rounded-control border border-[#E9E6F1] dark:border-[#2A2545] bg-white dark:bg-[#171329] p-1">
              <button
                type="button"
                onClick={() => setViewMode("cards")}
                aria-label="Card view"
                className={`rounded px-2.5 py-1 text-xs font-medium inline-flex items-center gap-1.5 transition-colors ${
                  viewMode === "cards"
                    ? "bg-[#635BFF]/10 text-[#635BFF]"
                    : "text-[#77738B] hover:text-[#242137] dark:hover:text-white"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" /> Cards
              </button>
              <button
                type="button"
                onClick={() => setViewMode("table")}
                aria-label="Table view"
                className={`rounded px-2.5 py-1 text-xs font-medium inline-flex items-center gap-1.5 transition-colors ${
                  viewMode === "table"
                    ? "bg-[#635BFF]/10 text-[#635BFF]"
                    : "text-[#77738B] hover:text-[#242137] dark:hover:text-white"
                }`}
              >
                <List className="h-3.5 w-3.5" /> Table
              </button>
            </div>
            <Link to="/app/generator">
              <Button leftIcon={<Sparkles className="h-4 w-4" />}>New Campaign</Button>
            </Link>
          </div>
        }
      />

      {/* Filters */}
      <div className="surface-card p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
        <div className="sm:col-span-2 lg:col-span-4 relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#77738B]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search campaigns or products..."
            className="h-10 w-full rounded-control border border-[#E9E6F1] dark:border-[#2A2545] bg-[#F8F7FC] dark:bg-[#11101C] pl-9 pr-3 text-sm text-[#242137] dark:text-white placeholder:text-[#77738B] focus:outline-none focus:border-[#635BFF]"
          />
        </div>
        <div className="lg:col-span-2">
          <Select
            aria-label="Filter by platform"
            value={platformFilter}
            onChange={(e) => setPlatformFilter(e.target.value)}
            options={[
              { label: "All Platforms", value: "all" },
              { label: "Facebook", value: "Facebook" },
              { label: "Instagram", value: "Instagram" },
              { label: "TikTok", value: "TikTok" },
              { label: "General E-commerce", value: "General E-commerce" },
              { label: "Multiple Platforms", value: "Multiple Platforms" },
            ]}
          />
        </div>
        <div className="lg:col-span-2">
          <Select
            aria-label="Filter by product"
            value={productFilter}
            onChange={(e) => setProductFilter(e.target.value)}
            options={[
              { label: "All Products", value: "all" },
              ...products.map((p) => ({ label: p.productName, value: p.id })),
            ]}
          />
        </div>
        <div className="lg:col-span-2">
          <Select
            aria-label="Filter by date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            options={[
              { label: "Any Date", value: "all" },
              { label: "Last 7 days", value: "7" },
              { label: "Last 30 days", value: "30" },
              { label: "Last 90 days", value: "90" },
            ]}
          />
        </div>
        <div className="lg:col-span-2">
          <Select
            aria-label="Sort campaigns"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            options={[
              { label: "Newest first", value: "newest" },
              { label: "Oldest first", value: "oldest" },
            ]}
          />
        </div>
      </div>

      {/* Campaign List */}
      {filteredCampaigns.length === 0 ? (
        <EmptyState
          icon={<History className="h-7 w-7" />}
          title={campaigns.length === 0 ? "No saved campaigns yet" : "No campaigns match your filters"}
          description={
            campaigns.length === 0
              ? "Generate your first campaign in the Campaign Generator and save it to build your marketing library."
              : "Try clearing one or more filters to view all saved campaigns."
          }
          action={
            campaigns.length === 0 ? (
              <Link to="/app/generator">
                <Button leftIcon={<Sparkles className="h-4 w-4" />}>Create Your First Campaign</Button>
              </Link>
            ) : (
              <Button
                variant="outline"
                onClick={() => {
                  setSearch("");
                  setPlatformFilter("all");
                  setProductFilter("all");
                  setDateFilter("all");
                }}
              >
                Reset Filters
              </Button>
            )
          }
        />
      ) : viewMode === "table" ? (
        <>
          <div className="hidden lg:block surface-card overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E9E6F1] dark:border-[#2A2545] text-[11px] font-semibold uppercase tracking-wider text-[#77738B]">
                  <th className="py-3.5 px-5">Campaign</th>
                  <th className="py-3.5 px-4">Product</th>
                  <th className="py-3.5 px-4">Platform</th>
                  <th className="py-3.5 px-4">Language</th>
                  <th className="py-3.5 px-4">Created</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E9E6F1] dark:divide-[#2A2545] text-sm">
                {filteredCampaigns.map((camp) => {
                  const linkedProduct = products.find((p) => p.id === camp.productId) ?? null;
                  return (
                    <tr
                      key={camp.id}
                      className="hover:bg-[#F8F7FC] dark:hover:bg-[#1E1936] transition-colors"
                    >
                      <td className="py-3.5 px-5">
                        <div className="font-semibold text-[#242137] dark:text-white">
                          {camp.campaignName}
                        </div>
                        <div className="text-xs text-[#77738B]">{camp.campaignObjective}</div>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#5B5670] dark:text-[#C4BFE0]">
                        {camp.productNameSnapshot || linkedProduct?.productName || "Custom Product"}
                      </td>
                      <td className="py-3.5 px-4">
                        <Badge variant="brand">{camp.platform}</Badge>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#5B5670] dark:text-[#C4BFE0]">
                        {camp.language}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#77738B]">
                        {formatDate(camp.createdAt)}
                      </td>
                      <td className="py-3.5 px-5">
                        <div className="flex items-center justify-end gap-1.5">
                          <Button
                            size="sm"
                            onClick={() => navigate(`/app/campaigns/${camp.id}`)}
                            leftIcon={<ExternalLink className="h-3.5 w-3.5" />}
                          >
                            Open
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={async () => {
                              await downloadCampaignPdf(camp, linkedProduct);
                              toast({ title: "Downloaded campaign PDF", variant: "success" });
                            }}
                            aria-label="Export PDF"
                          >
                            <Download className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDuplicate(camp.id)}
                            aria-label="Duplicate campaign"
                          >
                            <CopyPlus className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setDeleting(camp)}
                            aria-label="Delete campaign"
                            className="hover:border-[#EF4444]/50 hover:text-[#EF4444]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="lg:hidden">{renderCards()}</div>
        </>
      ) : (
        renderCards()
      )}

      <ConfirmationDialog
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Campaign"
        description={`Permanently delete "${deleting?.campaignName}" from Campaign History?`}
        confirmLabel="Delete Campaign"
        destructive
      />
    </div>
  );
}
