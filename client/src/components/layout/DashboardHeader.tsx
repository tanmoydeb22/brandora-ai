import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Menu,
  Search,
  Sparkles,
  Sun,
  Moon,
  ChevronRight,
  LogOut,
  Settings,
  Palette,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useTheme } from "@/contexts/ThemeContext";
import { useAuth } from "@/contexts/AuthContext";
import { getInitials } from "@/utils/formatters";

const ROUTE_TITLES: Record<string, { title: string; parent?: string }> = {
  "/app": { title: "Overview" },
  "/app/brand": { title: "Brand Profile", parent: "Workspace" },
  "/app/products": { title: "My Products", parent: "Workspace" },
  "/app/generator": { title: "Campaign Generator", parent: "Studio" },
  "/app/campaigns": { title: "Campaign History", parent: "Library" },
  "/app/settings": { title: "Settings", parent: "Account" },
};

interface DashboardHeaderProps {
  onOpenMobileMenu: () => void;
}

export function DashboardHeader({ onOpenMobileMenu }: DashboardHeaderProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { resolvedTheme, toggleTheme } = useTheme();
  const { user, signOut } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const meta = location.pathname.startsWith("/app/campaigns/")
    ? { title: "Campaign Details", parent: "Campaign History" }
    : ROUTE_TITLES[location.pathname] || { title: "Workspace" };

  const displayName = user?.fullName || user?.email?.split("@")[0] || "User";

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    navigate(`/app/campaigns?q=${encodeURIComponent(q)}`);
  };

  const handleSignOut = async () => {
    setMenuOpen(false);
    await signOut();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-[#E9E6F1] dark:border-[#2A2545] bg-white/90 dark:bg-[#171329]/90 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between gap-4 no-print">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden flex h-9 w-9 items-center justify-center rounded-control border border-[#E9E6F1] dark:border-[#2A2545] text-[#242137] dark:text-white"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-xs text-[#77738B] dark:text-[#A5A0BD]">
            <span className="hidden sm:inline">Brandora AI</span>
            {meta.parent && (
              <>
                <ChevronRight className="hidden sm:inline h-3.5 w-3.5" />
                <span className="hidden sm:inline">{meta.parent}</span>
              </>
            )}
          </div>
          <h2 className="text-base sm:text-lg font-semibold text-[#242137] dark:text-white truncate">
            {meta.title}
          </h2>
        </div>
      </div>

      <div className="flex items-center gap-2.5 sm:gap-3">
        <form onSubmit={handleSearchSubmit} className="hidden md:block relative w-56 lg:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#77738B]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search campaigns..."
            className="h-9 w-full rounded-control border border-[#E9E6F1] dark:border-[#2A2545] bg-[#F8F7FC] dark:bg-[#11101C] pl-9 pr-3 text-xs text-[#242137] dark:text-white placeholder:text-[#77738B] focus:outline-none focus:border-[#635BFF]"
          />
        </form>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle color theme"
          className="flex h-9 w-9 items-center justify-center rounded-control border border-[#E9E6F1] dark:border-[#2A2545] bg-[#F8F7FC] dark:bg-[#11101C] text-[#77738B] hover:text-[#242137] dark:hover:text-white transition-colors"
        >
          {resolvedTheme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        <Link to="/app/generator">
          <Button size="sm" leftIcon={<Sparkles className="h-3.5 w-3.5" />}>
            <span className="hidden sm:inline">Create Campaign</span>
            <span className="sm:hidden">Create</span>
          </Button>
        </Link>

        {/* User Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Account menu"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#635BFF] to-[#8B5CF6] text-xs font-bold text-white ring-2 ring-transparent hover:ring-[#635BFF]/30 transition-all"
          >
            {getInitials(displayName)}
          </button>

          {menuOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setMenuOpen(false)}
                aria-hidden="true"
              />
              <div className="absolute right-0 mt-2 z-50 w-56 rounded-card border border-[#E9E6F1] dark:border-[#2A2545] bg-white dark:bg-[#171329] p-1.5 shadow-card-hover">
                <div className="px-3 py-2 border-b border-[#E9E6F1] dark:border-[#2A2545] mb-1">
                  <p className="text-xs font-semibold text-[#242137] dark:text-white truncate">
                    {displayName}
                  </p>
                  <p className="text-[11px] text-[#77738B] dark:text-[#A5A0BD] truncate">
                    {user?.email}
                  </p>
                </div>
                <Link
                  to="/app/brand"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 rounded-control px-3 py-2 text-xs font-medium text-[#242137] dark:text-[#ECEAF8] hover:bg-[#F8F7FC] dark:hover:bg-[#231E3D]"
                >
                  <Palette className="h-3.5 w-3.5 text-[#635BFF]" />
                  Brand Profile
                </Link>
                <Link
                  to="/app/settings"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 rounded-control px-3 py-2 text-xs font-medium text-[#242137] dark:text-[#ECEAF8] hover:bg-[#F8F7FC] dark:hover:bg-[#231E3D]"
                >
                  <Settings className="h-3.5 w-3.5 text-[#635BFF]" />
                  Settings
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="flex w-full items-center gap-2 rounded-control px-3 py-2 text-xs font-medium text-[#EF4444] hover:bg-[#EF4444]/10"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign Out
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
