import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Palette,
  Package,
  Sparkles,
  History,
  Settings,
  HelpCircle,
  PanelLeftClose,
  PanelLeftOpen,
  LogOut,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Modal } from "@/components/ui/Modal";
import { cn } from "@/utils/cn";
import { useAuth } from "@/contexts/AuthContext";
import { getInitials } from "@/utils/formatters";

const NAV_ITEMS = [
  { to: "/app", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/app/brand", label: "Brand Profile", icon: Palette, end: false },
  { to: "/app/products", label: "My Products", icon: Package, end: false },
  { to: "/app/generator", label: "Campaign Generator", icon: Sparkles, end: false },
  { to: "/app/campaigns", label: "Campaign History", icon: History, end: false },
  { to: "/app/settings", label: "Settings", icon: Settings, end: false },
];

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const [helpOpen, setHelpOpen] = useState(false);

  const displayName = user?.fullName || user?.email?.split("@")[0] || "Account";
  const displayEmail = user?.email || "";

  const handleLogout = async () => {
    await signOut();
    navigate("/");
  };

  const renderContent = (isMobileDrawer: boolean) => {
    const compact = !isMobileDrawer && collapsed;
    return (
      <div className="flex h-full flex-col bg-white dark:bg-[#171329] border-r border-[#E9E6F1] dark:border-[#2A2545]">
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between px-4 border-b border-[#E9E6F1] dark:border-[#2A2545]">
          <Link to="/app" onClick={onCloseMobile} className="focus:outline-none">
            <BrandLogo showWordmark={!compact} size="sm" />
          </Link>

          {isMobileDrawer ? (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close menu"
              className="rounded-control p-1.5 text-[#77738B] hover:bg-[#F8F7FC] dark:hover:bg-[#231E3D]"
            >
              <X className="h-5 w-5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label={compact ? "Expand sidebar" : "Collapse sidebar"}
              className="rounded-control p-1.5 text-[#77738B] hover:bg-[#F8F7FC] dark:hover:bg-[#231E3D] hover:text-[#242137] dark:hover:text-white transition-colors"
            >
              {compact ? (
                <PanelLeftOpen className="h-4 w-4" />
              ) : (
                <PanelLeftClose className="h-4 w-4" />
              )}
            </button>
          )}
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1" aria-label="Workspace navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onCloseMobile}
                title={compact ? item.label : undefined}
                className={({ isActive }) =>
                  cn(
                    "group flex items-center gap-3 rounded-control px-3 py-2.5 text-sm font-medium transition-all",
                    compact && "justify-center px-2",
                    isActive
                      ? "bg-gradient-to-r from-[#635BFF]/12 to-[#8B5CF6]/10 text-[#635BFF] dark:text-[#C4B5FD] shadow-sm border border-[#635BFF]/20"
                      : "text-[#5B5670] dark:text-[#B5B0CE] hover:bg-[#F8F7FC] dark:hover:bg-[#231E3D] hover:text-[#242137] dark:hover:text-white border border-transparent"
                  )
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                {!compact && <span className="truncate">{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Section: Help & User Profile */}
        <div className="border-t border-[#E9E6F1] dark:border-[#2A2545] p-3 space-y-2">
          <button
            type="button"
            onClick={() => setHelpOpen(true)}
            title={compact ? "Help & Workflow Guide" : undefined}
            className={cn(
              "flex w-full items-center gap-3 rounded-control px-3 py-2 text-sm font-medium text-[#5B5670] dark:text-[#B5B0CE] hover:bg-[#F8F7FC] dark:hover:bg-[#231E3D] hover:text-[#242137] dark:hover:text-white transition-colors",
              compact && "justify-center px-2"
            )}
          >
            <HelpCircle className="h-4 w-4 shrink-0" />
            {!compact && <span>Help & Guide</span>}
          </button>

          <div
            className={cn(
              "flex items-center gap-2.5 rounded-card border border-[#E9E6F1] dark:border-[#2A2545] bg-[#F8F7FC] dark:bg-[#11101C] p-2.5",
              compact && "justify-center p-2"
            )}
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#635BFF] to-[#8B5CF6] text-xs font-bold text-white">
              {getInitials(displayName)}
            </div>
            {!compact && (
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-[#242137] dark:text-white truncate">
                  {displayName}
                </p>
                <p className="text-[11px] text-[#77738B] dark:text-[#A5A0BD] truncate">
                  {displayEmail}
                </p>
              </div>
            )}
            {!compact && (
              <button
                type="button"
                onClick={handleLogout}
                title="Sign Out"
                aria-label="Sign Out"
                className="rounded-control p-1.5 text-[#77738B] hover:bg-white dark:hover:bg-[#171329] hover:text-[#EF4444] transition-colors"
              >
                <LogOut className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop Sidebar (~240px expanded, 72px collapsed) */}
      <aside
        className={cn(
          "hidden lg:block shrink-0 transition-all duration-200 no-print",
          collapsed ? "w-[72px]" : "w-[240px]"
        )}
      >
        <div className="sticky top-0 h-screen">{renderContent(false)}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden no-print">
          <div
            className="fixed inset-0 bg-[#11101C]/60 backdrop-blur-sm"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative h-full w-[264px] max-w-[85vw]">{renderContent(true)}</div>
        </div>
      )}

      <Modal
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        title="Brandora AI Workflow Guide"
        description="How to get consistent, high-converting marketing campaigns."
      >
        <ol className="space-y-3 text-sm text-[#5B5670] dark:text-[#C4BFE0] list-decimal pl-5">
          <li>
            <strong className="text-[#242137] dark:text-white">Set up Brand Profile:</strong> Define
            your brand tone, audience, language, and CTA style so every campaign stays on-brand.
          </li>
          <li>
            <strong className="text-[#242137] dark:text-white">Add Products:</strong> Upload clear
            product images (JPEG, PNG, WebP up to 5 MB) along with accurate price and features.
          </li>
          <li>
            <strong className="text-[#242137] dark:text-white">Run Campaign Generator:</strong>{" "}
            Analyze your product, choose platform and language (English, Bangla, Banglish, or
            Bilingual), and generate your structured campaign package.
          </li>
          <li>
            <strong className="text-[#242137] dark:text-white">Edit, Save & Export:</strong>{" "}
            Refine individual sections inline, save to Campaign History, and export to TXT, PDF, or
            Print.
          </li>
        </ol>
      </Modal>
    </>
  );
}
