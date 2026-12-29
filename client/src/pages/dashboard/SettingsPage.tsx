import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { KeyRound, Monitor, Moon, Save, Sun, Trash2, ShieldAlert } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Input, Select } from "@/components/ui/FormControls";
import { Button } from "@/components/ui/Button";
import { ConfirmationDialog } from "@/components/ui/Modal";
import { useTheme } from "@/contexts/ThemeContext";
import { useAuth } from "@/contexts/AuthContext";
import { useWorkspaceData } from "@/hooks/useWorkspaceData";
import { accountApi } from "@/services/brandoraApi";
import { useToast } from "@/contexts/ToastContext";
import type {
  AudiencePreset,
  BrandTone,
  CampaignLanguage,
  MarketingPlatform,
  ThemeMode,
} from "@/types";
import { cn } from "@/utils/cn";

export function SettingsPage() {
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  const { user, signOut } = useAuth();
  const { profile, brand, campaigns, products, updateProfileName, updatePreferences } =
    useWorkspaceData();
  const { toast } = useToast();

  const [fullName, setFullName] = useState(user?.fullName || profile.fullName);
  const [preferredLanguage, setPreferredLanguage] = useState<CampaignLanguage>(
    profile.preferences.preferredLanguage
  );
  const [defaultPlatform, setDefaultPlatform] = useState<MarketingPlatform>(
    profile.preferences.defaultPlatform
  );
  const [defaultBrandTone, setDefaultBrandTone] = useState<BrandTone>(
    profile.preferences.defaultBrandTone
  );
  const [defaultAudience, setDefaultAudience] = useState<AudiencePreset>(
    profile.preferences.defaultAudience
  );
  const [defaultContentStyle, setDefaultContentStyle] = useState(
    profile.preferences.defaultContentStyle
  );
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [changingPassword, setChangingPassword] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const handleSaveAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      toast({ title: "Full name cannot be empty", variant: "error" });
      return;
    }
    try {
      await updateProfileName(fullName.trim());
      toast({
        title: "Account details updated",
        description: "Your profile changes have been saved.",
        variant: "success",
      });
    } catch (err) {
      toast({
        title: "Failed to update account",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "error",
      });
    }
  };

  const handleSavePreferences = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updatePreferences({
        preferredLanguage,
        defaultPlatform,
        defaultBrandTone,
        defaultAudience,
        defaultContentStyle,
        theme,
      });
      toast({ title: "Workspace & AI preferences saved", variant: "success" });
    } catch (err) {
      toast({
        title: "Failed to save preferences",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "error",
      });
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword || newPassword.length < 8) {
      toast({
        title: "Check password fields",
        description: "Enter your current password and a new password (at least 8 characters with a letter and number).",
        variant: "error",
      });
      return;
    }
    if (newPassword !== confirmNewPassword) {
      toast({ title: "New passwords do not match", variant: "error" });
      return;
    }

    setChangingPassword(true);
    try {
      await accountApi.changePassword({ currentPassword, newPassword });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
      toast({ title: "Password updated successfully", variant: "success" });
    } catch (err) {
      toast({
        title: "Could not change password",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "error",
      });
    } finally {
      setChangingPassword(false);
    }
  };

  const handleDeleteAccount = async () => {
    setDeleteDialogOpen(false);
    try {
      await accountApi.deleteAccount();
      await signOut();
      toast({ title: "Account permanently deleted", variant: "info" });
      navigate("/");
    } catch (err) {
      toast({
        title: "Account deletion failed",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "error",
      });
    }
  };

  const appearanceOptions: Array<{ mode: ThemeMode; label: string; icon: typeof Sun }> = [
    { mode: "light", label: "Light Mode", icon: Sun },
    { mode: "dark", label: "Dark Mode", icon: Moon },
    { mode: "system", label: "System", icon: Monitor },
  ];

  return (
    <div className="space-y-6 max-w-4xl">
      <PageHeader
        title="Settings"
        description="Manage your account details, default brand & AI campaign preferences, and appearance."
      />

      {/* Account */}
      <form onSubmit={handleSaveAccount} className="surface-card p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-[#242137] dark:text-white">Account</h2>
            <p className="text-xs text-[#77738B] dark:text-[#A5A0BD]">
              Your profile identity and authentication settings.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
          <Input
            label="Email Address"
            value={user?.email || profile.email}
            disabled
            helperText="Account login email."
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E9E6F1] dark:border-[#2A2545]">
          <Link to="/forgot-password" className="text-xs font-semibold text-[#635BFF] hover:underline">
            Forgot your password?
          </Link>
          <Button type="submit" size="sm" leftIcon={<Save className="h-3.5 w-3.5" />}>
            Save Account
          </Button>
        </div>
      </form>

      {/* Password Management */}
      <form onSubmit={handleChangePassword} className="surface-card p-6 space-y-5">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-[#635BFF]/10 text-[#635BFF]">
            <KeyRound className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-[#242137] dark:text-white">
              Password Management
            </h2>
            <p className="text-xs text-[#77738B] dark:text-[#A5A0BD]">
              Update your account password anytime. Requires at least 8 characters with letters and
              numbers.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Input
            label="Current Password"
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Enter current password"
          />
          <Input
            label="New Password"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="At least 8 characters"
          />
          <Input
            label="Confirm New Password"
            type="password"
            value={confirmNewPassword}
            onChange={(e) => setConfirmNewPassword(e.target.value)}
            placeholder="Re-enter new password"
          />
        </div>

        <div className="flex justify-end pt-2 border-t border-[#E9E6F1] dark:border-[#2A2545]">
          <Button type="submit" variant="outline" size="sm" isLoading={changingPassword}>
            Update Password
          </Button>
        </div>
      </form>

      {/* Appearance */}
      <section className="surface-card p-6 space-y-4">
        <div>
          <h2 className="text-base font-semibold text-[#242137] dark:text-white">Appearance</h2>
          <p className="text-xs text-[#77738B] dark:text-[#A5A0BD]">
            Light-first workspace with optional dark mode and system preference sync.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {appearanceOptions.map(({ mode, label, icon: Icon }) => {
            const active = theme === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => {
                  setTheme(mode);
                  toast({ title: `Switched appearance to ${label}`, variant: "info" });
                }}
                className={cn(
                  "flex items-center gap-3 rounded-card border p-3.5 text-sm font-medium transition-all",
                  active
                    ? "border-[#635BFF] bg-[#635BFF]/10 text-[#635BFF] dark:text-[#C4B5FD]"
                    : "border-[#E9E6F1] dark:border-[#2A2545] text-[#242137] dark:text-[#ECEAF8] hover:border-[#635BFF]/40"
                )}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Workspace & AI Preferences */}
      <form onSubmit={handleSavePreferences} className="surface-card p-6 space-y-5">
        <div>
          <h2 className="text-base font-semibold text-[#242137] dark:text-white">
            Marketing &amp; AI Preferences
          </h2>
          <p className="text-xs text-[#77738B] dark:text-[#A5A0BD]">
            Default values pre-selected whenever you launch the Campaign Generator.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select
            label="Default Campaign Language"
            value={preferredLanguage}
            onChange={(e) => setPreferredLanguage(e.target.value as CampaignLanguage)}
            options={[
              { label: "English", value: "English" },
              { label: "Bangla", value: "Bangla" },
              { label: "Banglish", value: "Banglish" },
              { label: "Bilingual Bangla + English", value: "Bilingual Bangla + English" },
            ]}
          />
          <Select
            label="Default Marketing Platform"
            value={defaultPlatform}
            onChange={(e) => setDefaultPlatform(e.target.value as MarketingPlatform)}
            options={[
              { label: "Facebook", value: "Facebook" },
              { label: "Instagram", value: "Instagram" },
              { label: "TikTok", value: "TikTok" },
              { label: "General E-commerce", value: "General E-commerce" },
              { label: "Multiple Platforms", value: "Multiple Platforms" },
            ]}
          />
          <Select
            label="Default Brand Tone"
            value={defaultBrandTone}
            onChange={(e) => setDefaultBrandTone(e.target.value as BrandTone)}
            options={[
              "Professional",
              "Friendly",
              "Luxury",
              "Minimal",
              "Playful",
              "Bold",
              "Emotional",
              "Persuasive",
            ].map((t) => ({ label: t, value: t }))}
          />
          <Select
            label="Default Audience"
            value={defaultAudience}
            onChange={(e) => setDefaultAudience(e.target.value as AudiencePreset)}
            options={[
              "General",
              "Students",
              "Young Adults",
              "Professionals",
              "Parents",
              "Fashion Enthusiasts",
              "Skincare Enthusiasts",
              "Custom Audience",
            ].map((a) => ({ label: a, value: a }))}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Default Brand"
            value={brand?.brandName || "No brand configured yet"}
            disabled
            helperText="Manage your brand identity from the Brand Profile page."
          />
          <Input
            label="Default Content Style"
            value={defaultContentStyle}
            onChange={(e) => setDefaultContentStyle(e.target.value)}
            placeholder="e.g., Concise, benefit-first, warm CTA"
          />
        </div>

        <div className="flex justify-end pt-2 border-t border-[#E9E6F1] dark:border-[#2A2545]">
          <Button type="submit" size="sm" leftIcon={<Save className="h-3.5 w-3.5" />}>
            Save Preferences
          </Button>
        </div>
      </form>

      {/* Data & Danger Zone */}
      <section className="surface-card p-6 space-y-4 border-[#EF4444]/25">
        <div className="flex items-start gap-3">
          <ShieldAlert className="h-5 w-5 text-[#EF4444] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-base font-semibold text-[#242137] dark:text-white">
              Account Data &amp; Deletion
            </h2>
            <p className="text-xs text-[#77738B] dark:text-[#A5A0BD] mt-0.5">
              Current workspace holds {products.length} product(s) and {campaigns.length} saved
              campaign(s).
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E9E6F1] dark:border-[#2A2545]">
          <Link to="/app/campaigns" className="text-xs font-semibold text-[#635BFF] hover:underline">
            Review &amp; export Campaign History
          </Link>
          <Button
            variant="danger"
            size="sm"
            onClick={() => setDeleteDialogOpen(true)}
            leftIcon={<Trash2 className="h-3.5 w-3.5" />}
          >
            Delete Account
          </Button>
        </div>
      </section>

      <ConfirmationDialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleDeleteAccount}
        title="Delete Brandora AI Account"
        description="This action permanently deletes your profile, brand identity, product images, and saved campaigns. This cannot be undone."
        confirmLabel="Confirm Account Deletion"
        destructive
      />
    </div>
  );
}
